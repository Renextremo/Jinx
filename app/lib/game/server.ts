import { COSTUMES, DEFAULT_LOOK, HATS, PADS, FRAMES, SKINS } from "../catalog";
import type { Look, Text } from "../catalog";
import { rankFor, rankPlaceRewards } from "../catalog";
import { teamColor, type TeamColor } from "../team-colors";
import { ACHIEVEMENTS } from "../achievements";
import {
  autocorrect,
  dropSymbols,
  isNumberName,
  botPick,
  checkWord,
  cleanText,
  closeness,
  isCheating,
  isRude,
  sameWord,
} from "../words";
import { learnFrom, learnedHints } from "./learning";
import { EMOTES } from "./types";
import { decide, decideByPoints, tallyPlan } from "./tally";
import type {
  Attempt,
  ChatLine,
  Emote,
  Language,
  MatchReason,
  Mode,
  Phase,
  PlayerView,
  Profile,
  QueueView,
  Rewards,
  RoomKind,
  RoomSettings,
  LeaveCost,
  PondView,
  PublicCard,
  RoomListing,
  RoomView,
  Standing,
  StageName,
  TeamStatus,
  TeamView,
} from "./types";

/*
 * server.ts
 * ---------
 * The game itself. This code runs ONLY on the server (it is used by
 * app/api/game/route.ts), never in the browser. That is what keeps secret
 * words secret: the server knows everyone's word, but only ever tells each
 * player the words that have already been revealed.
 *
 * How time works here
 * -------------------
 * There are no timers running in the background. Instead, every time any
 * player's browser asks "what's happening?", the server first catches the
 * room up to the present moment with `advance()`: it replays everything that
 * should have happened since the last request (bots typing words, rounds
 * ending...) in the right order, then answers. Browsers ask about once a
 * second, so the game always feels live.
 *
 * Where rooms are kept
 * --------------------
 * In the server's memory. Restarting the server clears every room. A real
 * launch would keep them in a database instead, but this file would barely
 * change.
 */

/* ---- Timings (milliseconds) ---------------------------------------------- */
export const RANKED_ROUND_SECONDS = 75;
const RANKED_TEAMS = 8;
const INTRO_MS = 3000; // countdown before the first stage (3, 2, 1)
const RANKED_ARRIVE_MS = 1500; // time to get from "Match found!" to the game
const BREAK_MS = 5000; // the bracket between stages, then the next round starts
const JINX_SHOW_MS = 3200; // let an overtime Jinx be celebrated before the results
const OVERTIME_MS = 30000; // sudden death for matches where nobody Jinxed
const REVEAL_PAUSE_MS = 2200; // let the reveal animation play before bots go again
const LOBBY_TIMEOUT_MS = 15000; // a player who stops checking in leaves the lobby
const AWAY_MS = 45000; // a player gone this long mid-game is replaced by a bot
const ROOM_EXPIRY_MS = 30 * 60 * 1000; // forget rooms nobody has touched in 30 minutes
const QUEUE_TIMEOUT_MS = 8000; // a queued player who stops checking in is dropped
/* How long ranked waits for real players before computer frogs fill the
   empty seats. 0 while the game is not public yet, so a match starts at
   once. Raise it (for example to 45000) at launch. */
const RANKED_FILL_MS = 0;

/* Leaving a ranked match against real people mid-game earns a strike.
   Strikes are forgotten after a day without leaving. The third strike and
   every one after it bans you from playing against people for a while
   (playing against bots is always allowed).                               */
const STRIKES_FORGOTTEN_MS = 24 * 60 * 60 * 1000;
const BAN_LENGTHS_MS = [5, 15, 60, 24 * 60].map(
  (minutes) => minutes * 60 * 1000,
);

/* ---- What the server remembers --------------------------------------------- */
type Player = {
  id: string; // public id, safe to share
  token: string | null; // secret id from the player's browser (null for bots)
  name: string;
  look: Look;
  frame: string; // profile picture frame id (see FRAMES in catalog.ts)
  card: PublicCard | null; // public profile others can look at
  language: Language;
  bot: boolean;
  away: boolean;
  skill: number; // bots only: 0 to 1
  lastSeen: number;
  nextActAt: number | null; // bots only: when to lock in the next word
  emote: { id: Emote; at: number } | null;
};

type TeamPlay = {
  attempts: Attempt[];
  pending: Map<string, string>; // player id -> locked word, not yet revealed
  chain: number;
  jinxes: number;
  firstJinxAt: number | null;
  active: boolean; // allowed to play right now
};

type Team = {
  id: string;
  name: Text; // its two frogs: "Saporius & Hugo"
  color: string; // that team's color
  members: string[];
  status: TeamStatus;
  play: TeamPlay;
  totalJinxes: number;
  firstTryJinxes: number;
  fastestJinx: number | null;
  speedBonus: number;
  placement: number | null;
  rewards: Rewards | null;
};

type Match = {
  teams: [string, string | null];
  winner: string | null;
  reason: MatchReason | null;
  overtime: boolean;
};

type Stage = { name: StageName; matches: Match[] };

type Room = {
  code: string;
  kind: RoomKind;
  gameId: string;
  language: Language;
  settings: RoomSettings;
  leaderId: string | null;
  players: Map<string, Player>;
  seats: (string | null)[];
  phase: Phase;
  phaseEndsAt: number | null;
  stageStartedAt: number | null;
  tallyStartedAt?: number | null;
  stageIndex: number;
  stages: Stage[];
  teams: Map<string, Team>;
  nextStrangerAt: number | null;
  lastActivity: number;
  chat: ChatLine[];
  chatId: number;
  practice: boolean;
  opponents: { skill: number; pace: number }; // how sharp and how slow opponent bots are
};

type QueueEntry = {
  token: string;
  profile: Profile;
  joinedAt: number;
  lastSeen: number;
  roomCode: string | null;
};

/* Kept on `globalThis` so the rooms survive when the code reloads while
   developing (otherwise every file save would wipe all games).            */
const memory = globalThis as unknown as {
  __jinx?: {
    rooms: Map<string, Room>;
    queue: QueueEntry[];
    penalties?: Map<string, Penalty>;
  };
};
export const store: NonNullable<(typeof memory)["__jinx"]> = (memory.__jinx ??=
  {
    rooms: new Map(),
    queue: [],
    penalties: new Map(),
  });
type Penalty = {
  strikes: number;
  bannedUntil: number | null;
  lastStrikeAt: number;
};
const penalties = (store.penalties ??= new Map<string, Penalty>());

/* ---- Small helpers ----------------------------------------------------------- */
const pickOne = <T>(list: T[]) => list[Math.floor(Math.random() * list.length)];
const between = (low: number, high: number) =>
  low + Math.random() * (high - low);

function shuffle<T>(list: T[]) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function randomId(length = 12) {
  const letters = "abcdefghijkmnpqrstuvwxyz23456789";
  return Array.from({ length }, () => pickOne([...letters])).join("");
}

/* Room codes: five capital letters, skipping ones that are easy to mix up. */
function newRoomCode() {
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  let code = "";
  do {
    code = Array.from({ length: 5 }, () => pickOne([...letters])).join("");
  } while (store.rooms.has(code));
  return code;
}

/* An error the player should see. `key` is a text in messages.ts. */
export class GameError extends Error {
  constructor(public key: string) {
    super(key);
  }
}

/* ---- Stranger frogs (bots) ------------------------------------------------- */
const BOT_NAMES = [
  "Ribbit",
  "Pip",
  "Mossy",
  "Puddles",
  "Hopkins",
  "Croaky",
  "Fizz",
  "Juniper",
  "Bubbles",
  "Toadie",
  "Marsh",
  "Wartson",
  "Clover",
  "Sapito",
  "Ranita",
  "Charco",
  "Musgo",
  "Brinco",
  "Gloop",
  "Nimbus",
  "Sprig",
  "Olive",
  "Pondo",
  "Lirio",
];

/* Names for the computer frogs in ranked, who must pass for real people:
   the kind of names people type in themselves. */
