/*
 * catalog.ts
 * ----------
 * The list of everything a player can own or unlock: frog colors, hats,
 * costumes, picture frames, and ranks.
 *
 * This file is only data. To add a new item, copy one entry in the right
 * list, give it a new `id`, and change the values. The shop and the profile
 * page read these lists, so the new item shows up by itself.
 */

/* Every name is written in both languages the game supports. */
export type Text = { en: string; es: string };

/* ---- Patterns -------------------------------------------------------------
   What kind of design a hat or costume has. The shop shows this name.      */
export type Pattern =
  | "stars"
  | "plain"
  | "stripes"
  | "hoops"
  | "dots"
  | "checks"
  | "zigzag"
  | "leaves"
  | "harlequin"
  | "flames";

export const PATTERN_NAMES: Record<Pattern, Text> = {
  stars: { en: "Stars", es: "Estrellas" },
  plain: { en: "Plain", es: "Liso" },
  stripes: { en: "Stripes", es: "Rayas" },
  hoops: { en: "Hoops", es: "Aros" },
  dots: { en: "Dots", es: "Lunares" },
  checks: { en: "Checks", es: "Cuadros" },
  zigzag: { en: "Zigzag", es: "Zigzag" },
  leaves: { en: "Leaves", es: "Hojas" },
  harlequin: { en: "Harlequin", es: "Arlequín" },
  flames: { en: "Flames", es: "Llamas" },
};

/* ---- Frog colors ------------------------------------------------------------
   A frog color changes the green skin of the drawing.
     hueShift    how far to turn the color wheel, in degrees (green is 0)
     saturation  1 = same strength of color, 0 = gray
     lightness   1 = same brightness, lower = darker
     swatch      a flat color used for the little color dot in menus        */
export type SkinItem = {
  id: string;
  kind: "skin";
  name: Text;
  price: number;
  hueShift: number;
  saturation: number;
  lightness: number;
  swatch: string;
};

export const SKINS: SkinItem[] = [
  {
    id: "skin-pond",
    kind: "skin",
    name: { en: "Pond Green", es: "Verde Charca" },
    price: 0,
    hueShift: 0,
    saturation: 1,
    lightness: 1,
    swatch: "#88d742",
  },
  {
    id: "skin-lagoon",
    kind: "skin",
    name: { en: "Lagoon", es: "Laguna" },
    price: 350,
    hueShift: 72,
    saturation: 1,
    lightness: 1,
    swatch: "#42d7b6",
  },
  {
    id: "skin-bluebell",
    kind: "skin",
    name: { en: "Bluebell", es: "Campanilla" },
    price: 450,
    hueShift: 122,
    saturation: 0.95,
    lightness: 1.06,
    swatch: "#4f8df0",
  },
  {
    id: "skin-bubblegum",
    kind: "skin",
    name: { en: "Bubblegum", es: "Chicle" },
    price: 550,
    hueShift: 232,
    saturation: 0.9,
    lightness: 1.1,
    swatch: "#f573b8",
  },
  {
    id: "skin-lava",
    kind: "skin",
    name: { en: "Lava", es: "Lava" },
    price: 600,
    hueShift: 265,
    saturation: 1,
    lightness: 0.96,
    swatch: "#e2493b",
  },
  {
    id: "skin-marigold",
    kind: "skin",
    name: { en: "Marigold", es: "Caléndula" },
    price: 550,
    hueShift: -64,
    saturation: 1,
    lightness: 1,
    swatch: "#f29a2e",
  },
  {
    id: "skin-sunny",
    kind: "skin",
    name: { en: "Sunny", es: "Soleado" },
    price: 650,
    hueShift: -42,
    saturation: 1,
    lightness: 1.06,
    swatch: "#f2d63a",
  },
  {
    id: "skin-plum",
    kind: "skin",
    name: { en: "Plum", es: "Ciruela" },
    price: 700,
    hueShift: 180,
    saturation: 0.85,
    lightness: 0.95,
    swatch: "#9a5fe0",
  },
  {
    id: "skin-ghost",
    kind: "skin",
    name: { en: "Ghost", es: "Fantasma" },
    price: 950,
    hueShift: 100,
    saturation: 0.14,
    lightness: 1.28,
    swatch: "#dfe6ee",
  },
  {
    id: "skin-midnight",
    kind: "skin",
    name: { en: "Midnight", es: "Medianoche" },
    price: 1100,
    hueShift: 140,
    saturation: 0.75,
    lightness: 0.5,
    swatch: "#27356e",
  },
];

