import type { Text } from "./catalog";
import type { GameSummary, Save } from "./player";

/*
 * missions.ts
 * -----------
 * Three daily missions that pay extra Flies: an easy one, a medium one and a
 * hard one. Everybody gets the same three, and new ones come at midnight (in
 * the player's own time zone).
 *
 * Missions move forward when a game ends: `counts` says how much that game
 * adds, and the mission is complete when the total reaches `need`. To add a
 * mission, copy one and change it.
 */

export type Mission = {
  id: string;
  text: Text;
  reward: number; // Flies
  need: number;
  counts: (game: GameSummary) => number;
};

/* What the save remembers about today's missions. */
export type MissionProgress = {
  day: string; // "2026-11-14"; on any other day everything starts again
  have: Record<string, number>; // mission id -> how far along
  claimed: string[]; // missions whose Flies were collected
};

const EASY: Mission[] = [
  {
    id: "play-2",
    text: { en: "Play 2 games", es: "Juega 2 partidas" },
    reward: 15,
    need: 2,
    counts: () => 1,
  },
  {
    id: "jinx-3",
    text: { en: "Make 3 Jinxes", es: "Haz 3 Jinx" },
    reward: 15,
    need: 3,
    counts: (game) => game.jinxes,
  },
  {
    id: "duo",
    text: { en: "Play a 1v1 Duo", es: "Juega un Dúo 1v1" },
    reward: 15,
    need: 1,
    counts: (game) => (game.mode === "duo" ? 1 : 0),
  },
  {
    id: "ranked",
    text: { en: "Play a ranked game", es: "Juega una partida de rango" },
    reward: 15,
    need: 1,
    counts: (game) => (game.kind === "ranked" ? 1 : 0),
  },
  {
    id: "tournament",
    text: { en: "Play a 2v2 tournament", es: "Juega un torneo 2v2" },
    reward: 15,
    need: 1,
    counts: (game) => (game.mode === "tournament" ? 1 : 0),
  },
];

const MEDIUM: Mission[] = [
  {
    id: "first-try",
    text: {
      en: "Get a Jinx on the first try",
      es: "Haz Jinx al primer intento",
    },
    reward: 25,
    need: 1,
    counts: (game) => game.firstTryJinxes,
  },
  {
    id: "quick",
    text: {
      en: "Jinx in the first 20 seconds of a round",
      es: "Haz Jinx en los primeros 20 segundos de una ronda",
    },
    reward: 25,
    need: 1,
    counts: (game) =>
      game.fastestJinx !== null && game.fastestJinx < 20000 ? 1 : 0,
  },
  {
    id: "three-in-one",
    text: {
      en: "Make 3 Jinxes in a single game",
      es: "Haz 3 Jinx en una sola partida",
    },
    reward: 25,
    need: 1,
    counts: (game) => (game.jinxes >= 3 ? 1 : 0),
  },
  {
    id: "play-4",
    text: { en: "Play 4 games", es: "Juega 4 partidas" },
    reward: 25,
    need: 4,
    counts: () => 1,
  },
];

const HARD: Mission[] = [
  {
    id: "win",
    text: { en: "Win a tournament", es: "Gana un torneo" },
    reward: 40,
    need: 1,
    counts: (game) =>
      game.mode === "tournament" && game.placement === 1 ? 1 : 0,
  },
  {
    id: "jinx-10",
    text: { en: "Make 10 Jinxes", es: "Haz 10 Jinx" },
    reward: 40,
    need: 10,
    counts: (game) => game.jinxes,
  },
  {
    id: "first-try-3",
    text: {
      en: "Get 3 Jinxes on the first try",
      es: "Haz 3 Jinx al primer intento",
    },
    reward: 40,
    need: 3,
    counts: (game) => game.firstTryJinxes,
  },
];

/* The three missions of a day ("2026-11-14"). The lists have 5, 4 and 3
   missions, so it takes 60 days before the same three come together again. */
export function missionsFor(day: string): Mission[] {
  const number = Math.floor(Date.parse(`${day}T00:00:00Z`) / 86_400_000) || 0;
  return [EASY, MEDIUM, HARD].map((list) => list[number % list.length]);
}

/* Progress in a save, or a clean start if it belongs to another day. */
export const progressOn = (save: Save, day: string): MissionProgress =>
  save.missions.day === day
    ? save.missions
    : { day, have: {}, claimed: [] };

/* Complete, but the Flies are still waiting to be collected. */
export function unclaimed(progress: MissionProgress) {
  return missionsFor(progress.day).filter(
    (mission) =>
      (progress.have[mission.id] ?? 0) >= mission.need &&
      !progress.claimed.includes(mission.id),
  );
}

/* Adds one finished game to the missions. */
export function countGame(
  progress: MissionProgress,
  game: GameSummary,
): MissionProgress {
  const have = { ...progress.have };
  for (const mission of missionsFor(progress.day))
    have[mission.id] = Math.min(
      mission.need,
      (have[mission.id] ?? 0) + mission.counts(game),
    );
  return { ...progress, have };
}