const PLAYER_NAMES = [
  "Lucas",
  "mateo_07",
  "Sofi",
  "danii",
  "Valen",
  "kevin22",
  "Martina",
  "jaycee",
  "Nico",
  "frogger99",
  "Emma",
  "santi.r",
  "Isa",
  "tomas",
  "Camila",
  "ollie",
  "Leo",
  "sam_k",
  "Ana",
  "pepito",
  "Mia",
  "Diego",
  "lulu",
  "Gabi",
  "noah.b",
  "chloe",
  "Maxi",
  "jules",
  "Renata",
  "benji",
  "Zoe",
  "alex",
  "Fer",
  "kiki",
  "Pablo",
  "luna_x",
  "Bruno",
  "maddie",
  "Juanpi",
  "Emi",
  "theo",
  "Paula",
  "rafa10",
  "Elena",
  "milo",
  "Abril",
  "jojo",
  "Victor",
  "nina",
  "Tadeo",
  "Lily",
  "carlitos",
  "Ava",
  "Joaco",
  "riley",
  "Bianca",
  "Tommy",
  "vale_m",
  "Hugo",
  "Clara",
];

function randomLook(): Look {
  // Strangers wear the classic outfit fairly often, like real new players.
  if (Math.random() < 0.3) return DEFAULT_LOOK;
  return {
    skin: pickOne(SKINS).id,
    hat: pickOne(HATS).id,
    costume: pickOne(COSTUMES).id,
    // Some strangers show off a fancy lily pad.
    pad: Math.random() < 0.5 ? pickOne(PADS).id : DEFAULT_LOOK.pad,
  };
}

/* `others` are frogs about to join that are not in the room yet, so no two
   frogs end up with the same name. */
function makeBot(room: Room, now: number, others: Player[] = []): Player {
  const taken = new Set(
    [...room.players.values(), ...others].map((player) => player.name),
  );
  const name =
    pickOne(
      (room.kind === "ranked" ? PLAYER_NAMES : BOT_NAMES).filter(
        (candidate) => !taken.has(candidate),
      ),
    ) ?? "Frog";
  return {
    id: randomId(),
    token: null,
    name,
    look: randomLook(),
    ...botProfile(),
    language: room.language,
    bot: true,
    away: false,
    skill: room.opponents.skill, // set properly when the game starts
    lastSeen: now,
    nextActAt: null,
    emote: null,
  };
}

/* ---- Public profile cards ----------------------------------------------------------
   A player's card comes from their browser, so every value is checked and
   kept within sensible limits before anyone else gets to see it.          */
const ACHIEVEMENT_IDS = new Set(ACHIEVEMENTS.map((entry) => entry.id));
const count = (value: unknown, most = 1_000_000) =>
  Math.min(most, Math.max(0, Math.floor(Number(value) || 0)));

function cleanCard(card: PublicCard | undefined): PublicCard | null {
  if (!card || typeof card !== "object") return null;
  const stats = (card.stats ?? {}) as Partial<PublicCard["stats"]>;
  return {
    level: Math.max(1, count(card.level, 999)),
    rankPoints: count(card.rankPoints),
    frame: FRAMES.some((entry) => entry.id === card.frame)
      ? card.frame
      : FRAMES[0].id,
    friendCode: /^[A-Z0-9-]{4,16}$/.test(String(card.friendCode))
      ? card.friendCode
      : "",
    stats: {
      games: count(stats.games),
      wins: count(stats.wins),
      rankedGames: count(stats.rankedGames),
      jinxes: count(stats.jinxes),
      firstTryJinxes: count(stats.firstTryJinxes),
      fastestJinx:
        stats.fastestJinx == null ? null : count(stats.fastestJinx, 3_600_000),
    },
    achievements: [
      ...new Set(
        (Array.isArray(card.achievements) ? card.achievements : []).map(String),
      ),
    ]
      .filter((id) => ACHIEVEMENT_IDS.has(id))
      .slice(0, 60),
  };
}

/* A made-up but believable profile for a computer frog, so their cards can
   be tested. (Before release, cards of computer frogs are switched off in
   app/lib/config.ts.) */
function botProfile(): { frame: string; card: PublicCard } {
  const level = 1 + Math.floor(Math.random() ** 1.6 * 28);
  const games = Math.floor(level * between(3, 9));
  const wins = Math.floor(games * between(0.05, 0.35));
  const jinxes = Math.floor(games * between(1.2, 3.5));
  const unlockedFrames = FRAMES.filter((entry) => entry.level <= level);
  const frame = pickOne(unlockedFrames).id;
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const code = Array.from({ length: 5 }, () => pickOne([...letters])).join("");
  return {
    frame,
    card: {
      level,
      rankPoints: Math.floor(level * between(5, 70)),
      frame,
      friendCode: `FROG-${code}`,
      stats: {
        games,
        wins,
        rankedGames: Math.floor(games * between(0.2, 0.7)),
        jinxes,
        firstTryJinxes: Math.floor(jinxes * between(0.05, 0.2)),
        fastestJinx: jinxes ? Math.floor(between(2500, 20000)) : null,
      },
      // Achievements come roughly in order, so a frog's list makes sense
      // (nobody has "Champion" without "First Jinx").
      achievements: ACHIEVEMENTS.slice(
        0,
        Math.round(
          ACHIEVEMENTS.length * Math.min(0.9, level / 26 + between(0, 0.2)),
        ),
      ).map((entry) => entry.id),
    },
  };
}

function makeHuman(token: string, profile: Profile, now: number): Player {
  return {
    id: randomId(),
    token,
    name: cleanName(profile.name),
    look: {
      skin: SKINS.some((item) => item.id === profile.look?.skin)
        ? profile.look.skin
        : DEFAULT_LOOK.skin,
      hat: HATS.some((item) => item.id === profile.look?.hat)
        ? profile.look.hat
        : DEFAULT_LOOK.hat,
      costume: COSTUMES.some((item) => item.id === profile.look?.costume)
        ? profile.look.costume
        : DEFAULT_LOOK.costume,
      pad: PADS.some((item) => item.id === profile.look?.pad)
        ? profile.look.pad
        : DEFAULT_LOOK.pad,
    },
    frame: FRAMES.some((entry) => entry.id === profile.frame)
      ? profile.frame!
      : FRAMES[0].id,
    card: cleanCard(profile.card),
    language: profile.language === "es" ? "es" : "en",
    bot: false,
    away: false,
    skill: 0.6,
    lastSeen: now,
    nextActAt: null,
    emote: null,
  };
}

function cleanName(name: string) {
  const trimmed = cleanText(
    String(name ?? "")
      .trim()
      .slice(0, 16),
  );
  return trimmed || pickOne(BOT_NAMES);
}

/* ---- Chat and reactions ------------------------------------------------------- */
const BOT_HELLOS = [
  "hi!",
  "hello frogs",
  "ribbit!",
  "hola!",
  "ready",
  "let's go",
  "hey :)",
  "gl hf",
];

function say(room: Room, playerId: string, text: string, now: number) {
  room.chat.push({ id: ++room.chatId, playerId, text, at: now });
  if (room.chat.length > 40) room.chat.splice(0, room.chat.length - 40);
}

function react(player: Player, id: Emote, now: number) {
  player.emote = { id, at: now };
}

/* ---- Seats -------------------------------------------------------------------- */
const seatCount = (settings: RoomSettings) =>
  settings.mode === "duo" ? 2 : settings.maxTeams * 2;

/* Finds a seat for a new player: first a seat next to someone sitting
   alone (to finish a team), otherwise any empty seat.                      */
function freeSeat(room: Room) {
  for (let i = 0; i < room.seats.length; i += 2) {
    const [a, b] = [room.seats[i], room.seats[i + 1]];
    if (a && !b) return i + 1;
    if (!a && b) return i;
  }
  return room.seats.indexOf(null);
}

/* A seat for a real person joining the lobby: an empty seat, or else one a
   computer frog is sitting in (the bot politely steps aside).            */
function seatForPerson(room: Room) {
  const free = freeSeat(room);
  if (free !== -1) return free;
  const seat = room.seats.findIndex(
    (id) => id !== null && room.players.get(id)?.bot,
  );
  if (seat === -1) return -1;
  room.players.delete(room.seats[seat]!);
  room.seats[seat] = null;
  return seat;
}

/* Changes the number of seats, moving people out of seats that disappear.
   Returns false if there would not be enough seats for everyone.          */