/* ---- Hats and costumes ------------------------------------------------------
   Every design is a finished picture: public/frog/hat-<key>.webp and
   public/frog/robe-<key>.webp, drawn by scripts/prepare-clothes.mjs. To add
   a design, add its key there too and run that script.
   The item with `original: true` is the outfit everyone starts with.
   An item with `reward` is never sold: it is given for signing up, or for
   logging in 5 or 10 days in a row (the daily gift, see player.ts).        */
export type Reward = "signup" | "streak5" | "streak10";
export type ClothItem = {
  id: string;
  kind: "hat" | "costume";
  name: Text;
  price: number;
  pattern: Pattern;
  original?: boolean;
  reward?: Reward;
};

/* One list of looks, used to make both a hat and a costume of each. */
const CLOTH_DESIGNS: {
  key: string;
  name: Text;
  price: number;
  pattern: Pattern;
  original?: boolean;
  reward?: Reward;
}[] = [
  {
    key: "classic",
    name: { en: "Starry Night", es: "Noche Estrellada" },
    price: 0,
    pattern: "stars",
    original: true,
  },
  {
    key: "midnight",
    name: { en: "Midnight Stars", es: "Estrellas de Medianoche" },
    price: 400,
    pattern: "stars",
  },
  {
    key: "frost",
    name: { en: "Frost", es: "Escarcha" },
    price: 500,
    pattern: "stars",
  },
  {
    key: "bubblegum",
    name: { en: "Bubblegum Dots", es: "Lunares de Chicle" },
    price: 550,
    pattern: "dots",
  },
  {
    key: "candy",
    name: { en: "Candy Stripe", es: "Rayas de Caramelo" },
    price: 600,
    pattern: "stripes",
  },
  {
    key: "moss",
    name: { en: "Mossy Checks", es: "Cuadros de Musgo" },
    price: 600,
    pattern: "checks",
  },
  {
    key: "ember",
    name: { en: "Ember Zigzag", es: "Zigzag de Brasa" },
    price: 700,
    pattern: "zigzag",
  },
  {
    key: "royal",
    name: { en: "Royal Hoops", es: "Aros Reales" },
    price: 900,
    pattern: "hoops",
  },
  {
    key: "shadow",
    name: { en: "Shadow", es: "Sombra" },
    price: 1000,
    pattern: "plain",
  },
  {
    key: "elder",
    name: { en: "Elderwood", es: "Bosque Antiguo" },
    price: 0,
    pattern: "leaves",
    reward: "signup",
  },
  {
    key: "jester",
    name: { en: "Court Jester", es: "Bufón de la Corte" },
    price: 0,
    pattern: "harlequin",
    reward: "streak5",
  },
  {
    key: "dragon",
    name: { en: "Dragonfire", es: "Fuego de Dragón" },
    price: 0,
    pattern: "flames",
    reward: "streak10",
  },
];

/* The hat and robe given for each reward, and the outfit's name. */
export const rewardItems = (reward: Reward) =>
  CLOTH_DESIGNS.filter((design) => design.reward === reward).flatMap(
    (design) => [`hat-${design.key}`, `costume-${design.key}`],
  );
export const rewardName = (reward: Reward) =>
  CLOTH_DESIGNS.find((design) => design.reward === reward)?.name;

