import type { Text } from "./catalog";
import { levelFor, rankFor } from "./catalog";
import type { Save } from "./player";

/*
 * achievements.ts
 * ---------------
 * Goals players can complete for bonus Flies. Each achievement says how to
 * measure progress from the save: `have` is how far along you are and `need`
 * is the target. When `have` reaches `need`, it unlocks by itself and pays out.
 *
 * To add one, copy an entry and change it. The Profile page lists them all.
 */

export type Achievement = {
  id: string;
  name: Text;
  description: Text;
  reward: number; // Flies
  need: number;
  have: (save: Save) => number;
};

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "first-jinx",
    name: { en: "First Jinx", es: "Primer Jinx" },
    description: {
      en: "Match a word with a teammate.",
      es: "Coincide una palabra con un compañero.",
    },
    reward: 50,
    need: 1,
    have: (save) => save.stats.jinxes,
  },
  {
    id: "mind-meld",
    name: { en: "Mind Meld", es: "Mentes Gemelas" },
    description: {
      en: "Jinx on the very first word of a chain.",
      es: "Haz Jinx con la primera palabra de una cadena.",
    },
    reward: 100,
    need: 1,
    have: (save) => save.stats.firstTryJinxes,
  },
  {
    id: "speedy",
    name: { en: "Quick Tongue", es: "Lengua Rápida" },
    description: {
      en: "Jinx in under 10 seconds.",
      es: "Haz Jinx en menos de 10 segundos.",
    },
    reward: 100,
    need: 1,
    have: (save) =>
      save.stats.fastestJinx !== null && save.stats.fastestJinx < 10000 ? 1 : 0,
  },
  {
    id: "jinx-25",
    name: { en: "Telepath", es: "Telépata" },
    description: { en: "Jinx 25 times.", es: "Haz Jinx 25 veces." },
    reward: 150,
    need: 25,
    have: (save) => save.stats.jinxes,
  },
  {
    id: "jinx-100",
    name: { en: "Hive Mind", es: "Mente Colmena" },
    description: { en: "Jinx 100 times.", es: "Haz Jinx 100 veces." },
    reward: 400,
    need: 100,
    have: (save) => save.stats.jinxes,
  },
  {
    id: "champion",
    name: { en: "Champion", es: "Campeón" },
    description: { en: "Win a tournament.", es: "Gana un torneo." },
    reward: 150,
    need: 1,
    have: (save) => save.stats.wins,
  },
  {
    id: "champion-5",
    name: { en: "Dynasty", es: "Dinastía" },
    description: { en: "Win 5 tournaments.", es: "Gana 5 torneos." },
    reward: 400,
    need: 5,
    have: (save) => save.stats.wins,
  },
  {
    id: "regular",
    name: { en: "Pond Regular", es: "Habitual del Estanque" },
    description: { en: "Play 25 games.", es: "Juega 25 partidas." },
    reward: 200,
    need: 25,
    have: (save) => save.stats.games,
  },
  {
    id: "ranked-10",
    name: { en: "Contender", es: "Aspirante" },
    description: {
      en: "Play 10 ranked games.",
      es: "Juega 10 partidas de rango.",
    },
    reward: 150,
    need: 10,
    have: (save) => save.stats.rankedGames,
  },
  {
    id: "spellcaster",
    name: { en: "Spellcaster", es: "Hechicero" },
    description: {
      en: "Reach Frog in Ranked.",
      es: "Llega a Rana en Rango.",
    },
    reward: 250,
    need: 1,
    have: (save) => (rankFor(save.rankPoints).rank.points >= 500 ? 1 : 0),
  },
  {
    id: "level-10",
    name: { en: "Seasoned", es: "Veterano" },
    description: { en: "Reach Mastery 10.", es: "Llega a Maestría 10." },
    reward: 150,
    need: 10,
    have: (save) => levelFor(save.xp).level,
  },
  {
    id: "dress-up",
    name: { en: "Dress Up", es: "Bien Vestido" },
    description: {
      en: "Wear a new color, hat and costume at once.",
      es: "Lleva un color, sombrero y disfraz nuevos a la vez.",
    },
    reward: 50,
    need: 3,
    have: (save) =>
      Number(save.look.skin !== "skin-pond") +
      Number(save.look.hat !== "hat-classic") +
      Number(save.look.costume !== "costume-classic"),
  },
  {
    id: "collector",
    name: { en: "Collector", es: "Coleccionista" },
    description: {
      en: "Own 12 shop items.",
      es: "Ten 12 artículos de la tienda.",
    },
    reward: 150,
    need: 12,
    have: (save) => save.owned.length,
  },
  {
    id: "social",
    name: { en: "Social Frog", es: "Rana Social" },
    description: { en: "Add 3 friends.", es: "Agrega 3 amigos." },
    reward: 75,
    need: 3,
    have: (save) => save.friends.length,
  },
  {
    id: "streak-7",
    name: { en: "Faithful", es: "Fiel" },
    description: {
      en: "Collect the daily gift 7 days in a row.",
      es: "Recoge el regalo diario 7 días seguidos.",
    },
    reward: 200,
    need: 7,
    have: (save) => save.daily.streak,
  },
];

/* The achievements a save has just reached but not yet collected. */
export function newlyReached(save: Save) {
  return ACHIEVEMENTS.filter(
    (achievement) =>
      !save.achievements.includes(achievement.id) &&
      achievement.have(save) >= achievement.need,
  );
}