function resizeSeats(room: Room, count: number) {
  const seated = room.seats.filter(Boolean) as string[];
  if (seated.length > count) return false;
  const next: (string | null)[] = room.seats.slice(0, count);
  while (next.length < count) next.push(null);
  const bumped = room.seats.slice(count).filter(Boolean) as string[];
  room.seats = next;
  for (const id of bumped) room.seats[freeSeat(room)] = id;
  return true;
}

function removePlayer(room: Room, id: string) {
  room.players.delete(id);
  room.seats = room.seats.map((seat) => (seat === id ? null : seat));
  if (room.leaderId === id) {
    const nextLeader = [...room.players.values()].find((player) => !player.bot);
    room.leaderId = nextLeader?.id ?? null;
  }
}

/* ---- Creating rooms ------------------------------------------------------------ */
function newRoom(
  kind: RoomKind,
  settings: RoomSettings,
  language: Language,
  now: number,
): Room {
  const room: Room = {
    code: newRoomCode(),
    kind,
    gameId: randomId(8),
    language,
    settings,
    leaderId: null,
    players: new Map(),
    seats: Array(seatCount(settings)).fill(null),
    phase: "lobby",
    phaseEndsAt: null,
    stageStartedAt: null,
    stageIndex: 0,
    stages: [],
    teams: new Map(),
    nextStrangerAt: null,
    lastActivity: now,
    chat: [],
    chatId: 0,
    practice: false,
    opponents: { skill: 0.45, pace: 1.05 },
  };
  store.rooms.set(room.code, room);
  return room;
}

export function createCasualRoom(token: string, profile: Profile, now: number) {
  const host = makeHuman(token, profile, now);
  const room = newRoom(
    "casual",
    // Public, so it shows in Casual's open rooms. The host can switch
    // that off in the room.
    { mode: "tournament", maxTeams: 4, roundSeconds: 90, isPublic: true },
    host.language,
    now,
  );
  // Computer frogs fill empty seats, but wait a bit in a brand-new room
  // so friends have time to join first.
  room.nextStrangerAt = now + between(10000, 14000);
  room.players.set(host.id, host);
  room.leaderId = host.id;
  room.seats[0] = host.id;
  return room.code;
}

/* A practice game: you and a computer partner, starting right away. */
export function createPracticeRoom(
  token: string,
  profile: Profile,
  now: number,
) {
  const you = makeHuman(token, profile, now);
  const room = newRoom(
    "casual",
    { mode: "duo", maxTeams: 1, roundSeconds: 90, isPublic: false },
    you.language,
    now,
  );
  room.practice = true;
  const partner = makeBot(room, now);
  partner.skill = 0.75; // a patient, sensible partner for learning
  for (const player of [you, partner]) room.players.set(player.id, player);
  room.leaderId = you.id;
  room.seats = [you.id, partner.id];
  startGame(room, now);
  return room.code;
}

/* ---- Starting a game ------------------------------------------------------------ */

/* Why the game cannot start yet, as a text key, or null if it can. */
function startProblem(room: Room) {
  const seats = room.seats;
  if (room.settings.mode === "duo") {
    return seats[0] && seats[1] ? null : "lobby.needTwo";
  }
  let fullTeams = 0;
  for (let i = 0; i < seats.length; i += 2) {
    const count = (seats[i] ? 1 : 0) + (seats[i + 1] ? 1 : 0);
    if (count === 1) return "lobby.needPartner";
    if (count === 2) fullTeams++;
  }
  return fullTeams >= 2 ? null : "lobby.needTeams";
}

const emptyPlay = (): TeamPlay => ({
  attempts: [],
  pending: new Map(),
  chain: 0,
  jinxes: 0,
  firstJinxAt: null,
  active: false,
});

/* The name of a stage, from how many matches it has. */
const stageName = (matches: number): StageName =>
  matches >= 4 ? "quarter" : matches === 2 ? "semi" : "final";

function startGame(room: Room, now: number) {
  room.gameId = randomId(8);
  room.teams = new Map();
  room.stages = [];
  room.stageIndex = 0;
  room.nextStrangerAt = null;

  // Turn every full pair of seats into a team, in random order. Each team
  // gets the color of its seat pair (see app/lib/team-colors.ts): the first
  // pair is red, the second blue, and so on.
  const pairs: { members: string[]; color: TeamColor }[] = [];
  for (let i = 0; i < room.seats.length; i += 2) {
    const [a, b] = [room.seats[i], room.seats[i + 1]];
    if (a && b) pairs.push({ members: [a, b], color: teamColor(i / 2) });
  }
  shuffle(pairs).forEach(({ members, color }, index) => {
    const id = `t${index}`;
    room.teams.set(id, {
      id,
      // Named after its two frogs: "Saporius & Hugo".
      name: (() => {
        const names = members
          .map((id) => room.players.get(id)?.name ?? "?")
          .join(" & ");
        return { en: names, es: names };
      })(),
      color: color.color,
      members,
      status: "waiting",
      play: emptyPlay(),
      totalJinxes: 0,
      firstTryJinxes: 0,
      fastestJinx: null,
      speedBonus: 0,
      placement: null,
      rewards: null,
    });
  });

  // Duo has no bracket, just one free-play stage.
  if (room.settings.mode === "duo") {
    room.stages = [{ name: "free", matches: [] }];
  } else {
    // A knockout bracket. Its size is the next power of two (2, 4 or 8).
    // Every match gets one team first, so a missing opponent is only ever
    // a "bye" (that team goes straight through).
    const ids = [...room.teams.keys()];
    let size = 2;
    while (size < ids.length) size *= 2;
    const matchCount = size / 2;
    const matches: Match[] = Array.from({ length: matchCount }, (_, i) => ({
      teams: [ids[i], ids[matchCount + i] ?? null],
      winner: null,
      reason: null,
      overtime: false,
    }));
    room.stages = [{ name: stageName(matchCount), matches }];
  }

  // Bots on a team with a real player are teammates: they play their very
  // best. Teams made only of bots are opponents, as sharp as the room says.
  for (const team of room.teams.values()) {
    const hasHuman = team.members.some((id) => !room.players.get(id)?.bot);
    for (const id of team.members) {
      const player = room.players.get(id);
      if (!player?.bot) continue;
      player.skill = hasHuman
        ? 1
        : Math.min(
            0.9,
            Math.max(0.05, room.opponents.skill + between(-0.08, 0.08)),
          );
    }
  }

  room.phase = "intro";
  // Ranked players arrive from the "Match found!" screen, which takes a
  // moment, so their countdown waits for them: they still see 3, 2, 1.
  room.phaseEndsAt =
    now + INTRO_MS + (room.kind === "ranked" ? RANKED_ARRIVE_MS : 0);
}

/*
 * How tough opponent bots are, from the players' rank. A Tadpole meets
 * slow, easily confused frogs; a Grand Jinx meets quick, sharp ones.
 *   skill  how well they link words (0 to 1)
 *   pace   how long they think (1 = normal, higher = slower)
 */
const OPPONENTS_BY_RANK = [
  { skill: 0.15, pace: 1.3 }, // Tadpole
  { skill: 0.25, pace: 1.22 }, // Froglet
  { skill: 0.38, pace: 1.12 }, // Pond Hopper
  { skill: 0.5, pace: 1.05 }, // Spellcaster
  { skill: 0.62, pace: 1 }, // Archmage
  { skill: 0.75, pace: 0.95 }, // Grand Jinx
];

function opponentsFor(rankPoints: number) {
  const { rank } = rankFor(rankPoints);
  const index = Math.max(
    0,
    ["tadpole", "froglet", "hopper", "caster", "archmage", "grand"].indexOf(
      rank.id,
    ),
  );
  return OPPONENTS_BY_RANK[index];
}

function currentStage(room: Room) {
  return room.stages[room.stageIndex];
}

function teamLanguage(room: Room, team: Team): Language {
  const human = team.members
    .map((id) => room.players.get(id))
    .find((player) => player && !player.bot);
  return human?.language ?? room.language;
}

/* ---- Bots taking turns ----------------------------------------------------------- */
/* Is every frog on this team played by the computer? (Teams like that are
   only ever your opponents, never your own team.)                         */
function allBots(room: Room, team: Team) {
  return team.members.every((id) => room.players.get(id)?.bot);
}