export const HATS: ClothItem[] = CLOTH_DESIGNS.map((design) => ({
  id: `hat-${design.key}`,
  kind: "hat",
  name: { en: `${design.name.en} Hat`, es: `Sombrero ${design.name.es}` },
  price: design.price,
  pattern: design.pattern,
  original: design.original,
  reward: design.reward,
}));

export const COSTUMES: ClothItem[] = CLOTH_DESIGNS.map((design) => ({
  id: `costume-${design.key}`,
  kind: "costume",
  name: { en: `${design.name.en} Robe`, es: `Túnica ${design.name.es}` },
  // Costumes cost a little more than hats.
  price: design.price === 0 ? 0 : design.price + 150,
  pattern: design.pattern,
  original: design.original,
  reward: design.reward,
}));

/* ---- Lily pads ----------------------------------------------------------------
   What your frog stands on during games. The artwork for each one is in
   app/components/FrogPad.tsx (find the case with the same id).
   `tier` is just a label for the shop: how fancy it is.                     */
export type PadItem = {
  id: string;
  kind: "pad";
  name: Text;
  price: number;
  tier: "common" | "rare" | "epic" | "legendary";
  swatch: string; // a color for the little dot in menus
};

export const PADS: PadItem[] = [
  {
    id: "pad-meadow",
    kind: "pad",
    name: { en: "Meadow Leaf", es: "Hoja de Pradera" },
    price: 0,
    tier: "common",
    swatch: "#4caf50",
  },
  {
    id: "pad-classic",
    kind: "pad",
    name: { en: "Wizard Pad", es: "Nenúfar Mágico" },
    price: 350,
    tier: "common",
    swatch: "#6a1fc2",
  },
  {
    id: "pad-lotus",
    kind: "pad",
    name: { en: "Lotus Bloom", es: "Flor de Loto" },
    price: 600,
    tier: "common",
    swatch: "#ff8fc8",
  },
  {
    id: "pad-mushroom",
    kind: "pad",
    name: { en: "Toadstool", es: "Hongo Rojo" },
    price: 700,
    tier: "rare",
    swatch: "#e53935",
  },
  {
    id: "pad-watermelon",
    kind: "pad",
    name: { en: "Watermelon", es: "Sandía" },
    price: 800,
    tier: "rare",
    swatch: "#ff5252",
  },
  {
    id: "pad-donut",
    kind: "pad",
    name: { en: "Sprinkle Donut", es: "Dona con Chispas" },
    price: 850,
    tier: "rare",
    swatch: "#ff8fcb",
  },
  {
    id: "pad-pizza",
    kind: "pad",
    name: { en: "Pizza Party", es: "Fiesta de Pizza" },
    price: 900,
    tier: "rare",
    swatch: "#ffb300",
  },
  {
    id: "pad-slime",
    kind: "pad",
    name: { en: "Slime Puddle", es: "Charco de Baba" },
    price: 950,
    tier: "rare",
    swatch: "#8be04e",
  },
  {
    id: "pad-frost",
    kind: "pad",
    name: { en: "Frozen Pond", es: "Estanque Helado" },
    price: 1100,
    tier: "epic",
    swatch: "#86cdf0",
  },
  {
    id: "pad-cloud",
    kind: "pad",
    name: { en: "Cloud Nine", es: "Nube Nueve" },
    price: 1200,
    tier: "epic",
    swatch: "#ffffff",
  },
  {
    id: "pad-crystal",
    kind: "pad",
    name: { en: "Amethyst Geode", es: "Geoda de Amatista" },
    price: 1350,
    tier: "epic",
    swatch: "#ab47bc",
  },
  {
    id: "pad-record",
    kind: "pad",
    name: { en: "Vinyl Spin", es: "Disco de Vinilo" },
    price: 1500,
    tier: "epic",
    swatch: "#202020",
  },
  {
    id: "pad-gold",
    kind: "pad",
    name: { en: "Golden Throne", es: "Trono de Oro" },
    price: 1650,
    tier: "legendary",
    swatch: "#ffd54f",
  },
  {
    id: "pad-lava",
    kind: "pad",
    name: { en: "Lava Rock", es: "Roca de Lava" },
    price: 1800,
    tier: "legendary",
    swatch: "#ff6f00",
  },
  {
    id: "pad-rainbow",
    kind: "pad",
    name: { en: "Rainbow Swirl", es: "Remolino Arcoíris" },
    price: 1950,
    tier: "legendary",
    swatch: "#ffe14d",
  },
  {
    id: "pad-galaxy",
    kind: "pad",
    name: { en: "Galaxy", es: "Galaxia" },
    price: 2100,
    tier: "legendary",
    swatch: "#4a1f8c",
  },
  {
    id: "pad-neon",
    kind: "pad",
    name: { en: "Neon Ring", es: "Anillo de Neón" },
    price: 2250,
    tier: "legendary",
    swatch: "#ff2fd6",
  },
  {
    id: "pad-ufo",
    kind: "pad",
    name: { en: "Flying Saucer", es: "Platillo Volador" },
    price: 2700,
    tier: "legendary",
    swatch: "#b9c2d4",
  },
];

