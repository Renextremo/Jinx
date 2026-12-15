/*
 * prepare-title.mjs
 * -----------------
 * Turns the JINX! title drawing into five separate letters with see-through
 * backgrounds, so the game can float each letter on its own.
 *
 *   in   public/jinx-title.png       the drawing (white background is fine)
 *   out  public/title/j-4x.png, i-4x.png, n-4x.png, x-4x.png, bang-4x.png
 *        app/icon.png, app/apple-icon.png  the site icon (the J)
 *        public/title/letters.json   each letter's size and spot in the
 *                                    original, for laying them out
 *
 * How it works:
 *   1. The white around the letters is found by "flood fill": start at the
 *      edges of the picture and spread through white pixels. White INSIDE a
 *      letter (the shiny highlights) is never reached, so it stays.
 *   2. That white becomes see-through. The soft grey pixels where the black
 *      outline meets the white become partly see-through black, so the
 *      edges stay smooth.
 *   3. Columns with nothing in them separate the letters; each letter is cut
 *      out with a little margin.
 *
 *   4. Each letter is saved 4 times bigger than the drawing, and its bottom
 *      part is redrawn with clean, sharp shapes (see drawLetter below). The
 *      sizes in letters.json stay in the drawing's own pixels.
 *
 * Run it again after changing the drawing:   node scripts/prepare-title.mjs
 */
import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";

const INPUT = "public/jinx-title.png";
const OUT_DIR = "public/title";
const NAMES = ["j", "i", "n", "x", "bang"];
const MARGIN = 6;
const SCALE = 4; // how many times bigger than the drawing the letters are saved
const CRISP_FROM = 138; // the sharp redrawing fades in between these two
const CRISP_FULL = 160; // heights of the drawing (0 = top, 267 = bottom)

const { data, info } = await sharp(INPUT)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
const { width, height } = info;
const at = (x, y) => (y * width + x) * 4;

const lightness = (i) => (data[i] + data[i + 1] + data[i + 2]) / 3;
const greyish = (i) =>
  Math.max(data[i], data[i + 1], data[i + 2]) -
    Math.min(data[i], data[i + 1], data[i + 2]) <
  40;
const isWhite = (i) => lightness(i) > 228 && greyish(i);

/* 1. Flood fill the background from the edges. */
const background = new Uint8Array(width * height);
const stack = [];
for (let x = 0; x < width; x++) stack.push([x, 0], [x, height - 1]);
for (let y = 0; y < height; y++) stack.push([0, y], [width - 1, y]);
while (stack.length) {
  const [x, y] = stack.pop();
  if (x < 0 || y < 0 || x >= width || y >= height) continue;
  const p = y * width + x;
  if (background[p] || !isWhite(p * 4)) continue;
  background[p] = 1;
  stack.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
}

/* 2. Background -> see-through; the soft edge -> partly see-through black. */
const out = Buffer.from(data);
for (let p = 0; p < width * height; p++) {
  const i = p * 4;
  if (background[p]) {
    out[i + 3] = 0;
    continue;
  }
  // Grey pixels touching the background are the outline's soft edge.
  const x = p % width;
  const y = Math.floor(p / width);
  let touches = false;
  for (let dy = -2; dy <= 2 && !touches; dy++)
    for (let dx = -2; dx <= 2 && !touches; dx++) {
      const nx = x + dx;
      const ny = y + dy;
      if (nx >= 0 && ny >= 0 && nx < width && ny < height)
        touches = background[ny * width + nx] === 1;
    }
  if (touches && greyish(i)) {
    const alpha = Math.round(255 - lightness(i));
    out[i] = out[i + 1] = out[i + 2] = 8;
    out[i + 3] = Math.max(0, Math.min(255, alpha * 1.15));
  }
}