/*
 * When each bot will lock in its next word.
 *
 * A bot partner on YOUR team answers almost instantly, so you are never
 * kept waiting. Teams made only of bots think a lot longer, and a little
 * less sharply, so a real team has a fair shot at beating them: they
 * usually Jinx about 40-50 seconds into a 75-second round, and about a
 * quarter of the time not at all. (Measured by simulating 600 rounds.)
 */
function scheduleBots(room: Room, team: Team, from: number) {
  const chainSoFar = team.play.attempts.filter(
    (attempt) => attempt.chain === team.play.chain,
  );
  const slow = allBots(room, team);
  for (const id of team.members) {
    const player = room.players.get(id);
    if (!player?.bot || team.play.pending.has(id)) continue;
    // The first word of a chain comes quicker. Linking words takes thought.
    // Opponents think slower the lower your rank (room.opponents.pace).
    const think = slow
      ? (chainSoFar.length === 0
          ? between(5000, 9000)
          : between(10000, 18000)) * room.opponents.pace
      : between(250, 800); // your teammate answers almost instantly
    player.nextActAt = from + think;
  }
}

function stopBots(room: Room, team: Team) {
  for (const id of team.members) {
    const player = room.players.get(id);
    if (player) player.nextActAt = null;
  }
}

function botTurn(room: Room, team: Team, player: Player, at: number) {
  player.nextActAt = null;
  if (!team.play.active || team.play.pending.has(player.id)) return;
  const chainSoFar = team.play.attempts.filter(
    (attempt) => attempt.chain === team.play.chain,
  );
  const previous = chainSoFar.length
    ? Object.values(chainSoFar[chainSoFar.length - 1].words)
    : [];
  const used = chainSoFar.flatMap((attempt) => Object.values(attempt.words));

  const text = botPick(
    previous,
    used,
    teamLanguage(room, team),
    player.skill,
    Math.random,
    // What real people have answered here before.
    learnedHints(previous, used, teamLanguage(room, team)),
  ).text;
  lockWord(room, team, player.id, text, at);
}

/* ---- Words: locking in and revealing ------------------------------------------------ */
function lockWord(
  room: Room,
  team: Team,
  playerId: string,
  word: string,
  at: number,
) {
  team.play.pending.set(playerId, word.trim());
  if (team.play.pending.size === team.members.length) reveal(room, team, at);
}

function reveal(room: Room, team: Team, at: number) {
  const play = team.play;
  const words = Object.fromEntries(play.pending);
  const list = Object.values(words);
  const jinx = list.every((word) => sameWord(word, list[0]));
  const sinceStart = at - (room.stageStartedAt ?? at);
  const firstTry = !play.attempts.some(
    (attempt) => attempt.chain === play.chain,
  );
  const close = jinx ? null : closeness(list[0], list[1] ?? list[0]);

  // Teach the frogs: what did the REAL players say for these clue words?
  const chainBefore = play.attempts.filter(
    (attempt) => attempt.chain === play.chain,
  );
  const clues = chainBefore.length
    ? Object.values(chainBefore[chainBefore.length - 1].words)
    : [];
  const said = Object.entries(words).flatMap(([id, word]) => {
    const player = room.players.get(id);
    return player && !player.bot && player.token
      ? [{ word, token: player.token }]
      : [];
  });
  if (said.length) learnFrom(clues, said, jinx, at);

  play.attempts.push({ words, at: sinceStart, jinx, chain: play.chain, close });
  play.pending.clear();

  // Bots sometimes react, like real players would.
  for (const id of team.members) {
    const player = room.players.get(id);
    if (
      !player?.bot ||
      Math.random() > (jinx ? 0.7 : close === 2 ? 0.45 : 0.12)
    )
      continue;
    react(
      player,
      jinx ? pickOne<Emote>(["nice", "gg"]) : close === 2 ? "close" : "hmm",
      at + 900,
    );
  }

  if (jinx) {
    play.jinxes++;
    team.totalJinxes++;
    if (firstTry) team.firstTryJinxes++;
    team.fastestJinx = Math.min(team.fastestJinx ?? Infinity, sinceStart);
    if (play.firstJinxAt === null) {
      play.firstJinxAt = sinceStart;
      // A quick first Jinx earns a little extra.
      if (sinceStart < 15000) team.speedBonus += 10;
      else if (sinceStart < 30000) team.speedBonus += 5;
    }
    play.chain++; // a Jinx ends the chain; the next attempt starts fresh

    // In overtime the first Jinx decides the match: both teams stop. Who
    // passed is only told on the results screen, once overtime ends. That
    // is right after this Jinx is celebrated, if no other match is tied.
    if (room.phase === "overtime") {
      const tied = currentStage(room).matches.filter((entry) => !entry.winner);
      const match = tied.find((entry) => entry.teams.includes(team.id));
      for (const id of match?.teams ?? []) stopTeam(room, room.teams.get(id!)!);
      if (tied.every((entry) => jinxedIn(room, entry)))
        room.phaseEndsAt = Math.min(
          room.phaseEndsAt ?? Infinity,
          at + JINX_SHOW_MS,
        );
    }
  }

  if (play.active) scheduleBots(room, team, at + REVEAL_PAUSE_MS);
}

/* ---- Stages: starting, ending, overtime ---------------------------------------------- */
function startStage(room: Room, now: number) {
  const stage = currentStage(room);
  room.phase = "play";
  room.stageStartedAt = now;
  const seconds =
    room.kind === "ranked" ? RANKED_ROUND_SECONDS : room.settings.roundSeconds;
  room.phaseEndsAt = now + seconds * 1000;

  const inStage = new Map<string, Match | null>();
  if (stage.name === "free") {
    for (const id of room.teams.keys()) inStage.set(id, null);
  } else {
    for (const match of stage.matches) {
      for (const id of match.teams) if (id) inStage.set(id, match);
    }
  }

  for (const team of room.teams.values()) {
    team.play = emptyPlay();
    if (!inStage.has(team.id)) {
      if (team.status !== "out") team.status = "waiting";
      continue;
    }
    const match = inStage.get(team.id);
    const hasBye = !!match && match.teams[1] === null;
    team.status = hasBye ? "through" : "playing";
    team.play.active = true; // even a team with a bye may play for bonus Jinxes
    scheduleBots(room, team, now + 600);
  }
}

/* Has anybody in this match Jinxed yet? */
const jinxedIn = (room: Room, match: Match) =>
  match.teams.some(
    (id) => id !== null && room.teams.get(id)!.play.firstJinxAt !== null,
  );

/* No more words from this team. */
function stopTeam(room: Room, team: Team) {
  team.play.active = false;
  team.play.pending.clear();
  stopBots(room, team);
}

function settleMatch(
  room: Room,
  match: Match,
  winnerId: string,
  reason: MatchReason,
) {
  match.winner = winnerId;
  match.reason = reason;
  for (const id of match.teams) {
    if (!id) continue;
    const team = room.teams.get(id)!;
    stopTeam(room, team);
    team.status = id === winnerId ? "through" : "out";
  }
}

/*
 * The time is up: decide every match in the stage. Nobody is ever knocked out
 * in the middle of a round. Both teams play until the end, and then:
 *
 *   1. the team with more Jinxes passes
 *   2. the same number: fewer tries, and then the earlier first Jinx
 *   3. no Jinxes at all: the match goes to overtime
 *
 * (The full list is in tally.ts.)
 * Then everyone sees the results being added up (the "tally" phase).
 */
function endStage(room: Room, now: number) {
  const stage = currentStage(room);

  if (stage.name === "free") {
    finishStage(room, now);
    return;
  }

  for (const match of stage.matches) {
    if (match.winner) continue;
    const [a, b] = match.teams;
    if (!b) {
      settleMatch(room, match, a, "bye");
      continue;
    }
    const result = decide(room.teams.get(a)!.play, room.teams.get(b)!.play);
    if (!result) continue; // nobody Jinxed: overtime
    settleMatch(room, match, result.winner === 0 ? a : b, result.reason);
  }
  startTally(room, now, stage.matches);
}

/* The results screen: both teams side by side while their Jinxes are
   counted, and then who passed and who was out-jinxed. */