export type ShopItem = SkinItem | ClothItem | PadItem;

/* Every item you can buy, in one list, plus a quick way to find one by id. */
export const ALL_ITEMS: ShopItem[] = [...SKINS, ...HATS, ...COSTUMES, ...PADS];
const ITEMS_BY_ID = new Map(ALL_ITEMS.map((item) => [item.id, item]));
export const findItem = (id: string) => ITEMS_BY_ID.get(id);

/* What a frog is wearing: one id from each list. (`pad` can be missing in
   saves from before lily pads existed; that means the default one.) */
export type Look = { skin: string; hat: string; costume: string; pad?: string };

export const DEFAULT_LOOK = {
  skin: "skin-pond",
  hat: "hat-classic",
  costume: "costume-classic",
  pad: "pad-meadow",
} satisfies Look;

/* Free items always belong to everyone, even in older saves. */
export const ownsItem = (owned: string[], id: string) =>
  owned.includes(id) || isFree(findItem(id));
/* Free items are yours from the start, except reward outfits: those are
   earned (see "reward" above). */
const isFree = (item: ReturnType<typeof findItem>) =>
  !!item && item.price === 0 && !("reward" in item && item.reward);

/* ---- Frames -----------------------------------------------------------------
   Your profile picture is always your own frog. Frames go around it, and
   are unlocked by reaching a level. The artwork for each frame is in
   app/components/frame-designs.tsx (find the case with the same id).
   `color` is the background behind the frog inside the frame.              */
export type Frame = { id: string; name: Text; level: number; color: string };

