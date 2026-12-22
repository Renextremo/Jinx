"use client";

import { useSyncExternalStore } from "react";
import {
  DEFAULT_LOOK,
  DEFAULT_FRAME,
  FRAMES,
  findItem,
  ownsItem,
  rankFor,
  rankPlaceRewards,
  rewardItems,
  rewardName,
  fliesForReaching,
  levelFor,
  xpToFinishLevel,
} from "./catalog";
import type { Look, Reward } from "./catalog";
import type { PublicCard } from "./game/types";
import { MESSAGES, fill } from "./messages";
import type { MessageKey } from "./messages";
import { newlyReached } from "./achievements";
import { setMusicEnabled, setMusicVolume } from "./music";
import { countGame, progressOn, unclaimed } from "./missions";
import type { MissionProgress } from "./missions";
import { playSound, setSoundEnabled } from "./sound";
import { toast } from "./toast";

/*
 * player.ts
 * ---------
 * Everything the game remembers about the player: name, Flies, level, what
 * they own, what they wear, their friends, and their settings.
 *
 * There is no server or login yet, so this is saved in the browser itself
 * (in "localStorage"). That means:
 *   - it stays after closing the page
 *   - it only exists on this device and in this browser
 *   - clearing the browser's site data erases it
 * When accounts are added later, this file is the one place to change.
 *
 * Any component can read the save with `usePlayer()`. When the save changes,
 * every component using it redraws by itself.
 */

export type Language = "en" | "es";

export type Settings = {
  language: Language;
  lowPower: boolean; // fewer animations
  autocorrect: boolean; // lets the keyboard fix typed words
  sound: boolean; // sound effects
  music: boolean; // the match music
  musicVolume: number; // 0 (silent) to 1 (full)
};

/* Totals across every game played. */
export type Stats = {
  games: number;
  rankedGames: number;
  wins: number; // tournaments won
  jinxes: number;
  firstTryJinxes: number; // Jinxes on the first word of a chain
  fastestJinx: number | null; // milliseconds into a round
};

/* One line of match history. */
export type HistoryEntry = {
  id: string;
  kind: "casual" | "ranked";
  mode: "duo" | "tournament";
  placement: number | null;
  jinxes: number;
  flies: number;
  xp?: number;
  rankChange?: number; // ranked only: rank points really won or lost
  bonus?: number; // the beginner bonus that was applied (1 = none)
  rankBefore?: number; // ranked only: rank points before, which set the rank rewards
  at: number; // when it ended (milliseconds since 1970)
};

/*
 * Beginner bonus: new players earn more from each game, so the first
 * levels, outfits and ranks come quickly. It fades out by level 10.
 *   levels 1-3  x2     levels 4-6  x1.5     levels 7-9  x1.25
 */
export function beginnerBonus(level: number) {
  if (level <= 3) return 2;
  if (level <= 6) return 1.5;
  if (level <= 9) return 1.25;
  return 1;
}

/* Rewards with the bonus applied. Only gains grow; a rank point loss stays. */
export function boostRewards(
  rewards: { flies: number; xp: number; rankPoints: number },
  bonus: number,
) {
  const grow = (value: number) =>
    value > 0 ? Math.round(value * bonus) : value;
  return {
    flies: grow(rewards.flies),
    xp: grow(rewards.xp),
    rankPoints: grow(rewards.rankPoints),
  };
}

/* What a finished game tells the save, besides the rewards. */
export type GameSummary = {
  kind: "casual" | "ranked";
  mode: "duo" | "tournament";
  placement: number | null;
  jinxes: number;
  firstTryJinxes: number;
  fastestJinx: number | null;
};

export type Friend = {
  code: string;
  name: string;
  // A copy of their profile from when you added them in a game, so you can
  // open it from the Friends page. (Friends added by code don't have one.)
  look?: Look;
  card?: PublicCard;
};

export type Save = {
  name: string;
  friendCode: string; // your own code, given out in invite links
  xp: number; // all XP ever earned; the level is worked out from it
  flies: number; // the currency
  rankPoints: number;
  owned: string[]; // ids of shop items you own
  look: Look; // what your frog wears
  frame: string; // the frame around your profile picture
  friends: Friend[];
  blocked: Friend[]; // players whose chat and reactions you never see
  settings: Settings;
  claimed: string[]; // games whose rewards were already collected
  stats: Stats;
  history: HistoryEntry[]; // newest first
  achievements: string[]; // ids of achievements already collected
  missions: MissionProgress; // today's missions (see missions.ts)
  daily: { last: string; streak: number }; // the daily gift
};