/* 3. Split into letters at the empty columns. */
const columnUsed = (x) => {
  for (let y = 0; y < height; y++) if (out[at(x, y) + 3] > 24) return true;
  return false;
};
const spans = [];
let start = -1;
for (let x = 0; x <= width; x++) {
  const used = x < width && columnUsed(x);
  if (used && start < 0) start = x;
  if (!used && start >= 0) {
    if (x - start > 8) spans.push([start, x - 1]);
    start = -1;
  }
}
if (spans.length !== NAMES.length) {
  throw new Error(`Expected ${NAMES.length} letters, found ${spans.length}`);
}

/* Draws one letter, enlarged. The top is the drawing as it is. The bottom is
 * redrawn from four flat-edged shapes, each found in the drawing:
 *   the black outline, the dark purple, the light purple on top of it, and
 *   the shadow band along the bottom edge. The band is a soft smudge in the
 *   drawing; here it is an even stripe that follows the letter's edge, as
 *   thick as the smudge is strong, so it narrows to a point at its ends.
 * The colors inside each shape still come from the drawing. */
const ramp = (from, to, v) => {
  const t = Math.min(1, Math.max(0, (v - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

/* The average of the `use` pixels around every pixel. Also fills the gaps. */
function spread(values, use, w, h, radius) {
  const reach = Math.ceil(radius * 3);
  const weight = Array.from({ length: reach + 1 }, (_, d) => Math.exp((-d * d) / (2 * radius * radius)));
  const blur = (from) => {
    let now = from;
    for (const [sx, sy] of [[1, 0], [0, 1]]) {
      const next = new Float64Array(w * h);
      for (let y = 0; y < h; y++)
        for (let x = 0; x < w; x++) {
          let sum = 0;
          for (let d = -reach; d <= reach; d++) {
            const nx = x + d * sx;
            const ny = y + d * sy;
            if (nx >= 0 && ny >= 0 && nx < w && ny < h) sum += now[ny * w + nx] * weight[Math.abs(d)];
          }
          next[y * w + x] = sum;
        }
      now = next;
    }
    return now;
  };
  const total = blur(values.map((v, p) => (use[p] ? v : 0)));
  const count = blur(Float64Array.from(use));
  // Far from any `use` pixel, settle on their overall average.
  let sum = 0;
  let used = 0;
  for (let p = 0; p < w * h; p++) if (use[p]) { sum += values[p]; used++; }
  const tiny = 1e-3;
  return total.map((v, p) => (v + (tiny * sum) / Math.max(used, 1)) / (count[p] + tiny));
}

/* How far every pixel is from the nearest pixel where `inShape` is 0. */
function depth(inShape, w, h) {
  const far = 1e9;
  const result = Float64Array.from(inShape, (v) => (v ? far : 0));
  const line = (start, stride, n) => {
    const f = new Float64Array(n);
    for (let k = 0; k < n; k++) f[k] = result[start + k * stride];
    const at = new Int32Array(n);
    const from = new Float64Array(n + 1);
    let last = 0;
    from[0] = -Infinity;
    from[1] = Infinity;
    for (let q = 1; q < n; q++) {
      const meet = () => (f[q] + q * q - f[at[last]] - at[last] ** 2) / (2 * q - 2 * at[last]);
      let m = meet();
      while (m <= from[last]) {
        last--;
        m = meet();
      }
      at[++last] = q;
      from[last] = m;
      from[last + 1] = Infinity;
    }
    last = 0;
    for (let q = 0; q < n; q++) {
      while (from[last + 1] < q) last++;
      result[start + q * stride] = (q - at[last]) ** 2 + f[at[last]];
    }
  };
  for (let x = 0; x < w; x++) line(x, w, h);
  for (let y = 0; y < h; y++) line(y * w, 1, w);
  return result.map(Math.sqrt);
}

async function drawLetter(box) {
  const { width: w, height: h } = box;
  const n = w * h;
  const channel = (c) => Float64Array.from({ length: n }, (_, p) => out[at(box.left + (p % w), box.top + Math.floor(p / w)) + c]);
  const alpha = channel(3);
  // See-through pixels count as black, so no white leaks into the outline.
  const rgb = [0, 1, 2].map((c) => channel(c).map((v, p) => (alpha[p] < 255 ? Math.min(v, 8) : v)));
  const [, green, blue] = rgb;
  // How solid each pixel is, straight from the drawing's grey outer edge
  // (smoother than the cut-out's see-through-ness).
  const solid = Float64Array.from({ length: n }, (_, p) => {
    const i = at(box.left + (p % w), box.top + Math.floor(p / w));
    return greyish(i) ? Math.min(1, Math.max(0, 1 - lightness(i) / 250)) : 1;
  });

  // Purple pixels that do not touch the outline.
  const inside = new Uint8Array(n);
  for (let p = 0; p < n; p++) {
    inside[p] = 1;
    for (let dy = -1; dy <= 1; dy++)
      for (let dx = -1; dx <= 1; dx++) if (!(blue[p + dy * w + dx] > 128)) inside[p] = 0;
  }
  const light = inside.map((v, p) => (v && green[p] > 40 ? 1 : 0));
  const dark = inside.map((v, p) => (v && green[p] < 22 && blue[p] > 196 ? 1 : 0));
  const lightColor = rgb.map((values) => spread(values, light, w, h, 5));
  const darkColor = rgb.map((values) => spread(values, dark, w, h, 5));
  const purple = rgb.map((values) => spread(values, inside, w, h, 0.7));

  // How much each pixel belongs to each shape: 0.5 is exactly on its edge.
  const fill = blue.map((v, p) => v / Math.max(darkColor[2][p], 1));
  const shine = purple[1].map((v, p) => (v - darkColor[1][p]) / Math.max(lightColor[1][p] - darkColor[1][p], 1));
  const smudge = blue.map((v, p) => Math.min(1, Math.max(0, (darkColor[2][p] - v) / 45)));
  const shadow = spread(smudge, inside.map((v, p) => (v && !light[p] ? 1 : 0)), w, h, 4);

  // Enlarge everything smoothly (cubic B-spline / Catmull-Rom) and draw at
  // twice the final size; shrinking at the end smooths the edges.
  const big = SCALE * 2;
  const W = w * big;
  const H = h * big;
  const soft = (t) => [(1 - t) ** 3 / 6, (3 * t ** 3 - 6 * t * t + 4) / 6, (-3 * t ** 3 + 3 * t * t + 3 * t + 1) / 6, t ** 3 / 6];
  const exact = (t) => [(-t + 2 * t * t - t ** 3) / 2, (2 - 5 * t * t + 3 * t ** 3) / 2, (t + 4 * t * t - 3 * t ** 3) / 2, (t ** 3 - t * t) / 2];
  const sample = (values, X, Y, kind) => {
    const x = (X + 0.5) / big - 0.5;
    const y = (Y + 0.5) / big - 0.5;
    const x0 = Math.floor(x);
    const y0 = Math.floor(y);
    const a = kind(x - x0);
    const b = kind(y - y0);
    let sum = 0;
    for (let j = 0; j < 4; j++)
      for (let i = 0; i < 4; i++) {
        const nx = Math.min(w - 1, Math.max(0, x0 - 1 + i));
        const ny = Math.min(h - 1, Math.max(0, y0 - 1 + j));
        sum += values[ny * w + nx] * a[i] * b[j];
      }
    return sum;
  };
  const pixels = Buffer.alloc(W * H * 4);
  const filled = new Uint8Array(W * H);
  for (let Y = 0; Y < H; Y++)
    for (let X = 0; X < W; X++) filled[Y * W + X] = sample(fill, X, Y, soft) > 0.5 ? 1 : 0;
  const deep = depth(filled, W, H);
  const byte = (v) => Math.max(0, Math.min(255, Math.round(v)));
  const BAND = [0.77, 0.25, 0.76]; // how dark the shadow band is
  const BAND_DEEP = 6; // how far its middle is from the outline
  const BAND_THICK = 2.8; // half its thickness, where it is thickest
  for (let Y = 0; Y < H; Y++) {
    const crisp = ramp(CRISP_FROM, CRISP_FULL, box.top + Y / big);
    for (let X = 0; X < W; X++) {
      const to = (Y * W + X) * 4;
      const a = sample(alpha, X, Y, exact);
      const color = rgb.map((values) => sample(values, X, Y, exact));
      let opacity = a;
      if (crisp > 0) {
        opacity += (255 * ramp(0.4, 0.6, sample(solid, X, Y, soft)) - a) * crisp;
        const inFill = ramp(0.4, 0.6, sample(fill, X, Y, soft));
        const inShine = ramp(0.42, 0.58, sample(shine, X, Y, soft));
        const thick = BAND_THICK * ramp(0.12, 0.5, sample(shadow, X, Y, soft));
        const inBand = ramp(-0.12, 0.12, thick - 0.12 - Math.abs(deep[Y * W + X] / big - BAND_DEEP));
        for (let c = 0; c < 3; c++) {
          const base = sample(darkColor[c], X, Y, soft) * (1 - (1 - BAND[c]) * inBand);
          const drawn = (base + (sample(lightColor[c], X, Y, soft) - base) * inShine) * inFill;
          color[c] += (drawn - color[c]) * crisp;
        }
      }
      for (let c = 0; c < 3; c++) pixels[to + c] = byte(color[c]);
      pixels[to + 3] = byte(opacity);
    }
  }
  return sharp(pixels, { raw: { width: W, height: H, channels: 4 } }).resize(W / 2, H / 2, { kernel: "cubic" });
}

await mkdir(OUT_DIR, { recursive: true });
const layout = [];
const full = sharp(out, { raw: { width, height, channels: 4 } });
for (const [index, [x0, x1]] of spans.entries()) {
  // The letter's own top and bottom.
  let top = height;
  let bottom = 0;
  for (let y = 0; y < height; y++)
    for (let x = x0; x <= x1; x++)
      if (out[at(x, y) + 3] > 24) {
        top = Math.min(top, y);
        bottom = Math.max(bottom, y);
      }
  const left = Math.max(0, x0 - MARGIN);
  const right = Math.min(width - 1, x1 + MARGIN);
  const y0 = Math.max(0, top - MARGIN);
  const y1 = Math.min(height - 1, bottom + MARGIN);
  const box = { left, top: y0, width: right - left + 1, height: y1 - y0 + 1 };
  await (await drawLetter(box))
    .png({ compressionLevel: 9 })
    .toFile(`${OUT_DIR}/${NAMES[index]}-4x.png`);
  layout.push({ name: NAMES[index], x: left, y: y0, w: box.width, h: box.height });
}
await writeFile(
  `${OUT_DIR}/letters.json`,
  JSON.stringify({ width, height, letters: layout }, null, 2),
);
console.log(`Cut ${layout.length} letters into ${OUT_DIR}/`, layout);

/* 5. The site's icon is the J.
 *    app/icon.png        512 x 512, see-through around the J (browser tabs,
 *                        and phones that install the game)
 *    app/apple-icon.png  180 x 180 on the game's dark purple, for iPhones
 *                        (they don't show see-through icons well)
 * Next.js finds these two files by their names and adds them to every page. */
const [{ x: jx, y: jy, w: jw, h: jh }] = layout;
const j = await full.clone().extract({ left: jx, top: jy, width: jw, height: jh }).png().toBuffer();
const square = async (size, background, padding) => {
  const inner = Math.round(size * (1 - padding * 2));
  // .trim() cuts away the see-through margin around the J first, so it
  // fills as much of the icon as it can (browser tabs show icons tiny).
  const trimmed = await sharp(j).trim().toBuffer();
  const letter = await sharp(trimmed)
    .resize(inner, inner, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background } })
    .composite([{ input: letter, gravity: "center" }])
    .png({ compressionLevel: 9 });
};
await (await square(512, { r: 0, g: 0, b: 0, alpha: 0 }, 0)).toFile("app/icon.png");
await (await square(180, { r: 29, g: 12, b: 54, alpha: 1 }, 0.08)).toFile("app/apple-icon.png");
console.log("Made the icons from the J: app/icon.png, app/apple-icon.png");
