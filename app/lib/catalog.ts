/*
 * catalog.ts
 * ----------
 * The list of everything a player can own or unlock: frog colors, hats,
 * costumes, banners, profile pictures, and ranks.
 *
 * This file is only data. To add a new item, copy one entry in the right
 * list, give it a new `id`, and change the values. The shop and the profile
 * page read these lists, so the new item shows up by itself.
 */

/* Every name is written in both languages the game supports. */
export type Text = { en: string; es: string };

/* ---- Patterns -------------------------------------------------------------
   The designs that can be painted on a hat or costume.
   "stars" uses the stars from the original drawing. The rest are drawn by
   code (see app/lib/frog-paint.ts).                                         */
export type Pattern =
  "stars" | "plain" | "stripes" | "hoops" | "dots" | "checks" | "zigzag";

export const PATTERN_NAMES: Record<Pattern, Text> = {
  stars: { en: "Stars", es: "Estrellas" },
  plain: { en: "Plain", es: "Liso" },
  stripes: { en: "Stripes", es: "Rayas" },
  hoops: { en: "Hoops", es: "Aros" },
  dots: { en: "Dots", es: "Lunares" },
  checks: { en: "Checks", es: "Cuadros" },
  zigzag: { en: "Zigzag", es: "Zigzag" },
};

/* ---- Frog colors ------------------------------------------------------------
   A frog color changes the green skin of the drawing.
     hueShift    how far to turn the color wheel, in degrees (green is 0)
     saturation  1 = same strength of color, 0 = gray
     lightness   1 = same brightness, lower = darker
     swatch      a flat color used for the little color dot in menus
     symbol      a shape shown in colorblind mode                            */
export type SkinItem = {
  id: string;
  kind: "skin";
  name: Text;
  price: number;
  hueShift: number;
  saturation: number;
  lightness: number;
  swatch: string;
  symbol: string;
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
    symbol: "●",
  },
  {
    id: "skin-lagoon",
    kind: "skin",
    name: { en: "Lagoon", es: "Laguna" },
    price: 120,
    hueShift: 72,
    saturation: 1,
    lightness: 1,
    swatch: "#42d7b6",
    symbol: "▲",
  },
  {
    id: "skin-bluebell",
    kind: "skin",
    name: { en: "Bluebell", es: "Campanilla" },
    price: 150,
    hueShift: 122,
    saturation: 0.95,
    lightness: 1.06,
    swatch: "#4f8df0",
    symbol: "■",
  },
  {
    id: "skin-bubblegum",
    kind: "skin",
    name: { en: "Bubblegum", es: "Chicle" },
    price: 180,
    hueShift: 232,
    saturation: 0.9,
    lightness: 1.1,
    swatch: "#f573b8",
    symbol: "♥",
  },
  {
    id: "skin-lava",
    kind: "skin",
    name: { en: "Lava", es: "Lava" },
    price: 200,
    hueShift: 265,
    saturation: 1,
    lightness: 0.96,
    swatch: "#e2493b",
    symbol: "◆",
  },
  {
    id: "skin-marigold",
    kind: "skin",
    name: { en: "Marigold", es: "Caléndula" },
    price: 180,
    hueShift: -64,
    saturation: 1,
    lightness: 1,
    swatch: "#f29a2e",
    symbol: "★",
  },
  {
    id: "skin-sunny",
    kind: "skin",
    name: { en: "Sunny", es: "Soleado" },
    price: 220,
    hueShift: -42,
    saturation: 1,
    lightness: 1.06,
    swatch: "#f2d63a",
    symbol: "✚",
  },
  {
    id: "skin-plum",
    kind: "skin",
    name: { en: "Plum", es: "Ciruela" },
    price: 240,
    hueShift: 180,
    saturation: 0.85,
    lightness: 0.95,
    swatch: "#9a5fe0",
    symbol: "⬟",
  },
  {
    id: "skin-ghost",
    kind: "skin",
    name: { en: "Ghost", es: "Fantasma" },
    price: 320,
    hueShift: 100,
    saturation: 0.14,
    lightness: 1.28,
    swatch: "#dfe6ee",
    symbol: "○",
  },
  {
    id: "skin-midnight",
    kind: "skin",
    name: { en: "Midnight", es: "Medianoche" },
    price: 360,
    hueShift: 140,
    saturation: 0.75,
    lightness: 0.5,
    swatch: "#27356e",
    symbol: "☾",
  },
];