const STORAGE_KEY = "jinx-save-v1";
const HISTORY_KEPT = 12; // recent games kept (3 slides of 4 on the profile)

/* What a brand new player starts with. */
export const NEW_SAVE: Save = {
  name: "",
  friendCode: "",
  xp: 0,
  flies: 300, // a welcome gift, so the shop can be tried right away
  rankPoints: 0,
  owned: [DEFAULT_LOOK.skin, DEFAULT_LOOK.hat, DEFAULT_LOOK.costume],
  look: DEFAULT_LOOK,
  frame: DEFAULT_FRAME,
  friends: [],
  blocked: [],
  settings: {
    language: "en",
    lowPower: false,
    autocorrect: true,
    sound: true,
    music: true,
    musicVolume: 0.6,
  },
  claimed: [],
  stats: {
    games: 0,
    rankedGames: 0,
    wins: 0,
    jinxes: 0,
    firstTryJinxes: 0,
    fastestJinx: null,
  },
  history: [],
  achievements: [],
  missions: { day: "", have: {}, claimed: [] },
  daily: { last: "", streak: 0 },
};

/* ---- Reading and writing the save ------------------------------------------ */
let current: Save | null = null; // the save, once it has been read
const listeners = new Set<() => void>();

/* Makes a short code like "FROG-7KQ2M". Letters that look alike (0/O, 1/I)
   are left out so codes are easy to read aloud.                             */
function makeFriendCode() {
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const random = new Uint32Array(5);
  crypto.getRandomValues(random);
  return (
    "FROG-" + Array.from(random, (n) => letters[n % letters.length]).join("")
  );
}

/* Saves survive updates. Repair missing/retired cosmetics and malformed
   fields instead of crashing every screen that reads the player's save. */
export function normalizeSave(value: unknown): Save {
  const record = (input: unknown): Record<string, unknown> =>
    input !== null && typeof input === "object" && !Array.isArray(input)
      ? input as Record<string, unknown> : {};
  const saved = record(value);
  const count = (input: unknown, fallback = 0) =>
    typeof input === "number" && Number.isFinite(input)
      ? Math.max(0, Math.min(1_000_000_000, Math.floor(input))) : fallback;
  const ids = (input: unknown) => Array.isArray(input)
    ? input.filter((item): item is string => typeof item === "string").slice(0, 1000) : [];
  const friends = (input: unknown): Friend[] => Array.isArray(input)
    ? input.filter((item) => item && typeof item.code === "string" && typeof item.name === "string").slice(0, 300) : [];
  const owned = [...new Set([...NEW_SAVE.owned, ...ids(saved.owned).filter((id) => !!findItem(id))])];
  const worn = record(saved.look);
  const look = { ...DEFAULT_LOOK };
  for (const slot of ["skin", "hat", "costume", "pad"] as const) {
    const item = typeof worn[slot] === "string" ? findItem(worn[slot]) : undefined;
    if (item?.kind === slot && ownsItem(owned, item.id)) look[slot] = item.id;
  }
  const settings = { ...NEW_SAVE.settings };
  const oldSettings = record(saved.settings);
  settings.language = oldSettings.language === "es" ? "es" : "en";
  for (const key of ["lowPower", "autocorrect", "sound", "music"] as const)
    if (typeof oldSettings[key] === "boolean") settings[key] = oldSettings[key];
  if (typeof oldSettings.musicVolume === "number" && Number.isFinite(oldSettings.musicVolume))
    settings.musicVolume = Math.min(1, Math.max(0, oldSettings.musicVolume));
  const oldStats = record(saved.stats);
  const stats = { ...NEW_SAVE.stats };
  for (const key of ["games", "rankedGames", "wins", "jinxes", "firstTryJinxes"] as const)
    stats[key] = count(oldStats[key]);
  stats.fastestJinx = typeof oldStats.fastestJinx === "number" && Number.isFinite(oldStats.fastestJinx)
    ? count(oldStats.fastestJinx) : null;
  const daily = record(saved.daily);
  const missions = record(saved.missions);
  return {
    ...NEW_SAVE,
    name: typeof saved.name === "string" ? saved.name.slice(0, 16) : "",
    friendCode: typeof saved.friendCode === "string" && /^FROG-[A-Z2-9]{5}$/.test(saved.friendCode) ? saved.friendCode : "",
    xp: count(saved.xp), flies: count(saved.flies, NEW_SAVE.flies), rankPoints: count(saved.rankPoints),
    owned, look, settings, stats,
    frame: FRAMES.some((item) => item.id === saved.frame) ? saved.frame as string : DEFAULT_FRAME,
    friends: friends(saved.friends), blocked: friends(saved.blocked),
    achievements: ids(saved.achievements), claimed: ids(saved.claimed),
    history: Array.isArray(saved.history) ? saved.history.filter((entry) =>
      entry && typeof entry.id === "string" && Number.isFinite(entry.at) &&
      Number.isFinite(entry.flies) && Number.isFinite(entry.jinxes) &&
      ["casual", "ranked"].includes(entry.kind) && ["duo", "tournament"].includes(entry.mode)
    ).slice(0, HISTORY_KEPT) : [],
    missions: {
      day: typeof missions.day === "string" ? missions.day : "",
      have: Object.fromEntries(Object.entries(record(missions.have)).map(([id, have]) => [id, count(have)])),
      claimed: ids(missions.claimed),
    },
    daily: { last: typeof daily.last === "string" ? daily.last : "", streak: count(daily.streak) },
  };
}