export const FRAMES: Frame[] = [
  // Still frames come first, then frames with a little sparkle. The
  // moving, animated frames are the hardest to get.
  {
    id: "frame-simple",
    name: { en: "Simple", es: "Sencillo" },
    level: 1,
    color: "#5b1f9a",
  },
  {
    id: "frame-candy",
    name: { en: "Candy Ring", es: "Anillo de Caramelo" },
    level: 2,
    color: "#3a1580",
  },
  {
    id: "frame-lily",
    name: { en: "Lily Wreath", es: "Corona de Nenúfar" },
    level: 3,
    color: "#1f6f8a",
  },
  {
    id: "frame-mushroom",
    name: { en: "Toadstool Ring", es: "Anillo de Hongos" },
    level: 4,
    color: "#2f5f2a",
  },
  {
    id: "frame-crown",
    name: { en: "Royal Crown", es: "Corona Real" },
    level: 6,
    color: "#6a1fc2",
  },
  {
    id: "frame-stars",
    name: { en: "Starry", es: "Estrellado" },
    level: 7,
    color: "#3a1580",
  },
  {
    id: "frame-moon",
    name: { en: "Moonlight", es: "Luz de Luna" },
    level: 8,
    color: "#1c2160",
  },
  {
    id: "frame-ice",
    name: { en: "Ice Crystals", es: "Cristales de Hielo" },
    level: 9,
    color: "#1b5c86",
  },
  {
    id: "frame-bubbles",
    name: { en: "Bubbles", es: "Burbujas" },
    level: 10,
    color: "#1d5f99",
  },
  {
    id: "frame-flames",
    name: { en: "Flames", es: "Llamas" },
    level: 12,
    color: "#5e1414",
  },
  {
    id: "frame-runes",
    name: { en: "Wizard Runes", es: "Runas de Mago" },
    level: 14,
    color: "#24104a",
  },
  {
    id: "frame-neon",
    name: { en: "Neon", es: "Neón" },
    level: 16,
    color: "#160538",
  },
  {
    id: "frame-rainbow",
    name: { en: "Rainbow", es: "Arcoíris" },
    level: 18,
    color: "#3a1580",
  },
  {
    id: "frame-galaxy",
    name: { en: "Orbit", es: "Órbita" },
    level: 20,
    color: "#0b0626",
  },
  {
    id: "frame-storm",
    name: { en: "Storm", es: "Tormenta" },
    level: 22,
    color: "#1a1f3d",
  },
  {
    id: "frame-grand",
    name: { en: "Grand Jinx", es: "Gran Jinx" },
    level: 25,
    color: "#5b1f9a",
  },
];
export const DEFAULT_FRAME = FRAMES[0].id;
export const findFrame = (id: string | undefined) =>
  FRAMES.find((frame) => frame.id === id) ?? FRAMES[0];

/* ---- Ranks ------------------------------------------------------------------
   Your rank in Ranked mode, Rank 1 to Rank 6. You move up by earning rank
   points. Each rank's badge is a stage of a frog's life (egg, tadpole...,
   crowned frog): see app/components/RankBadge.tsx. The ids are old names
   kept so saved games and bot difficulty keep working.                      */
export type Rank = { id: string; name: Text; points: number; color: string };

export const RANKS: Rank[] = [
  {
    id: "tadpole",
    name: { en: "Egg", es: "Huevo" },
    points: 0,
    color: "#a9bccd",
  },
  {
    id: "froglet",
    name: { en: "Tadpole", es: "Renacuajo" },
    points: 60,
    color: "#4fc46a",
  },
  {
    id: "hopper",
    name: { en: "Froglet", es: "Ranita" },
    points: 150,
    color: "#3cc8b4",
  },
  {
    id: "caster",
    name: { en: "Frog", es: "Rana" },
    points: 280,
    color: "#c084fc",
  },
  {
    id: "archmage",
    name: { en: "Prince Frog", es: "Rana Príncipe" },
    points: 450,
    color: "#f573b8",
  },
  {
    id: "grand",
    name: { en: "King Frog", es: "Rana Rey" },
    points: 630,
    color: "#ffe14d",
  },
];

/*
 * Rank points lost for leaving a ranked match before it is over. Gentle for
 * new frogs (a Tadpole leaving a bot game loses nothing), stricter higher
 * up, and more for walking out on real people.
 */
const LEAVE_POINTS_VS_BOTS = [0, 3, 6, 10, 14, 18];
const LEAVE_POINTS_VS_PEOPLE = [5, 8, 12, 18, 24, 30];
export function leavePenalty(points: number, vsPeople: boolean) {
  const index = RANKS.indexOf(rankFor(points).rank);
  const table = vsPeople ? LEAVE_POINTS_VS_PEOPLE : LEAVE_POINTS_VS_BOTS;
  return Math.min(points, table[index] ?? 0); // never below 0 points
}