/* ---- Hats and costumes ------------------------------------------------------
   Both are "cloth": a main color, a pattern, and a second color for the
   pattern. An item with `original: true` is the drawing left untouched.     */
export type ClothItem = {
  id: string;
  kind: "hat" | "costume";
  name: Text;
  price: number;
  base: string; // main color
  accent: string; // color of the pattern
  pattern: Pattern;
  original?: boolean;
};

/* One list of looks, used to make both a hat and a costume of each. */
const CLOTH_DESIGNS: {
  key: string;
  name: Text;
  price: number;
  base: string;
  accent: string;
  pattern: Pattern;
  original?: boolean;
}[] = [
  {
    key: "classic",
    name: { en: "Starry Night", es: "Noche Estrellada" },
    price: 0,
    base: "#a43fd0",
    accent: "#fde93a",
    pattern: "stars",
    original: true,
  },
  {
    key: "midnight",
    name: { en: "Midnight Stars", es: "Estrellas de Medianoche" },
    price: 140,
    base: "#27307d",
    accent: "#f4f4ff",
    pattern: "stars",
  },
  {
    key: "frost",
    name: { en: "Frost", es: "Escarcha" },
    price: 160,
    base: "#58c3ee",
    accent: "#ffffff",
    pattern: "stars",
  },
  {
    key: "bubblegum",
    name: { en: "Bubblegum Dots", es: "Lunares de Chicle" },
    price: 180,
    base: "#f66fb6",
    accent: "#ffffff",
    pattern: "dots",
  },
  {
    key: "candy",
    name: { en: "Candy Stripe", es: "Rayas de Caramelo" },
    price: 200,
    base: "#e03a3a",
    accent: "#fff1f1",
    pattern: "stripes",
  },
  {
    key: "moss",
    name: { en: "Mossy Checks", es: "Cuadros de Musgo" },
    price: 200,
    base: "#4aa655",
    accent: "#2a7a3c",
    pattern: "checks",
  },
  {
    key: "ember",
    name: { en: "Ember Zigzag", es: "Zigzag de Brasa" },
    price: 240,
    base: "#f0781c",
    accent: "#ffd43e",
    pattern: "zigzag",
  },
  {
    key: "royal",
    name: { en: "Royal Hoops", es: "Aros Reales" },
    price: 300,
    base: "#f0bf2c",
    accent: "#7a2fd0",
    pattern: "hoops",
  },
  {
    key: "shadow",
    name: { en: "Shadow", es: "Sombra" },
    price: 340,
    base: "#3a3a4c",
    accent: "#3a3a4c",
    pattern: "plain",
  },
];

export const HATS: ClothItem[] = CLOTH_DESIGNS.map((design) => ({
  id: `hat-${design.key}`,
  kind: "hat",
  name: { en: `${design.name.en} Hat`, es: `Sombrero ${design.name.es}` },
  price: design.price,
  base: design.base,
  accent: design.accent,
  pattern: design.pattern,
  original: design.original,
}));

export const COSTUMES: ClothItem[] = CLOTH_DESIGNS.map((design) => ({
  id: `costume-${design.key}`,
  kind: "costume",
  name: { en: `${design.name.en} Robe`, es: `Túnica ${design.name.es}` },
  // Costumes cost a little more than hats.
  price: design.price === 0 ? 0 : design.price + 40,
  base: design.base,
  accent: design.accent,
  pattern: design.pattern,
  original: design.original,
}));