function startTally(room: Room, now: number, matches: Match[]) {
  for (const team of room.teams.values()) stopTeam(room, team);
  room.phase = "tally";
  room.tallyStartedAt = now;
  // Everyone waits for the match with the most to count.
  const lengths = matches.map(({ reason, teams }) => {
    const played = teams.flatMap((id) =>
      id ? [room.teams.get(id)!.play] : [],
    );
    return tallyPlan(reason, played).total;
  });
  room.phaseEndsAt = now + Math.max(...lengths);
}

function endTally(room: Room, now: number) {
  const stage = currentStage(room);
  rewardLosers(room, stage);
  const tied = stage.matches.filter((match) => !match.winner);
  if (tied.length === 0) {
    finishStage(room, now);
    return;
  }

  // Sudden death: the tied teams get a short extra round with fresh chains.
  room.phase = "overtime";
  room.phaseEndsAt = now + OVERTIME_MS;
  for (const match of tied) {
    match.overtime = true;
    for (const id of match.teams) {
      const team = room.teams.get(id!)!;
      team.play.chain++;
      team.play.active = true;
      team.status = "playing";
      scheduleBots(room, team, now + 1200);
    }
  }
}

function endOvertime(room: Room, now: number) {
  const tied = currentStage(room).matches.filter((match) => !match.winner);
  for (const match of tied) {
    const jinxer = match.teams.find(
      (id) => id !== null && room.teams.get(id)!.play.firstJinxAt !== null,
    );
    if (jinxer) {
      settleMatch(room, match, jinxer, "overtime");
      continue;
    }
    // Still nobody: count how warm and hot all their links were, in the
    // round and in overtime.
    const [a, b] = match.teams.map((id) => room.teams.get(id!)!);
    const { winner, reason } = decideByPoints(a.play, b.play);
    settleMatch(room, match, winner === 0 ? a.id : b.id, reason);
  }
  startTally(room, now, tied);
}

/* Placement for a team knocked out in a stage with this many matches:
   final -> 2nd, semifinal -> 3rd, quarterfinal -> 5th.                    */
const placementFor = (matches: number) => matches + 1;

/* Teams that just lost their match get their place and rewards. */
function rewardLosers(room: Room, stage: Stage) {
  for (const match of stage.matches) {
    if (!match.winner) continue;
    const loser = match.teams.find((id) => id && id !== match.winner);
    const team = loser ? room.teams.get(loser)! : null;
    if (!team || team.rewards) continue;
    team.placement = placementFor(stage.matches.length);
    team.rewards = rewardsFor(room, team);
  }
}

function finishStage(room: Room, now: number) {
  const stage = currentStage(room);

  for (const team of room.teams.values()) {
    team.play.active = false;
    stopBots(room, team);
  }

  if (stage.name === "free") {
    for (const team of room.teams.values())
      team.rewards = rewardsFor(room, team);
    room.phase = "done";
    room.phaseEndsAt = null;
    botsSayGoodbye(room, now);
    return;
  }

  if (stage.matches.length === 1) {
    const champion = room.teams.get(stage.matches[0].winner!)!;
    champion.placement = 1;
    champion.rewards = rewardsFor(room, champion);
    room.phase = "done";
    room.phaseEndsAt = null;
    botsSayGoodbye(room, now);
    return;
  }

  // Winners of matches 1 and 2 meet next, then 3 and 4, and so on.
  const winners = stage.matches.map((match) => match.winner!);
  const nextMatches: Match[] = [];
  for (let i = 0; i < winners.length; i += 2) {
    nextMatches.push({
      teams: [winners[i], winners[i + 1]],
      winner: null,
      reason: null,
      overtime: false,
    });
  }
  room.stages.push({
    name: stageName(nextMatches.length),
    matches: nextMatches,
  });
  room.phase = "break";
  room.phaseEndsAt = now + BREAK_MS;
}

/* At the end, a few strangers say "gg" in the chat. */
function botsSayGoodbye(room: Room, now: number) {
  const bots = [...room.players.values()].filter(
    (player) => player.bot && !player.away,
  );
  for (const bot of shuffle(bots).slice(0, 3)) {
    if (Math.random() < 0.5)
      say(
        room,
        bot.id,
        pickOne(["gg", "gg wp", "good game!", "ribbit!", "bien jugado"]),
        now + between(1000, 4000),
      );
  }
}

/* ---- Rewards ------------------------------------------------------------------ */
function rewardsFor(room: Room, team: Team): Rewards {
  const jinxes = Math.min(team.totalJinxes, 12);
  const place = team.placement ?? 5;
  if (room.kind === "ranked") {
    // Only your place counts. These are the Rank 1 amounts: each
    // player's device works out their own from their rank (see
    // rankPlaceRewards in catalog.ts).
    return rankPlaceRewards(place, 0);
  }
  if (room.settings.mode === "duo") {
    return { flies: 4 * jinxes, xp: 20 + 5 * jinxes, rankPoints: 0 };
  }
  const placeBonus =
    ({ 1: 40, 2: 20, 3: 10 } as Record<number, number>)[place] ?? 0;
  return {
    flies: 5 * jinxes + placeBonus,
    xp: 25 + 5 * jinxes + placeBonus,
    rankPoints: 0,
  };
}

/* ---- Catching a room up to the present ------------------------------------------- */
function advance(room: Room, now: number) {
  // Players who stopped checking in.
  for (const player of [...room.players.values()]) {
    if (player.bot) continue;
    const gone = now - player.lastSeen;
    // Watchers (no seat, no team) and people on the results screen who
    // stopped checking in simply leave: nobody is counting on them.
    const watching =
      !room.seats.includes(player.id) &&
      ![...room.teams.values()].some((team) =>
        team.members.includes(player.id),
      );
    if (
      (room.phase === "lobby" && gone > LOBBY_TIMEOUT_MS) ||
      (watching && gone > LOBBY_TIMEOUT_MS) ||
      (room.phase === "done" && gone > AWAY_MS)
    ) {
      removePlayer(room, player.id);
    } else if (
      room.phase !== "lobby" &&
      room.phase !== "done" &&
      now - player.lastSeen > AWAY_MS
    ) {
      // A bot takes over so their teammate can keep playing. Vanishing from
      // a ranked game against people counts as leaving it.
      if (leavingCounts(room, player)) addStrike(player.token!, now);
      player.bot = true;
      player.away = true;
      player.skill = 0.6;
      const team = [...room.teams.values()].find((entry) =>
        entry.members.includes(player.id),
      );
      if (team?.play.active) scheduleBots(room, team, now);
    }
  }

  // Replay every event that should have happened, oldest first.
  for (let guard = 0; guard < 2000; guard++) {
    let when = Infinity;
    let run: (() => void) | null = null;

    if (room.phaseEndsAt !== null && room.phaseEndsAt < when) {
      when = room.phaseEndsAt;
      const at = when;
      run = () => {
        if (room.phase === "intro") startStage(room, at);
        else if (room.phase === "play") endStage(room, at);
        else if (room.phase === "overtime") endOvertime(room, at);
        else if (room.phase === "tally") endTally(room, at);
        else if (room.phase === "break") {
          room.stageIndex++;
          startStage(room, at);
        }
      };
    }

    if (room.phase === "play" || room.phase === "overtime") {
      for (const team of room.teams.values()) {
        if (!team.play.active) continue;
        for (const id of team.members) {
          const player = room.players.get(id);
          if (
            player?.bot &&
            player.nextActAt !== null &&
            player.nextActAt < when
          ) {
            when = player.nextActAt;
            const at = when;
            run = () => botTurn(room, team, player, at);
          }
        }
      }
    }

    if (
      room.phase === "lobby" &&
      room.nextStrangerAt !== null &&
      room.nextStrangerAt < when
    ) {
      when = room.nextStrangerAt;
      const at = when;
      run = () => strangerArrives(room, at);
    }

    if (!run || when > now) break;
    run();
  }

  // In the waiting room, people without a seat (the room was full when they
  // came in) sit down as soon as a seat is free.
  if (room.phase === "lobby") {
    for (const player of room.players.values()) {
      if (player.bot || room.seats.includes(player.id)) continue;
      const seat = seatForPerson(room);
      if (seat === -1) break;
      room.seats[seat] = player.id;
    }
  }

  // Nobody real is left: close the room.
  if (![...room.players.values()].some((player) => !player.bot))
    store.rooms.delete(room.code);
}