function read(): Save {
  if (current) return current;

  let saved: Partial<Save> = {};
  try {
    saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
  } catch {
    // The saved text was damaged or storage is blocked. Start fresh.
  }

  // Fill any gaps with the starting values, so an old save still works after
  // new fields are added to the game.
  const save = normalizeSave(saved);

  // A first-time player gets a friend code, saved quietly right away.
  if (!save.friendCode) {
    save.friendCode = makeFriendCode();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
    } catch {
      // Storage is blocked. A new code will be made next visit.
    }
  }

  current = save;
  setSoundEnabled(save.settings.sound);
  setMusicEnabled(save.settings.music);
  setMusicVolume(save.settings.musicVolume);
  return current;
}

function store(next: Save) {
  // Any change might complete an achievement. Pay those out right away.
  const reached = newlyReached(next);
  if (reached.length) {
    next = {
      ...next,
      achievements: [...next.achievements, ...reached.map((entry) => entry.id)],
      flies: next.flies + reached.reduce((sum, entry) => sum + entry.reward, 0),
    };
    for (const entry of reached) {
      toast({
        title: { en: "Achievement unlocked!", es: "¡Logro desbloqueado!" },
        body: entry.name,
        flies: entry.reward,
        icon: "trophy",
      });
    }
  }

  current = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage is full or blocked. The game still works until the page closes.
  }
  applySettings(next.settings);
  listeners.forEach((listener) => listener());
}

/* Settings that change how the whole site looks are written onto the <html>
   tag, where the CSS in globals.css can see them.                           */
function applySettings(settings: Settings) {
  const root = document.documentElement;
  root.lang = settings.language;
  root.dataset.lowPower = String(settings.lowPower);
  setSoundEnabled(settings.sound);
  setMusicEnabled(settings.music);
  setMusicVolume(settings.musicVolume);
}

/* Today's date as "2026-11-14", in the player's own time zone. */
export function today(offsetDays = 0) {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  return date.toLocaleDateString("en-CA");
}

/* "Court Jester outfit unlocked!" when a reward outfit is given. */
function outfitToast(prize: Reward) {
  const name = rewardName(prize);
  if (!name) return;
  toast({
    title: {
      en: `${name.en} outfit unlocked!`,
      es: `¡Traje ${name.es} desbloqueado!`,
    },
    body: {
      en: "A new hat and robe, in your shop",
      es: "Sombrero y túnica nuevos, en tu tienda",
    },
    icon: "gift",
  });
}

/* Flies in the daily gift: 25 on day one, 10 more each day in a row, up to day 7. */
export const dailyGiftFor = (streak: number) =>
  25 + 10 * (Math.min(streak, 7) - 1);

/* Can today's gift be collected? */
export function useDailyReady() {
  const save = usePlayer();
  return save.friendCode !== "" && save.daily.last !== today();
}

