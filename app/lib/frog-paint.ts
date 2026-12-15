import { findItem } from "./catalog";
import type { ClothItem, Look, Pattern, SkinItem } from "./catalog";

/*
 * frog-paint.ts
 * -------------
 * Draws the frog onto a <canvas> wearing any color, hat and costume.
 *
 * It works from two pictures made by scripts/prepare-frog.mjs:
 *   /frog/frog.png      the original drawing, background removed
 *   /frog/frog-map.png  says which pixels are skin, hat or costume
 *
 * For every pixel it asks the map "what part is this?" and then either
 * copies the drawing as it is, turns the skin to a new color, or paints the
 * cloth with a new color and pattern. The shading of the drawing is kept, so
 * the result still looks like the original art.
 */

export const FROG_WIDTH = 579;
export const FROG_HEIGHT = 706;

/* The numbers stored in the red part of the map. */
const SKIN = 60;
const HAT = 120;
const COSTUME = 180;

/* ---- Loading the two pictures (only once) --------------------------------- */
type Pixels = { art: ImageData; map: ImageData; skinMiddle: number };
const pixelCache = new Map<number, Promise<Pixels>>();

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Could not load ${src}`));
    image.src = src;
  });
}

let images: Promise<[HTMLImageElement, HTMLImageElement]> | null = null;

/* Gets the pixels of both pictures, shrunk to `scale` (1 = full size).
   The result is remembered, so each size is only worked out one time.       */
function getPixels(scale: number): Promise<Pixels> {
  const cached = pixelCache.get(scale);
  if (cached) return cached;

  images ??= Promise.all([
    loadImage("/frog/frog.png"),
    loadImage("/frog/frog-map.png"),
  ]);

  const promise = images.then(([artImage, mapImage]) => {
    const width = Math.round(FROG_WIDTH * scale);
    const height = Math.round(FROG_HEIGHT * scale);

    const read = (image: HTMLImageElement, smooth: boolean) => {
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext("2d", { willReadFrequently: true })!;
      // The map must NOT be smoothed: blending two part numbers together
      // would invent a part that does not exist.
      context.imageSmoothingEnabled = smooth;
      context.imageSmoothingQuality = "high";
      context.drawImage(image, 0, 0, width, height);
      return context.getImageData(0, 0, width, height);
    };

    const art = read(artImage, true);
    const map = read(mapImage, false);

    // How bright the skin usually is (the middle value). New skin colors
    // are painted lighter or darker than this, following the drawing.
    const brightness: number[] = [];
    for (let i = 0; i < map.data.length; i += 4) {
      if (map.data[i] === SKIN) brightness.push(lightOf(art.data, i));
    }
    brightness.sort((a, b) => a - b);
    const skinMiddle = brightness[brightness.length >> 1] || 0.5;

    return { art, map, skinMiddle };
  });

  pixelCache.set(scale, promise);
  return promise;
}

/* ---- Color helpers --------------------------------------------------------- */
function hexToRgb(hex: string): [number, number, number] {
  const value = parseInt(hex.slice(1), 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

/* RGB (0-255) to hue (0-360), saturation (0-1), lightness (0-1). */
function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const d = max - min;
  if (d === 0) return [0, 0, l];
  const s = d / (1 - Math.abs(2 * l - 1));
  let h: number;
  if (max === r) h = ((g - b) / d) % 6;
  else if (max === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  h *= 60;
  if (h < 0) h += 360;
  return [h, s, l];
}

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const hp = (((h % 360) + 360) % 360) / 60;
  const x = c * (1 - Math.abs((hp % 2) - 1));
  let r = 0;
  let g = 0;
  let b = 0;
  if (hp < 1) [r, g, b] = [c, x, 0];
  else if (hp < 2) [r, g, b] = [x, c, 0];
  else if (hp < 3) [r, g, b] = [0, c, x];
  else if (hp < 4) [r, g, b] = [0, x, c];
  else if (hp < 5) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  const m = l - c / 2;
  return [(r + m) * 255, (g + m) * 255, (b + m) * 255];
}

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

/* How bright a pixel looks to the eye, from 0 (black) to 1 (white). */
const lightOf = (data: Uint8ClampedArray, i: number) =>
  (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;

/* Turns a distance from an edge into a soft 0-to-1 step, so pattern edges
   are smooth instead of jagged.                                             */
const soft = (distance: number) => clamp01(distance / 1.6 + 0.5);

/* ---- Patterns ---------------------------------------------------------------
   Each pattern answers one question for a pixel at (x, y): "how much of the
   pattern color goes here?" from 0 (none) to 1 (all).
   x and y are measured in pixels of the full-size drawing.                  */
/* A repeating on/off band. `position` is how far along we are, `period` is
   the width of one on+off pair, and `sharpness` tunes the edge softness.    */
function band(position: number, period: number, sharpness = 1) {
  const half = period / 2;
  const p = ((position % period) + period) % period;
  return p < half
    ? soft(Math.min(p, half - p) * sharpness)
    : soft(-Math.min(p - half, period - p) * sharpness);
}

const PATTERNS: Record<
  Exclude<Pattern, "stars">,
  (x: number, y: number) => number
> = {
  plain: () => 0,

  // Diagonal bands.
  stripes: (x, y) => band(x + y, 46, Math.SQRT1_2),

  // Level bands.
  hoops: (_x, y) => band(y, 52),

  // Polka dots, with every other row shifted sideways.
  dots: (x, y) => {
    const gap = 44;
    const row = Math.round(y / gap);
    const shift = row % 2 === 0 ? 0 : gap / 2;
    const centerX = Math.round((x - shift) / gap) * gap + shift;
    const centerY = row * gap;
    return soft(11 - Math.hypot(x - centerX, y - centerY));
  },

  // A checkerboard.
  checks: (x, y) => {
    const size = 30;
    const fx = ((x % (size * 2)) + size * 2) % (size * 2);
    const fy = ((y % (size * 2)) + size * 2) % (size * 2);
    const toEdgeX = Math.min(fx % size, size - (fx % size));
    const toEdgeY = Math.min(fy % size, size - (fy % size));
    const filled = fx < size !== fy < size;
    const toEdge = Math.min(toEdgeX, toEdgeY);
    return filled ? soft(toEdge) : soft(-toEdge);
  },

  // Bands that go up and down like teeth.
  zigzag: (x, y) => {
    const tooth = 40;
    const wave = Math.abs((((x % tooth) + tooth) % tooth) - tooth / 2);
    return band(y + wave, 50, 0.8);
  },
};

/* ---- The painter ----------------------------------------------------------- */
export function isOriginalLook(look: Look) {
  const skin = findItem(look.skin) as SkinItem | undefined;
  const hat = findItem(look.hat) as ClothItem | undefined;
  const costume = findItem(look.costume) as ClothItem | undefined;
  const plainSkin =
    !skin ||
    (skin.hueShift === 0 && skin.saturation === 1 && skin.lightness === 1);
  return plainSkin && (!hat || hat.original) && (!costume || costume.original);
}

/*
 * Paints the frog wearing `look` onto `canvas`.
 * `scale` shrinks the picture: small pictures (shop cards) paint faster.
 */
/* Finished paintings, remembered so the same frog is never painted twice.
   (Going back and forth in the shop would otherwise repaint every time.)  */
const painted = new Map<string, ImageData>();
const PAINTED_LIMIT = 120;
const paintVersion = new WeakMap<HTMLCanvasElement, number>();

function show(canvas: HTMLCanvasElement, image: ImageData) {
  canvas.width = image.width;
  canvas.height = image.height;
  canvas.getContext("2d")!.putImageData(image, 0, 0);
}

export async function paintFrog(
  canvas: HTMLCanvasElement,
  look: Look,
  scale = 1,
) {
  const version = (paintVersion.get(canvas) ?? 0) + 1;
  paintVersion.set(canvas, version);
  const key = `${look.skin}|${look.hat}|${look.costume}|${scale}`;
  const remembered = painted.get(key);
  if (remembered) return show(canvas, remembered);

  const { art, map, skinMiddle } = await getPixels(scale);
  // A newer outfit may have been selected while the pictures loaded.
  if (paintVersion.get(canvas) !== version) return;
  const ready = painted.get(key);
  if (ready) return show(canvas, ready);
  const width = art.width;
  const height = art.height;

  const skin = findItem(look.skin) as SkinItem | undefined;
  const hat = findItem(look.hat) as ClothItem | undefined;
  const costume = findItem(look.costume) as ClothItem | undefined;

  const repaintSkin =
    !!skin &&
    !(skin.hueShift === 0 && skin.saturation === 1 && skin.lightness === 1);
  // The new skin color, as hue / saturation / lightness.
  const [skinHue, skinSat, skinLight] = skin
    ? rgbToHsl(...hexToRgb(skin.swatch))
    : [0, 0, 0];
  const hatPaint =
    hat && !hat.original
      ? { ...hat, baseRgb: hexToRgb(hat.base), accentRgb: hexToRgb(hat.accent) }
      : null;
  const costumePaint =
    costume && !costume.original
      ? {
          ...costume,
          baseRgb: hexToRgb(costume.base),
          accentRgb: hexToRgb(costume.accent),
        }
      : null;

  const result = new ImageData(width, height);
  const from = art.data;
  const info = map.data;
  const to = result.data;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      let r = from[i];
      let g = from[i + 1];
      let b = from[i + 2];
      const part = info[i]; // the red channel says which part this is

      if (part === SKIN && repaintSkin) {
        // Skin: paint the new color, then put back the light and dark of
        // the drawing. A pixel as bright as usual gets exactly the color;
        // shadows get darker shades of it, shiny spots lighter ones. (Just
        // turning the color wheel looked patchy: the drawing's yellowish
        // highlights turned into purple streaks.)
        const shade = clamp01((lightOf(from, i) / skinMiddle) * 0.5);
        const light =
          shade <= 0.5
            ? skinLight * shade * 2
            : skinLight + (1 - skinLight) * (shade - 0.5) * 2 * 0.9;
        [r, g, b] = hslToRgb(skinHue, skinSat, clamp01(light));
      } else if (
        (part === HAT && hatPaint) ||
        (part === COSTUME && costumePaint)
      ) {
        // Cloth: pick the main or pattern color, then put the shading back.
        const paint = part === HAT ? hatPaint! : costumePaint!;
        const amount =
          paint.pattern === "stars"
            ? info[i + 2] / 255 // the blue channel holds the original stars
            : PATTERNS[paint.pattern](x / scale, y / scale);
        const shade = info[i + 1] / 255; // the green channel holds the shading

        const mix = (channel: number) => {
          const color =
            paint.baseRgb[channel] * (1 - amount) +
            paint.accentRgb[channel] * amount;
          // Below 0.5 the pixel is in shadow, above 0.5 it is a highlight.
          return shade <= 0.5
            ? color * shade * 2
            : color + (255 - color) * (shade - 0.5) * 2;
        };
        r = mix(0);
        g = mix(1);
        b = mix(2);
      }

      to[i] = r;
      to[i + 1] = g;
      to[i + 2] = b;
      to[i + 3] = from[i + 3]; // keep the see-through edges
    }
  }

  painted.set(key, result);
  if (painted.size > PAINTED_LIMIT)
    painted.delete(painted.keys().next().value!);
  show(canvas, result);
}