/* A stranger wanders into a public lobby with free seats. */
function strangerArrives(room: Room, now: number) {
  room.nextStrangerAt = null;
  if (!room.settings.isPublic || room.phase !== "lobby") return;
  const seat = freeSeat(room);
  if (seat === -1) return;
  const bot = makeBot(room, now);
  room.players.set(bot.id, bot);
  room.seats[seat] = bot.id;
  if (Math.random() < 0.6) say(room, bot.id, pickOne(BOT_HELLOS), now + 800);
  if (freeSeat(room) !== -1) room.nextStrangerAt = now + between(2500, 6500);
}

/* ---- Turning a room into what one player is allowed to see ------------------------- */
function viewFor(room: Room, you: Player | undefined, now: number): RoomView {
  const players: PlayerView[] = [...room.players.values()].map((player) => ({
    id: player.id,
    name: player.name,
    look: player.look,
    frame: player.frame,
    card: player.card,
    // In ranked nobody may tell who is a computer frog.
    bot: player.bot && !player.away && room.kind !== "ranked",
    away: player.away,
    // A reaction scheduled for later (bots "typing") stays hidden until then.
    emote: player.emote && player.emote.at <= now ? player.emote : null,
  }));

  const teams: TeamView[] = [...room.teams.values()].map((team) => ({
    id: team.id,
    name: team.name,
    color: team.color,
    members: team.members,
    status: team.status,
    attempts: team.play.attempts,
    ready: [...team.play.pending.keys()],
    // The only unrevealed word ever sent is your own.
    yourWord: you ? (team.play.pending.get(you.id) ?? null) : null,
    chain: team.play.chain,
    jinxes: team.play.jinxes,
    firstJinxAt: team.play.firstJinxAt,
    totalJinxes: team.totalJinxes,
    firstTryJinxes: team.firstTryJinxes,
    fastestJinx: team.fastestJinx,
    placement: team.placement,
    rewards: team.rewards,
  }));

  return {
    code: room.code,
    kind: room.kind,
    phase: room.phase,
    phaseEndsAt: room.phaseEndsAt,
    stageStartedAt: room.stageStartedAt,
    tallyStartedAt: room.tallyStartedAt ?? null,
    serverNow: now,
    settings: room.settings,
    leaderId: room.leaderId,
    you: you?.id ?? "",
    players,
    seats: room.seats,
    teams,
    stages: room.stages.map((stage) => ({
      name: stage.name,
      matches: stage.matches.map((match) => ({ ...match })),
    })),
    stageIndex: room.stageIndex,
    gameId: room.gameId,
    chat: room.chat.filter((line) => line.at <= now),
    practice: room.practice,
    canSkip: !!you && canSkip(room, you),
    leaveCost: you ? leaveCostFor(room, you) : "free",
    teammateLeft: !!you && teammateLeft(room, you),
  };
}

/* ---- Everything a browser can ask for ---------------------------------------------- */

function cleanUp(now: number) {
  for (const [code, room] of store.rooms) {
    if (now - room.lastActivity > ROOM_EXPIRY_MS) store.rooms.delete(code);
  }
}

function getRoom(code: string) {
  const room = store.rooms.get(String(code ?? "").toUpperCase());
  if (!room) throw new GameError("error.noRoom");
  return room;
}

/* Finds the player with this secret token, and marks them as still here. */
function whoIs(room: Room, token: string, now: number) {
  // An old poll arriving after Leave must not silently rejoin the match,
  // so a player who pressed Leave (away, lastSeen 0) is skipped. If they
  // joined again afterwards, that newer player is the one found.
  // Timed-out players have a real lastSeen time and may reconnect normally.
  const player = [...room.players.values()].find(
    (entry) => entry.token === token && !(entry.away && entry.lastSeen === 0),
  );
  if (player) {
    player.lastSeen = now;
    room.lastActivity = now;
    if (player.away) {
      // They came back: hand control back to them.
      player.away = false;
      player.bot = false;
      player.nextActAt = null;
    }
  }
  return player;
}

/* ---- Skipping ahead (games where you are the only real player) ----------------------
 *
 * A match is decided only when the round ends, so you cannot skip your own.
 * But when you have no opponent (a bye), you are out, or somebody already
 * Jinxed in your overtime, there is nothing left for you to do but wait for
 * the computer teams. SKIP jumps to the end of the round. The computer teams'
 * answers were already scheduled, so the round is "fast-forwarded":
 * everything that would have happened before time ran out still happens,
 * just right now. Nobody's result changes.
 */
function canSkip(room: Room, you: Player) {
  // Never in ranked: it would show that everyone else is a computer frog.
  if (room.kind === "ranked") return false;
  const humans = [...room.players.values()].filter((player) => !player.bot);
  if (humans.length !== 1 || humans[0].id !== you.id) return false;
  if (room.phase !== "play" && room.phase !== "overtime") return false;
  const stage = currentStage(room);
  if (stage.name === "free") return false;
  const team = [...room.teams.values()].find((entry) =>
    entry.members.includes(you.id),
  );
  if (!team || team.status === "out" || team.status === "waiting") return true;
  const match = stage.matches.find((entry) => entry.teams.includes(team.id));
  if (!match || match.winner || !match.teams[1]) return true;
  return room.phase === "overtime" && jinxedIn(room, match);
}

function skipAhead(room: Room, now: number) {
  if (room.phaseEndsAt === null || room.phaseEndsAt <= now) return;
  // Move the round's clock back so it ends right now, then replay it.
  const shift = room.phaseEndsAt - now;
  room.phaseEndsAt -= shift;
  if (room.stageStartedAt !== null) room.stageStartedAt -= shift;
  for (const player of room.players.values()) {
    if (player.nextActAt !== null) player.nextActAt -= shift;
  }
  advance(room, now);
}

/*
 * TESTING ONLY (remove before launch, with the button in Arena.tsx).
 * Your team wins its match right now: the other team stops playing, yours
 * gets one Jinx more than theirs, and the round ends as usual (results,
 * then the next stage).
 */
function devWin(room: Room, you: Player, now: number) {
  if (room.phase !== "play" && room.phase !== "overtime") return;
  const team = [...room.teams.values()].find((entry) =>
    entry.members.includes(you.id),
  );
  if (!team || !team.play.active) return;
  const match = currentStage(room).matches.find((entry) =>
    entry.teams.includes(team.id),
  );
  const otherId = match?.teams.find((id) => id && id !== team.id);
  const other = otherId ? room.teams.get(otherId) : undefined;
  if (other) {
    stopTeam(room, other);
    if (room.phase === "overtime") {
      other.play.jinxes = 0;
      other.play.firstJinxAt = null;
    }
  }
  const play = team.play;
  const sinceStart = Math.max(0, now - (room.stageStartedAt ?? now));
  const words = Object.fromEntries(team.members.map((id) => [id, "jinx"]));
  while (play.jinxes <= (other?.play.jinxes ?? 0)) {
    play.attempts.push({ words, at: sinceStart, jinx: true, chain: play.chain, close: null });
    play.jinxes++;
    team.totalJinxes++;
    play.firstJinxAt ??= sinceStart;
    team.fastestJinx = Math.min(team.fastestJinx ?? Infinity, sinceStart);
    play.chain++;
  }
  stopTeam(room, team);
  // End the round now, playing out what the other matches had left.
  skipAhead(room, now);
}

/* ---- Leaving matches against real people ----------------------------------------- */
function standingOf(token: string, now: number): Standing {
  const record = penalties.get(token);
  if (!record) return { strikes: 0, bannedUntil: null, banMsLeft: 0 };
  if (record.bannedUntil !== null && record.bannedUntil <= now)
    record.bannedUntil = null;
  if (!record.bannedUntil && now - record.lastStrikeAt > STRIKES_FORGOTTEN_MS) {
    penalties.delete(token);
    return { strikes: 0, bannedUntil: null, banMsLeft: 0 };
  }
  return {
    strikes: record.strikes,
    bannedUntil: record.bannedUntil,
    banMsLeft: record.bannedUntil ? record.bannedUntil - now : 0,
  };
}

/* Is this player still in the middle of a match (not in the lobby, not
   knocked out, not finished)? */