function subscribe(listener: () => void) {
  listeners.add(listener);

  // If the save changes in another tab, pick up the change here too.
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    current = null;
    applySettings(read().settings);
    listener();
  };
  window.addEventListener("storage", onStorage);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/*
 * The hook. Use it in any Client Component:
 *
 *   const player = usePlayer();
 *   player.flies   // how many Flies they have
 *
 * While the page is still being built on the server there is no browser
 * storage, so the hook hands back NEW_SAVE for that first moment.
 */
export function usePlayer(): Save {
  return useSyncExternalStore(subscribe, read, () => NEW_SAVE);
}

/* True once the real save has been read from the browser. Before that, the
   page is showing starting values, so numbers like Flies should wait.       */
export function useReady() {
  return usePlayer().friendCode !== "";
}

/* Gives back a function that looks up text in the player's language. Use it
   for words that cannot be a <T> component, like a placeholder:
     const t = useText();
     <input placeholder={t("profile.namePlaceholder")} />                    */
export function useText() {
  const language = usePlayer().settings.language;
  return (key: MessageKey, values?: Record<string, string | number>) =>
    fill(MESSAGES[key][language], values);
}

/* Handy shortcut for the current level. */
export function useLevel() {
  return levelFor(usePlayer().xp);
}

/* ---- Actions -----------------------------------------------------------------
   The only ways the save is allowed to change. Each one builds a new save
   from the old one and stores it.                                           */

/* Adds XP, and pays out Flies for every level passed along the way. */
function withXp(save: Save, amount: number): Save {
  const before = levelFor(save.xp).level;
  const after = levelFor(save.xp + amount).level;
  let reward = 0;
  for (let level = before + 1; level <= after; level++)
    reward += fliesForReaching(level);
  return { ...save, xp: save.xp + amount, flies: save.flies + reward };
}