/* ---- Lily pads ----------------------------------------------------------------
   What your frog stands on during games. The artwork for each one is in
   app/components/LilyPad.tsx (find the case with the same id).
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
    id: "pad-classic",
    kind: "pad",
    name: { en: "Wizard Pad", es: "Nenúfar Mágico" },
    price: 0,
    tier: "common",
    swatch: "#6a1fc2",
  },
  {
    id: "pad-meadow",
    kind: "pad",
    name: { en: "Meadow Leaf", es: "Hoja de Pradera" },
    price: 120,
    tier: "common",
    swatch: "#4caf50",
  },
  {
    id: "pad-lotus",
    kind: "pad",
    name: { en: "Lotus Bloom", es: "Flor de Loto" },
    price: 200,
    tier: "common",
    swatch: "#ff8fc8",
  },
  {
    id: "pad-mushroom",
    kind: "pad",
    name: { en: "Toadstool", es: "Hongo Rojo" },
    price: 240,
    tier: "rare",
    swatch: "#e53935",
  },
  {
    id: "pad-watermelon",
    kind: "pad",
    name: { en: "Watermelon", es: "Sandía" },
    price: 260,
    tier: "rare",
    swatch: "#ff5252",
  },
  {
    id: "pad-donut",
    kind: "pad",
    name: { en: "Sprinkle Donut", es: "Dona con Chispas" },
    price: 280,
    tier: "rare",
    swatch: "#ff8fcb",
  },
  {
    id: "pad-pizza",
    kind: "pad",
    name: { en: "Pizza Party", es: "Fiesta de Pizza" },
    price: 300,
    tier: "rare",
    swatch: "#ffb300",
  },
  {
    id: "pad-slime",
    kind: "pad",
    name: { en: "Slime Puddle", es: "Charco de Baba" },
    price: 320,
    tier: "rare",
    swatch: "#8be04e",
  },
  {
    id: "pad-frost",
    kind: "pad",
    name: { en: "Frozen Pond", es: "Estanque Helado" },
    price: 360,
    tier: "epic",
    swatch: "#86cdf0",
  },
  {
    id: "pad-cloud",
    kind: "pad",
    name: { en: "Cloud Nine", es: "Nube Nueve" },
    price: 400,
    tier: "epic",
    swatch: "#ffffff",
  },
  {
    id: "pad-crystal",
    kind: "pad",
    name: { en: "Amethyst Geode", es: "Geoda de Amatista" },
    price: 450,
    tier: "epic",
    swatch: "#ab47bc",
  },
  {
    id: "pad-record",
    kind: "pad",
    name: { en: "Vinyl Spin", es: "Disco de Vinilo" },
    price: 500,
    tier: "epic",
    swatch: "#202020",
  },
  {
    id: "pad-gold",
    kind: "pad",
    name: { en: "Golden Throne", es: "Trono de Oro" },
    price: 550,
    tier: "legendary",
    swatch: "#ffd54f",
  },
  {
    id: "pad-lava",
    kind: "pad",
    name: { en: "Lava Rock", es: "Roca de Lava" },
    price: 600,
    tier: "legendary",
    swatch: "#ff6f00",
  },
  {
    id: "pad-rainbow",
    kind: "pad",
    name: { en: "Rainbow Swirl", es: "Remolino Arcoíris" },
    price: 650,
    tier: "legendary",
    swatch: "#ffe14d",
  },
  {
    id: "pad-galaxy",
    kind: "pad",
    name: { en: "Galaxy", es: "Galaxia" },
    price: 700,
    tier: "legendary",
    swatch: "#4a1f8c",
  },
  {
    id: "pad-neon",
    kind: "pad",
    name: { en: "Neon Ring", es: "Anillo de Neón" },
    price: 750,
    tier: "legendary",
    swatch: "#ff2fd6",
  },
  {
    id: "pad-ufo",
    kind: "pad",
    name: { en: "Flying Saucer", es: "Platillo Volador" },
    price: 900,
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
   saves from before lily pads existed; that means the classic pad.) */
export type Look = { skin: string; hat: string; costume: string; pad?: string };

export const DEFAULT_LOOK: Look = {
  skin: "skin-pond",
  hat: "hat-classic",
  costume: "costume-classic",
  pad: "pad-classic",
};