function stillPlaying(room: Room, player: Player) {
  if (room.phase === "lobby" || room.phase === "done") return false;
  const team = [...room.teams.values()].find((entry) =>
    entry.members.includes(player.id),
  );
  return !!team && team.status !== "out";
}

/* Did this player's teammate walk out (a bot is finishing for them)? */
function teammateLeft(room: Room, player: Player) {
  const team = [...room.teams.values()].find((entry) =>
    entry.members.includes(player.id),
  );
  return !!team?.members.some((id) => {
    const mate = room.players.get(id);
    return id !== player.id && !!mate?.token && mate.away;
  });
}

/* Does walking out of this game right now earn a strike? Only in ranked
   games against real people, while your team is still in it, and not if
   your teammate already left you on your own. */
function leavingCounts(room: Room, player: Player) {
  if (room.kind !== "ranked" || !player.token || player.away) return false;
  return stillPlaying(room, player) && !teammateLeft(room, player);
}

/* What leaving right now costs (see LeaveCost in types.ts). */
function leaveCostFor(room: Room, player: Player): LeaveCost {
  if (!stillPlaying(room, player)) return "free";
  if (room.kind !== "ranked") return "game";
  return leavingCounts(room, player) ? "strike" : "free";
}

function addStrike(token: string, now: number): Standing {
  const before = standingOf(token, now);
  const strikes = before.strikes + 1;
  const bannedUntil =
    strikes >= 3
      ? now + BAN_LENGTHS_MS[Math.min(strikes - 3, BAN_LENGTHS_MS.length - 1)]
      : before.bannedUntil;
  penalties.set(token, { strikes, lastStrikeAt: now, bannedUntil });
  return standingOf(token, now);
}

export type Action =
  | { type: "create"; profile: Profile }
  | { type: "join"; code: string; profile: Profile }
  | { type: "view"; code: string }
  | { type: "seat"; code: string; seat: number }
  | { type: "settings"; code: string; settings: Partial<RoomSettings> }
  | { type: "kick"; code: string; playerId: string }
  | { type: "start"; code: string }
  | { type: "submit"; code: string; word: string; autocorrect?: boolean }
  | { type: "leave"; code: string }
  | { type: "again"; code: string }
  | { type: "emote"; code: string; emote: Emote }
  | { type: "chat"; code: string; text: string }
  | { type: "practice"; profile: Profile }
  | { type: "queue"; profile: Profile; mode?: string } // mode: from older pages, ignored
  | { type: "unqueue" }
  | { type: "standing" }
  | { type: "devClearBan" } // testing only
  | { type: "pond" }
  | { type: "skip"; code: string }
  | { type: "devWin"; code: string };

/*
 * The single entry point. Every request from a browser comes through here
 * with the player's secret token and what they want to do.
 */
export function handle(token: string, action: Action, now = Date.now()) {
  cleanUp(now);

  switch (action.type) {
    case "create":
      return { code: createCasualRoom(token, action.profile, now) };

    case "practice":
      return { code: createPracticeRoom(token, action.profile, now) };

    case "queue":
      return {
        queue: joinQueue(token, action.profile, now),
      };

    case "unqueue":
      store.queue = store.queue.filter((entry) => entry.token !== token);
      return {};

    case "standing":
      return { standing: standingOf(token, now) };

    // TESTING ONLY (remove before launch): clears your strikes and timeout.
    // Only works on your own computer.
    case "devClearBan":
      if (process.env.NODE_ENV === "development") penalties.delete(token);
      return { standing: standingOf(token, now) };

    case "pond":
      return { pond: pondView(now) };
  }

  const room = getRoom(action.code);
  let you = whoIs(room, token, now);
  // Count the current heartbeat before checking for absent players. A late
  // poll must not turn its own returning player into a bot or delete the room.
  advance(room, now);
  if (!you && action.type !== "join") throw new GameError("error.notInRoom");
  const isLeader = !!you && room.leaderId === you.id;

  switch (action.type) {
    case "join": {
      if (you) break; // already in
      if (room.kind === "ranked") throw new GameError("error.rankedPrivate");
      if (room.practice) throw new GameError("error.started");
      // A game is on, or every seat has a real person in it: come in and
      // watch. You get a seat when one frees up, or when the room goes back
      // to its lobby for the next game (see "again").
      const seat = room.phase === "lobby" ? seatForPerson(room) : -1;
      you = makeHuman(token, action.profile, now);
      room.players.set(you.id, you);
      if (seat !== -1) room.seats[seat] = you.id;
      room.leaderId ??= you.id;
      break;
    }

    case "view":
      break;

    case "seat": {
      if (!you || room.phase !== "lobby") break;
      const seat = Math.floor(action.seat);
      if (
        !Number.isFinite(seat) ||
        seat < 0 ||
        seat >= room.seats.length ||
        room.seats[seat]
      )
        break;
      room.seats = room.seats.map((id: string | null) =>
        id === you!.id ? null : id,
      );
      room.seats[seat] = you.id;
      break;
    }

    case "settings": {
      if (!isLeader) throw new GameError("error.notLeader");
      if (room.phase !== "lobby") break;
      const change = action.settings;
      const next: RoomSettings = { ...room.settings };
      if (change.mode === "duo" || change.mode === "tournament")
        next.mode = change.mode as Mode;
      if (
        typeof change.maxTeams === "number" &&
        Number.isFinite(change.maxTeams)
      ) {
        next.maxTeams = Math.min(8, Math.max(2, Math.round(change.maxTeams)));
      }
      if (
        typeof change.roundSeconds === "number" &&
        Number.isFinite(change.roundSeconds)
      ) {
        next.roundSeconds = Math.min(
          180,
          Math.max(30, Math.round(change.roundSeconds)),
        );
      }
      if (typeof change.isPublic === "boolean") next.isPublic = change.isPublic;
      // Fewer seats than frogs? Computer frogs step out to make room
      // (from the last seats first); real people never get pushed out.
      const wanted = seatCount(next);
      for (let i = room.seats.length - 1; i >= 0; i--) {
        if (room.seats.filter(Boolean).length <= wanted) break;
        const id = room.seats[i];
        if (id && room.players.get(id)?.bot) removePlayer(room, id);
      }
      if (!resizeSeats(room, seatCount(next)))
        throw new GameError("error.tooMany");
      room.settings = next;
      room.nextStrangerAt =
        next.isPublic && freeSeat(room) !== -1
          ? now + between(1500, 3500)
          : null;
      break;
    }

    case "kick": {
      if (!isLeader) throw new GameError("error.notLeader");
      if (room.phase === "lobby" && action.playerId !== you!.id) {
        removePlayer(room, action.playerId);
        if (room.settings.isPublic && room.nextStrangerAt === null) {
          room.nextStrangerAt = now + between(4000, 8000);
        }
      }
      break;
    }

    case "start": {
      if (!isLeader) throw new GameError("error.notLeader");
      if (room.phase !== "lobby") break;
      const problem = startProblem(room);
      if (problem) throw new GameError(problem);
      startGame(room, now);
      break;
    }

    case "submit": {
      if (!you) throw new GameError("error.notInRoom");
      const team = [...room.teams.values()].find((entry) =>
        entry.members.includes(you!.id),
      );
      if (!team || !team.play.active) throw new GameError("game.errNotNow");
      if (team.play.pending.has(you.id)) throw new GameError("game.errLocked");
      const chainSoFar = team.play.attempts.filter(
        (attempt: Attempt) => attempt.chain === team.play.chain,
      );
      const used = chainSoFar.flatMap((attempt: Attempt) =>
        Object.values(attempt.words),
      );
      // Check offensive input before correcting it, so misspellings cannot
      // evade moderation. Correction runs here rather than loading the bot's
      // entire vocabulary onto every game screen.
      if (isRude(action.word)) throw new GameError("game.errRude");
      // The same goes for telling a teammate the word ("say moon").
      if (isCheating(action.word)) throw new GameError("game.errCheat");
      let word = action.word;
      if (action.autocorrect) {
        // Stray symbols first ("grease]"), then typos. If nothing is left,
        // keep what was typed, so the player is told "Letters only".
        // (The numbers in a name like "R2-D2" are not stray.)
        if (!isNumberName(word)) word = dropSymbols(word) || word;
        if (isRude(word)) throw new GameError("game.errRude");
        word = autocorrect(word, you.language) ?? word;
      }
      const problem = checkWord(word, used);
      if (problem) throw new GameError(problem);
      lockWord(room, team, you.id, word, now);
      break;
    }

    case "leave": {
      if (!you) break;
      // Walking out on real people mid-match earns a strike.
      const standing = leavingCounts(room, you) ? addStrike(token, now) : null;
      if (room.phase === "lobby" || room.phase === "done")
        removePlayer(room, you.id);
      else {
        you.bot = true;
        you.away = true;
        you.lastSeen = 0;
        const team = [...room.teams.values()].find((entry) =>
          entry.members.includes(you!.id),
        );
        if (team?.play.active) scheduleBots(room, team, now);
      }
      if (![...room.players.values()].some((player) => !player.bot))
        store.rooms.delete(room.code);
      return standing ? { standing } : {};
    }

    case "skip": {
      if (!you || !canSkip(room, you)) break;
      skipAhead(room, now);
      break;
    }

    // TESTING ONLY (remove before launch): only works on your own computer.
    case "devWin": {
      if (process.env.NODE_ENV !== "development" || !you) break;
      devWin(room, you, now);
      break;
    }

    case "emote": {
      if (!you || !EMOTES.includes(action.emote)) break;
      // One reaction every 1.2 seconds is plenty.
      if (you.emote && now - you.emote.at < 1200) break;
      react(you, action.emote, now);
      break;
    }

    case "chat": {
      if (!you) break;
      // Chat is for the lobby and the results. During a round it would let
      // teammates just tell each other the word.
      if (room.phase !== "lobby" && room.phase !== "done")
        throw new GameError("error.chatClosed");
      const text = cleanText(
        String(action.text ?? "")
          .replace(/\s+/g, " ")
          .trim()
          .slice(0, 120),
      );
      if (!text) break;
      const recent = room.chat.filter(
        (line: ChatLine) => line.playerId === you!.id && now - line.at < 5000,
      );
      if (recent.length >= 3) throw new GameError("error.slowDown");
      say(room, you.id, text, now);
      break;
    }

    case "again": {
      if (!isLeader) throw new GameError("error.notLeader");
      if (room.phase !== "done" || room.kind !== "casual") break;
      // Back to the lobby with the same people. Anyone who left is cleared.
      for (const player of [...room.players.values()]) {
        if (player.away) removePlayer(room, player.id);
      }
      room.phase = "lobby";
      room.phaseEndsAt = null;
      room.teams = new Map();
      room.stages = [];
      room.stageIndex = 0;
      room.gameId = randomId(8);
      // People who came in to watch now get a seat, if there is one.
      for (const player of room.players.values()) {
        if (player.bot || room.seats.includes(player.id)) continue;
        const seat = seatForPerson(room);
        if (seat !== -1) room.seats[seat] = player.id;
      }
      if (room.settings.isPublic && freeSeat(room) !== -1)
        room.nextStrangerAt = now + 3000;
      break;
    }
  }

  return { view: viewFor(room, you, now) };
}