/* Finds the rank for a number of points, and the next rank up (if any). */
export function rankFor(points: number) {
  let index = 0;
  for (let i = 0; i < RANKS.length; i++) {
    if (points >= RANKS[i].points) index = i;
  }
  return { rank: RANKS[index], next: RANKS[index + 1] as Rank | undefined };
}

/* ---- Ranked rewards by rank --------------------------------------------------
   What a ranked game pays, by your rank and where your team finished.
   Of the 8 teams, 1 finishes 1st, 1 finishes 2nd, 2 finish 3rd (they lost
   a semifinal) and 4 finish "other" (they lost their first match).

   Rank points: the higher your rank, the less you win and the more you
   lose. 3rd place stops paying at Rank 5, and costs points at Rank 6.
   Rank 1 never loses points.

     rank     1st   2nd   3rd   other    points to reach the next rank
     1        +30   +20   +10     0       60
     2        +26   +16    +6    -4       90
     3        +22   +13    +3    -7      130
     4        +19   +10    +2   -10      170
     5        +16    +7     0   -12      180
     6        +14    +4    -3   -15       (top rank)

   How fast that is: winning 1st every game, each rank up takes 2, 4, 6,
   9 and 12 games. A player who wins half their matches against equal
   frogs climbs steadily to Rank 3 and then settles around Rank 3 to 4;
   better players keep climbing (the bots get harder each rank too).

   Flies: kept low on purpose (an average Rank 1 game pays about 8), so
   outfits take a while to earn and buying flies is worth it. XP grows with your rank (up to double at
   Rank 6). Jinxes don't add anything in ranked; only your place counts.
   New frogs also get the beginner bonus on top (see player.ts).        */
type RankPay = { points: number[]; flies: number[] }; // [1st, 2nd, 3rd, other]
const RANK_PAY: RankPay[] = [
  { points: [30, 20, 10, 0], flies: [25, 15, 8, 3] },
  { points: [26, 16, 6, -4], flies: [28, 17, 9, 3] },
  { points: [22, 13, 3, -7], flies: [32, 20, 10, 4] },
  { points: [19, 10, 2, -10], flies: [36, 22, 11, 4] },
  { points: [16, 7, 0, -12], flies: [40, 25, 12, 5] },
  { points: [14, 4, -3, -15], flies: [45, 28, 14, 5] },
];
const RANK_XP = [50, 35, 20, 10]; // at Rank 1: [1st, 2nd, 3rd, other]
const RANK_XP_BONUS = [0, 0.15, 0.3, 0.5, 0.75, 1]; // 0.15 = 15% more XP

/* Which column of the tables a place uses: 1st, 2nd, 3rd or other. */
const placeColumn = (place: number | null) =>
  place === 1 ? 0 : place === 2 ? 1 : place === 3 ? 2 : 3;

/* What a ranked game pays someone with this many rank points who finished
   in this place (null = didn't place). Used by the results screen, when
   the rewards are saved, and in the "!" box on the Ranked page. */
export function rankPlaceRewards(place: number | null, points: number) {
  const rank = Math.max(0, RANKS.indexOf(rankFor(points).rank));
  const column = placeColumn(place);
  return {
    rankPoints: RANK_PAY[rank].points[column],
    flies: RANK_PAY[rank].flies[column],
    xp: Math.round(RANK_XP[column] * (1 + RANK_XP_BONUS[rank])),
  };
}

/* ---- Levels -----------------------------------------------------------------
   Level 1 needs 100 XP to reach level 2, and each level after needs 50 more
   than the one before.                                                      */
export const xpToFinishLevel = (level: number) => 100 + (level - 1) * 50;

export function levelFor(totalXp: number) {
  let level = 1;
  let left = totalXp;
  while (left >= xpToFinishLevel(level)) {
    left -= xpToFinishLevel(level);
    level++;
  }
  return { level, xpIntoLevel: left, xpNeeded: xpToFinishLevel(level) };
}

/* Flies handed out when you reach a level. */
export const fliesForReaching = (level: number) => 40 + level * 10;
