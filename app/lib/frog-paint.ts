import { COSTUMES, HATS, findItem } from "./catalog";
import type { ClothItem, Look, SkinItem } from "./catalog";

/*
 * frog-paint.ts
 * -------------
 * Draws the frog onto a <canvas> wearing any color, hat and costume.
 *
 * The pictures it uses, all the same size so they line up:
 *   /frog/frog.png          the original drawing, background removed
 *   /frog/frog-map.png      says which pixels are skin
 *   /frog/hat-<key>.webp    one finished hat  (see-through around it)
 *   /frog/robe-<key>.webp   one finished robe (see-through around it)
 *
 * First the skin gets its new color, keeping the light and dark of the
 * drawing. Then the robe and the hat are laid on top. The hats and robes are
 * drawn by scripts/prepare-clothes.mjs; change a design there.
 */

export const FROG_WIDTH = 579;
export const FROG_HEIGHT = 706;

/* The number in the red part of the map that means "skin". */
const SKIN = 60;

/* ---- Loading the pictures (each only once) --------------------------------- */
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

/* A hat or robe picture. "hat-royal" is hat-royal.webp, and
   "costume-royal" is robe-royal.webp. */
const clothes = new Map<string, Promise<HTMLImageElement>>();
function loadCloth(item: ClothItem) {
  const file = item.id.replace("costume-", "robe-");
  let picture = clothes.get(file);
  if (!picture) {
    picture = loadImage(`/frog/${file}.webp`);
    clothes.set(file, picture);
    // If it failed (no internet for a moment), try again next time.
    picture.catch(() => clothes.delete(file));
  }
  return picture;
}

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
const painted = new Map<string, HTMLCanvasElement>();
const PAINTED_LIMIT = 120;
const paintVersion = new WeakMap<HTMLCanvasElement, number>();

function show(canvas: HTMLCanvasElement, picture: HTMLCanvasElement) {
  canvas.width = picture.width;
  canvas.height = picture.height;
  canvas.getContext("2d")!.drawImage(picture, 0, 0);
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

  // An unknown hat or robe (from an old save) falls back to the first one.
  const hat = (findItem(look.hat) ?? HATS[0]) as ClothItem;
  const costume = (findItem(look.costume) ?? COSTUMES[0]) as ClothItem;
  const [{ art, map, skinMiddle }, robePicture, hatPicture] =
    await Promise.all([getPixels(scale), loadCloth(costume), loadCloth(hat)]);
  // A newer outfit may have been selected while the pictures loaded.
  if (paintVersion.get(canvas) !== version) return;
  const ready = painted.get(key);
  if (ready) return show(canvas, ready);
  const width = art.width;
  const height = art.height;

  const skin = findItem(look.skin) as SkinItem | undefined;

  const repaintSkin =
    !!skin &&
    !(skin.hueShift === 0 && skin.saturation === 1 && skin.lightness === 1);
  // The new skin color, as hue / saturation / lightness.
  const [skinHue, skinSat, skinLight] = skin
    ? rgbToHsl(...hexToRgb(skin.swatch))
    : [0, 0, 0];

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
      }

      to[i] = r;
      to[i + 1] = g;
      to[i + 2] = b;
      to[i + 3] = from[i + 3]; // keep the see-through edges
    }
  }

  const picture = document.createElement("canvas");
  picture.width = width;
  picture.height = height;
  const context = picture.getContext("2d")!;
  context.putImageData(result, 0, 0);
  context.imageSmoothingQuality = "high";
  context.drawImage(robePicture, 0, 0, width, height);
  context.drawImage(hatPicture, 0, 0, width, height);

  painted.set(key, picture);
  if (painted.size > PAINTED_LIMIT)
    painted.delete(painted.keys().next().value!);
  show(canvas, picture);
}