/* ---- The Casual page: the list of open rooms ------------------------------------------
 *
 * The room list shows public casual rooms, named after their host. Each one
 * says how many real people are in it, how many seats it has, and whether a
 * game is on. Bots are not counted: they step aside when a person joins.
 */
function listRooms(now: number): RoomListing[] {
  const list: RoomListing[] = [];
  for (const room of [...store.rooms.values()]) {
    if (room.kind !== "casual" || room.practice || !room.settings.isPublic)
      continue;
    advance(room, now); // so the list is up to date (and empty rooms close)
    if (!store.rooms.has(room.code)) continue;
    const host = room.leaderId ? room.players.get(room.leaderId) : undefined;
    if (!host) continue;
    const people = [...room.players.values()].filter(
      (player) => !player.bot && !player.away,
    );
    // Playing (in a seat or on a team) or just watching.
    const playing = people.filter(
      (player) =>
        room.seats.includes(player.id) ||
        [...room.teams.values()].some((team) =>
          team.members.includes(player.id),
        ),
    ).length;
    list.push({
      code: room.code,
      host: host.name,
      hostLook: host.look,
      players: playing,
      watchers: people.length - playing,
      max: room.seats.length,
      status: room.phase === "lobby" ? "lobby" : "playing",
      mode: room.settings.mode,
      roundSeconds: room.settings.roundSeconds,
    });
  }
  // Rooms waiting for players first, then the busiest.
  list.sort(
    (a, b) =>
      Number(a.status === "playing") - Number(b.status === "playing") ||
      b.players - a.players,
  );
  return list.slice(0, 40);
}

function pondView(now: number): PondView {
  return { rooms: listRooms(now) };
}

/* ---- Ranked matchmaking ------------------------------------------------------------
 *
 * There is one way to play ranked: FIND MATCH. A tournament starts as soon as
 * 16 real players are searching at once. If that takes longer than
 * RANKED_FILL_MS, computer frogs take the empty seats. They look and play
 * like everyone else: nothing on the screen says who is a computer frog.
 */
function joinQueue(token: string, profile: Profile, now: number): QueueView {
  const seatsNeeded = RANKED_TEAMS * 2;

  // Timed out for leaving too many matches: say so, and do not queue.
  const standing = standingOf(token, now);
  if (standing.bannedUntil) {
    store.queue = store.queue.filter((item) => item.token !== token);
    return {
      found: 0,
      needed: seatsNeeded,
      roomCode: null,
      searching: 0,
      waitedMs: 0,
      standing,
    };
  }

  // Drop people who stopped waiting, and old finished entries.
  store.queue = store.queue.filter((entry) =>
    entry.roomCode
      ? now - entry.lastSeen < 60000
      : now - entry.lastSeen < QUEUE_TIMEOUT_MS,
  );

  let entry = store.queue.find((item) => item.token === token);
  // A finished (or abandoned) match does not count: queue up again.
  const oldRoom = entry?.roomCode ? store.rooms.get(entry.roomCode) : undefined;
  const oldSelf =
    oldRoom &&
    [...oldRoom.players.values()].find((player) => player.token === token);
  const stale =
    !!entry?.roomCode &&
    (!oldRoom || oldRoom.phase === "done" || !oldSelf || oldSelf.away);
  if (!entry || stale) {
    store.queue = store.queue.filter((item) => item.token !== token);
    entry = { token, profile, joinedAt: now, lastSeen: now, roomCode: null };
    store.queue.push(entry);
  }
  entry.lastSeen = now;

  if (!entry.roomCode) {
    const waiting = store.queue.filter((item) => !item.roomCode);
    const longest = Math.max(...waiting.map((item) => now - item.joinedAt));
    const fillMs =
      (globalThis as { __jinxFillMs?: number }).__jinxFillMs ?? RANKED_FILL_MS;
    if (waiting.length >= seatsNeeded || longest >= fillMs)
      startRankedRoom(waiting.slice(0, seatsNeeded), now);
  }

  const searching = store.queue.filter((item) => !item.roomCode).length;
  return {
    found: entry.roomCode ? seatsNeeded : searching,
    needed: seatsNeeded,
    roomCode: entry.roomCode,
    searching,
    waitedMs: now - entry.joinedAt,
    standing,
  };
}

function startRankedRoom(entries: QueueEntry[], now: number) {
  const room = newRoom(
    "ranked",
    {
      mode: "tournament",
      maxTeams: RANKED_TEAMS,
      roundSeconds: RANKED_ROUND_SECONDS,
      isPublic: false,
    },
    entries[0].profile.language === "es" ? "es" : "en",
    now,
  );
  // Opponent bots are as tough as the players' average rank.
  const points =
    entries.reduce(
      (sum, entry) => sum + (Number(entry.profile.rankPoints) || 0),
      0,
    ) / entries.length;
  room.opponents = opponentsFor(points);

  const people: Player[] = entries.map((entry) =>
    makeHuman(entry.token, entry.profile, now),
  );
  while (people.length < RANKED_TEAMS * 2)
    people.push(makeBot(room, now, people));
  // Teammates are random. Nobody chooses who they play with.
  room.seats = shuffle(people).map((player) => {
    room.players.set(player.id, player);
    return player.id;
  });
  for (const entry of entries) entry.roomCode = room.code;
  startGame(room, now);
}