export const player = {
  setName(name: string) {
    store({ ...read(), name: name.slice(0, 16) });
  },

  /* Buys an item. Returns false if it could not be bought. */
  buy(itemId: string) {
    const save = read();
    const item = findItem(itemId);
    if (
      !item ||
      ("reward" in item && item.reward) || // rewards are never sold
      save.owned.includes(itemId) ||
      save.flies < item.price
    )
      return false;
    store({
      ...save,
      flies: save.flies - item.price,
      owned: [...save.owned, itemId],
    });
    return true;
  },

  /* Puts on an item you own. */
  equip(itemId: string) {
    const save = read();
    const item = findItem(itemId);
    if (!item || !ownsItem(save.owned, itemId)) return;
    store({ ...save, look: { ...save.look, [item.kind]: itemId } });
  },

  setFrame(frameId: string) {
    const save = read();
    const frame = FRAMES.find((entry) => entry.id === frameId);
    if (frame && levelFor(save.xp).level >= frame.level)
      store({ ...save, frame: frameId });
  },

  /* Blocking someone hides their chat and reactions, and unfriends them. */
  block(code: string, name: string) {
    const save = read();
    if (!code || save.blocked.some((entry) => entry.code === code)) return;
    store({
      ...save,
      friends: save.friends.filter((friend) => friend.code !== code),
      blocked: [...save.blocked, { code, name: name.slice(0, 16) }],
    });
  },

  unblock(code: string) {
    const save = read();
    store({
      ...save,
      blocked: save.blocked.filter((entry) => entry.code !== code),
    });
  },

  /* Adds a friend. Returns "added", "exists", or "self". */
  addFriend(
    code: string,
    name: string,
    profile?: { look: Look; card: PublicCard | null },
  ) {
    const save = read();
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === save.friendCode) return "self" as const;
    if (save.friends.some((friend) => friend.code === cleanCode))
      return "exists" as const;
    const friend: Friend = { code: cleanCode, name: name.trim().slice(0, 16) };
    if (profile?.card) {
      friend.look = profile.look;
      friend.card = profile.card;
    }
    store({
      ...save,
      friends: [...save.friends, friend],
      // Adding someone as a friend also unblocks them.
      blocked: save.blocked.filter((entry) => entry.code !== cleanCode),
    });
    return "added" as const;
  },

  /* Testing tool (take out before launch): a made-up friend with a full
     profile, to see how a friend's profile looks. */
  addTestFriend() {
    const save = read();
    const code = "FROG-TEST1";
    if (save.friends.some((friend) => friend.code === code)) return;
    const friend: Friend = {
      code,
      name: "Sir Croaksalot",
      look: {
        skin: "skin-plum",
        hat: "hat-royal",
        costume: "costume-royal",
        pad: "pad-gold",
      },
      card: {
        level: 14,
        rankPoints: 320,
        frame: "frame-crown",
        friendCode: code,
        stats: {
          games: 86,
          wins: 19,
          rankedGames: 40,
          jinxes: 212,
          firstTryJinxes: 37,
          fastestJinx: 2400,
        },
        achievements: ["first-jinx", "mind-meld", "speedy", "jinx-25"],
      },
    };
    store({ ...save, friends: [...save.friends, friend] });
  },

  removeFriend(code: string) {
    const save = read();
    store({
      ...save,
      friends: save.friends.filter((friend) => friend.code !== code),
    });
  },

  /* Collects the rewards from a finished game. Each game can only be
     collected once, even if the results screen is opened again.           */
  /* Leaving a ranked match early: lose some rank points, and make sure this
     game can never pay out rewards afterwards. */
  leftMatch(gameId: string, rankPointsLost: number) {
    const save = read();
    store({
      ...save,
      rankPoints: Math.max(0, save.rankPoints - rankPointsLost),
      claimed: [...save.claimed.filter((id) => id !== gameId), gameId].slice(
        -40,
      ),
    });
  },

  claimRewards(
    gameId: string,
    rewards: { flies: number; xp: number; rankPoints: number },
    summary: GameSummary,
  ) {
    const save = read();
    if (save.claimed.includes(gameId)) return false;
    // Your rank changes ranked rewards (see rankRewards), and new players
    // get more (see beginnerBonus).
    if (summary.kind === "ranked")
      rewards = rankPlaceRewards(summary.placement, save.rankPoints);
    const bonus = beginnerBonus(levelFor(save.xp).level);
    rewards = boostRewards(rewards, bonus);
    const next = withXp(save, Math.max(0, rewards.xp));
    // You can never go below 0 rank points, so a loss may be smaller.
    const rankPoints = Math.max(0, next.rankPoints + rewards.rankPoints);
    const stats = save.stats;
    const fastest =
      summary.fastestJinx === null
        ? stats.fastestJinx
        : Math.min(summary.fastestJinx, stats.fastestJinx ?? Infinity);
    // Today's missions move forward. Flies from a finished mission of an
    // earlier day that nobody collected are handed over now.
    const day = today();
    const late = save.missions.day === day ? [] : unclaimed(save.missions);
    const lateFlies = late.reduce((sum, mission) => sum + mission.reward, 0);
    const missionsBefore = progressOn(save, day);
    const missions = countGame(missionsBefore, summary);
    const justDone = unclaimed(missions).filter(
      (mission) => !unclaimed(missionsBefore).includes(mission),
    );
    const entry: HistoryEntry = {
      id: gameId,
      kind: summary.kind,
      mode: summary.mode,
      placement: summary.placement,
      jinxes: summary.jinxes,
      flies: rewards.flies,
      xp: rewards.xp,
      rankChange:
        summary.kind === "ranked" ? rankPoints - save.rankPoints : undefined,
      bonus,
      rankBefore: summary.kind === "ranked" ? save.rankPoints : undefined,
      at: Date.now(),
    };
    store({
      ...next,
      flies: next.flies + Math.max(0, rewards.flies) + lateFlies,
      missions,
      rankPoints,
      claimed: [...save.claimed, gameId].slice(-40),
      stats: {
        games: stats.games + 1,
        rankedGames: stats.rankedGames + (summary.kind === "ranked" ? 1 : 0),
        wins: stats.wins + (summary.placement === 1 ? 1 : 0),
        jinxes: stats.jinxes + summary.jinxes,
        firstTryJinxes: stats.firstTryJinxes + summary.firstTryJinxes,
        fastestJinx: fastest,
      },
      history: [entry, ...save.history].slice(0, HISTORY_KEPT),
    });

    if (lateFlies)
      toast({
        title: { en: "Yesterday's missions", es: "Misiones de ayer" },
        flies: lateFlies,
        icon: "mission",
      });
    for (const mission of justDone)
      toast({
        title: { en: "Mission complete!", es: "¡Misión cumplida!" },
        body: mission.text,
        icon: "mission",
      });

    // Celebrate a new level or rank.
    const levelBefore = levelFor(save.xp).level;
    const levelAfter = levelFor(next.xp).level;
    if (levelAfter > levelBefore) {
      let flies = 0;
      for (let level = levelBefore + 1; level <= levelAfter; level++)
        flies += fliesForReaching(level);
      toast({
        title: { en: `Mastery ${levelAfter}!`, es: `¡Maestría ${levelAfter}!` },
        body: {
          en: "New frames may be unlocked.",
          es: "Puede que haya marcos nuevos.",
        },
        flies,
        icon: "star",
      });
    }
    const rankBefore = rankFor(save.rankPoints).rank;
    const rankAfter = rankFor(
      Math.max(0, save.rankPoints + rewards.rankPoints),
    ).rank;
    if (rankAfter.points > rankBefore.points) {
      toast({
        title: { en: "Rank up!", es: "¡Subiste de rango!" },
        body: rankAfter.name,
        icon: "trophy",
      });
    }
    return true;
  },

  /* Collects today's daily gift. Returns the Flies given, or 0 if it was
     already collected today.                                               */
  claimDaily() {
    const save = read();
    if (save.daily.last === today()) return 0;
    const streak = save.daily.last === today(-1) ? save.daily.streak + 1 : 1;
    const flies = dailyGiftFor(streak);
    // 5 and 10 days in a row also give an outfit (hat and robe).
    const prizes: Reward[] = [];
    if (streak >= 5) prizes.push("streak5");
    if (streak >= 10) prizes.push("streak10");
    const fresh = prizes.filter(
      (prize) => !rewardItems(prize).every((id) => save.owned.includes(id)),
    );
    store({
      ...save,
      flies: save.flies + flies,
      daily: { last: today(), streak },
      owned: [
        ...new Set([...save.owned, ...fresh.flatMap((prize) => rewardItems(prize))]),
      ],
    });
    toast({
      title: { en: "Daily gift!", es: "¡Regalo diario!" },
      body: { en: `Day ${streak} in a row`, es: `Día ${streak} seguido` },
      flies,
      icon: "gift",
    });
    fresh.forEach(outfitToast);
    return flies;
  },

  /* Gives the sign-up outfit (once). Called when you sign in with email. */
  claimSignup() {
    const save = read();
    const ids = rewardItems("signup");
    if (ids.every((id) => save.owned.includes(id))) return;
    store({ ...save, owned: [...new Set([...save.owned, ...ids])] });
    outfitToast("signup");
  },

  /* Collects the Flies of one of today's missions, once it is complete. */
  claimMission(missionId: string) {
    const save = read();
    const day = today();
    const progress = progressOn(save, day);
    const mission = unclaimed(progress).find((entry) => entry.id === missionId);
    if (!mission) return;
    store({
      ...save,
      flies: save.flies + mission.reward,
      missions: { ...progress, claimed: [...progress.claimed, missionId] },
    });
    playSound("coin");
  },

  updateSettings(change: Partial<Settings>) {
    const save = read();
    store({ ...save, settings: { ...save.settings, ...change } });
  },

  /* ---- Testing tools ------------------------------------------------------
     Shortcuts for trying the shop, levels and ranks without playing. They
     are used by the "Testing tools" box on the Settings page. Remove them
     before launching for real.                                             */
  winTestBattle() {
    const save = withXp(read(), 60);
    store({
      ...save,
      flies: save.flies + 40,
      rankPoints: save.rankPoints + 25,
    });
  },

  gainLevel() {
    const save = read();
    const { level, xpIntoLevel } = levelFor(save.xp);
    store(withXp(save, xpToFinishLevel(level) - xpIntoLevel));
  },

  /* Straight to the first point of the next rank. */
  gainRank() {
    const save = read();
    const { next } = rankFor(save.rankPoints);
    if (next) store({ ...save, rankPoints: next.points });
  },

  /* Testing tool: adds rank points. Returns your points before and after. */
  addRankPoints(amount: number) {
    const save = read();
    const after = save.rankPoints + amount;
    store({ ...save, rankPoints: after });
    return { before: save.rankPoints, after };
  },

  addFlies(amount: number) {
    const save = read();
    store({ ...save, flies: save.flies + amount });
  },

  /* Wipes the save, but keeps your friend code and settings. */
  reset() {
    const save = read();
    store({
      ...NEW_SAVE,
      name: save.name,
      friendCode: save.friendCode,
      settings: save.settings,
    });
  },
};
