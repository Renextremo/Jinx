import type { Look, Text } from "../catalog";

/*
 * types.ts
 * --------
 * The shapes of the data that travel between the game server and the
 * browser. Both sides import this file, so they always agree.
 *
 * Words you will see a lot:
 *   room     one game: its players, settings and progress
 *   seat     a place in a team. Seats 0 and 1 are team 1, seats 2 and 3 are
 *            team 2, and so on.
 *   stage    one round of the tournament (quarterfinal, semifinal, final)
 *   match    two teams racing each other inside a stage
 *   attempt  one try: both teammates reveal a word at the same time
 *   chain    attempts in a row until a Jinx. After a Jinx a new chain starts.
 */

export type Language = "en" | "es";
export type RoomKind = "casual" | "ranked";

/* duo = two players try to Jinx together, just for fun.
   tournament = teams of two in a knockout bracket.                          */
export type Mode = "duo" | "tournament";

/*   lobby     waiting for players (casual only)
     intro     showing the bracket before the first stage
     play      a stage is running
     overtime  extra time for matches where no team Jinxed
     break     results of a stage, before the next one
     done      the game is over                                          */
export type Phase = "lobby" | "intro" | "play" | "overtime" | "break" | "done";

export type RoomSettings = {
  mode: Mode;
  maxTeams: number; // 2 to 8 (always 1 in duo)
  roundSeconds: number; // length of each stage
  isPublic: boolean; // strangers may join
};

/* What a player sends about themselves when joining. */
export type Profile = {
  name: string;
  look: Look;
  language: Language;
  rankPoints?: number;
  frame?: string; // profile picture frame id
  card?: PublicCard; // what other players can see about you
};

/*
 * A player's public profile card: what other players see when they tap
 * your picture in a game. It comes from your own save, so it is only as
 * up to date as the moment you joined the room.
 */
export type PublicCard = {
  level: number;
  rankPoints: number;
  banner: string;
  frame: string;
  friendCode: string; // so they can add you as a friend
  stats: {
    games: number;
    wins: number;
    rankedGames: number;
    jinxes: number;
    firstTryJinxes: number;
    fastestJinx: number | null;
  };
  achievements: string[]; // ids of achievements you have
};

/* How you stand for leaving ranked games against real people mid-match. */
export type Standing = {
  strikes: number; // forgotten after a day without leaving
  bannedUntil: number | null; // server time; banned from "vs players" until then
  banMsLeft: number; // how long the ban still lasts (0 = not banned)
};

/* Quick reactions players can send during a game. No free text is allowed
   while playing, so nobody can just tell their teammate the word.          */
export const EMOTES = ["nice", "close", "hmm", "hurry", "gg"] as const;
export type Emote = (typeof EMOTES)[number];

export type ChatLine = {
  id: number;
  playerId: string;
  text: string;
  at: number;
};

export type PlayerView = {
  id: string;
  name: string;
  look: Look;
  frame: string; // profile picture frame id
  card: PublicCard | null; // their public profile (see PublicCard)
  bot: boolean; // a stranger frog played by the computer
  away: boolean; // a real player who left; a bot finishes for them
  emote: { id: Emote; at: number } | null; // latest reaction (server time)
};

export type Attempt = {
  words: Record<string, string>; // player id -> word
  at: number; // milliseconds after the stage started
  jinx: boolean;
  chain: number;
  close: 0 | 1 | 2 | null; // on a miss: 2 hot, 1 warm, 0 cold, null unknown
};

export type StageName = "quarter" | "semi" | "final" | "free";

export type TeamStatus =
  | "playing" // racing in the current stage
  | "through" // won their match this stage (or got a bye)
  | "waiting" // not playing right now (overtime they are not in)
  | "out"; // knocked out

export type Rewards = { flies: number; xp: number; rankPoints: number };

export type TeamView = {
  id: string;
  name: Text; // a color: "Team Red", "Team Blue"...
  color: string; // the team's color, for its bars on screen
  members: string[]; // player ids
  status: TeamStatus;
  // This stage:
  attempts: Attempt[];
  ready: string[]; // players who have locked in a word for the next reveal
  yourWord: string | null; // your own locked word (only you can see it)
  chain: number; // which chain is running now (attempts with this number)
  jinxes: number;
  firstJinxAt: number | null;
  // Whole game:
  totalJinxes: number;
  firstTryJinxes: number; // Jinxes on the first word of a chain
  fastestJinx: number | null; // quickest Jinx of the game, ms into its round
  placement: number | null; // 1 = champion, 2 = finalist, 3 = semifinal...
  rewards: Rewards | null; // set once the team is done
};

export type MatchReason = "faster" | "only" | "overtime" | "coin" | "bye";

export type MatchView = {
  teams: [string, string | null]; // null = no opponent (a bye)
  winner: string | null;
  reason: MatchReason | null;
  overtime: boolean;
};

export type StageView = { name: StageName; matches: MatchView[] };

export type RoomView = {
  code: string;
  kind: RoomKind;
  phase: Phase;
  phaseEndsAt: number | null; // server time
  stageStartedAt: number | null; // server time
  serverNow: number; // so the browser can line its clock up with the server
  settings: RoomSettings;
  leaderId: string | null;
  you: string; // your player id
  players: PlayerView[];
  seats: (string | null)[];
  teams: TeamView[];
  stages: StageView[];
  stageIndex: number;
  gameId: string; // changes with every new game in the room
  chat: ChatLine[]; // lobby chat, newest last
  practice: boolean; // a practice game against a computer partner
  vsBots: boolean; // ranked against computer frogs
  canSkip: boolean; // you may skip to the end of this round (only player, match decided)
  leaveCost: LeaveCost; // what leaving right now would cost you
  teammateLeft: boolean; // your teammate walked out of this match
};

/*
 * What walking out of the game right now would cost:
 *   free     nothing: you are not in a match (lobby, out, or it is over)
 *   game     a casual or practice match: you just lose the game
 *   points   ranked against bots: you lose some rank points
 *   strike   ranked against people: rank points AND a strike
 */
export type LeaveCost = "free" | "game" | "points" | "strike";

/* Ranked against computer frogs, or against real people only. */
export type RankedMode = "bots" | "players";

/* What the server answers while you wait in the ranked queue. */
export type QueueView = {
  mode: RankedMode;
  found: number; // seats filled so far
  needed: number; // seats in a tournament (16)
  roomCode: string | null; // set once the tournament is ready
  searching: number; // real players searching in this mode right now
  waitedMs: number; // how long you have been searching
  standing: Standing;
};

/*
 * One open room in the Casual room list. Only public casual rooms are
 * listed (not practice games, not ranked). The room is named after its
 * host.
 */
export type RoomListing = {
  code: string;
  host: string; // the leader's name, used as the room's name
  hostLook: Look;
  players: number; // real people in the room (bots step aside for them)
  watchers: number; // real people watching, waiting for a seat
  max: number; // seats in the room
  status: "lobby" | "playing"; // waiting to start, or a game is on
  mode: Mode;
  roundSeconds: number;
};

/* What the Casual page gets with every check-in. */
export type PondView = {
  rooms: RoomListing[];
};