/* Free items always belong to everyone, even in older saves. */
export const ownsItem = (owned: string[], id: string) =>
  owned.includes(id) || findItem(id)?.price === 0;

/* ---- Banners ----------------------------------------------------------------
   The strip across the top of your profile. Unlocked by reaching a level.
   `background` is plain CSS.                                                */
export type Banner = {
  id: string;
  name: Text;
  level: number;
  background: string;
};

const DOTS = "radial-gradient(#ffffff 1px, transparent 1.6px) 0 0 / 22px 22px";

export const BANNERS: Banner[] = [
  {
    id: "banner-night",
    name: { en: "Night Sky", es: "Cielo Nocturno" },
    level: 1,
    background: `${DOTS}, linear-gradient(135deg, #2a0f55, #5b1f9a)`,
  },
  {
    id: "banner-pond",
    name: { en: "Lily Pond", es: "Estanque" },
    level: 2,
    background:
      "radial-gradient(circle at 20% 120%, #7be08a 0 22%, transparent 23%), radial-gradient(circle at 75% 130%, #4fc46a 0 28%, transparent 29%), linear-gradient(180deg, #1f6f8a, #174a6e)",
  },
  {
    id: "banner-haze",
    name: { en: "Violet Haze", es: "Bruma Violeta" },
    level: 3,
    background: "linear-gradient(120deg, #7a2fd0, #c084fc 55%, #f0abfc)",
  },
  {
    id: "banner-stripes",
    name: { en: "Wizard Stripes", es: "Rayas de Mago" },
    level: 4,
    background:
      "repeating-linear-gradient(-45deg, #8b3fd9 0 18px, #6a1fc2 18px 36px)",
  },
  {
    id: "banner-swamp",
    name: { en: "Swamp Glow", es: "Brillo del Pantano" },
    level: 6,
    background:
      "radial-gradient(circle at 80% 20%, #d9f99d55 0 18%, transparent 40%), linear-gradient(135deg, #14532d, #3f9a4a)",
  },
  {
    id: "banner-ember",
    name: { en: "Ember", es: "Brasa" },
    level: 8,
    background: "linear-gradient(135deg, #7c1d1d, #f0781c 60%, #ffd43e)",
  },
  {
    id: "banner-frost",
    name: { en: "Frostbite", es: "Helada" },
    level: 10,
    background: `${DOTS}, linear-gradient(135deg, #1e3a8a, #58c3ee)`,
  },
  {
    // Northern lights: ribbons of green, teal and violet over a starry night.
    id: "banner-aurora",
    name: { en: "Aurora", es: "Aurora Boreal" },
    level: 12,
    background: [
      "radial-gradient(#ffffff 1.1px, transparent 1.6px) 11px 7px / 97px 41px",
      "radial-gradient(#ffffffaa 0.8px, transparent 1.3px) 43px 23px / 61px 53px",
      "radial-gradient(#ffffff88 0.7px, transparent 1.1px) 29px 3px / 137px 31px",
      "radial-gradient(70% 55% at 18% 0%, #7b5cffaa, transparent 70%)",
      "linear-gradient(168deg, transparent 18%, #34f5a8cc 30%, #2de2e655 40%, transparent 52%)",
      "linear-gradient(176deg, transparent 38%, #22d3ee88 50%, #a855f766 60%, transparent 72%)",
      "linear-gradient(160deg, transparent 55%, #34f5a855 64%, transparent 76%)",
      "linear-gradient(180deg, #040824, #0b1a3c 55%, #0a2e35)",
    ].join(", "),
  },
  {
    id: "banner-gold",
    name: { en: "Gold Rush", es: "Fiebre del Oro" },
    level: 14,
    background:
      "repeating-linear-gradient(60deg, #f5b700 0 14px, #ffe14d 14px 28px)",
  },
  {
    // A warm summer night at the pond: a big moon, reeds, and fireflies.
    id: "banner-fireflies",
    name: { en: "Firefly Night", es: "Noche de Luciérnagas" },
    level: 17,
    background: [
      // Fireflies: a bright dot, each with a soft glow around it.
      ...[
        [9, 38],
        [21, 70],
        [33, 30],
        [44, 58],
        [57, 24],
        [63, 74],
        [71, 46],
        [86, 64],
        [93, 32],
      ].flatMap(([x, y]) => [
        `radial-gradient(circle 2.5px at ${x}% ${y}%, #fffbd0, #ffe14d 60%, transparent)`,
        `radial-gradient(circle 11px at ${x}% ${y}%, #ffe14d66, transparent)`,
      ]),
      // Reeds along the bottom.
      "repeating-linear-gradient(90deg, #06190f 0 3px, transparent 3px 9px, #0a2416 9px 11px, transparent 11px 17px) 0 100% / 100% 26% no-repeat",
      // The moon and its glow.
      "radial-gradient(circle 15px at 82% 26%, #fff7d6 92%, transparent)",
      "radial-gradient(circle 46px at 82% 26%, #fff3b044, transparent)",
      "linear-gradient(180deg, #071a2e, #0c3a3a 65%, #0b2a1c)",
    ].join(", "),
  },
  {
    id: "banner-grand",
    name: { en: "Grand Jinx", es: "Gran Jinx" },
    level: 20,
    background: `${DOTS}, conic-gradient(from 210deg at 50% 120%, #ffe14d, #f0abfc, #8b3fd9, #58c3ee, #ffe14d)`,
  },
  {
    // Retro sunset: a striped sun sinking behind a glowing neon grid.
    id: "banner-synthwave",
    name: { en: "Synthwave Sunset", es: "Atardecer Synthwave" },
    level: 24,
    background: [
      // The neon grid on the ground (lines across, then lines going away).
      "repeating-linear-gradient(180deg, transparent 0 9px, #ff3fd8cc 9px 11px) 0 100% / 100% 36% no-repeat",
      "repeating-linear-gradient(90deg, transparent 0 26px, #ff3fd899 26px 28px) 0 100% / 100% 36% no-repeat",
      "linear-gradient(180deg, #2a0845, #12002a) 0 100% / 100% 36% no-repeat",
      // Dark stripes cut across the bottom of the sun.
      "repeating-linear-gradient(180deg, transparent 0 5px, #3d0a5c 5px 8px) 50% 56% / 82px 18% no-repeat",
      // The sun.
      "radial-gradient(circle 41px at 50% 64%, #fff27a, #ffb347 45%, #ff4f8b 96%, transparent)",
      "radial-gradient(circle 90px at 50% 64%, #ff4f8b66, transparent)",
      // Distant stars and the sky.
      "radial-gradient(#ffffffcc 0.9px, transparent 1.4px) 13px 5px / 71px 29px",
      "radial-gradient(#ffffff99 0.7px, transparent 1.1px) 41px 17px / 113px 37px",
      "linear-gradient(180deg, #1b0638, #5c1477 45%, #ff5f8f 64%, #2a0845 64.5%)",
    ].join(", "),
  },
];

/* ---- Frames -----------------------------------------------------------------
   Your profile picture is always your own frog. Frames go around it, and
   are unlocked by reaching a level. The artwork for each frame is in
   app/components/AvatarFrame.tsx (find the case with the same id).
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
    name: { en: "Rank 1", es: "Rango 1" },
    points: 0,
    color: "#a9bccd",
  },
  {
    id: "froglet",
    name: { en: "Rank 2", es: "Rango 2" },
    points: 100,
    color: "#4fc46a",
  },
  {
    id: "hopper",
    name: { en: "Rank 3", es: "Rango 3" },
    points: 250,
    color: "#3cc8b4",
  },
  {
    id: "caster",
    name: { en: "Rank 4", es: "Rango 4" },
    points: 500,
    color: "#c084fc",
  },
  {
    id: "archmage",
    name: { en: "Rank 5", es: "Rango 5" },
    points: 900,
    color: "#f573b8",
  },
  {
    id: "grand",
    name: { en: "Rank 6", es: "Rango 6" },
    points: 1500,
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
