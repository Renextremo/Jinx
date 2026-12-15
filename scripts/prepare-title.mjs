/*
 * prepare-title.mjs
 * -----------------
 * Turns the JINX! title drawing into five separate letters with see-through
 * backgrounds, so the game can float each letter on its own.
 *
 *   in   public/jinx-title.png       the drawing (white background is fine)
 *   out  public/title/j.png, i.png, n.png, x.png, bang.png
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
 * Run it again after changing the drawing:   node scripts/prepare-title.mjs
 */
import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";

const INPUT = "public/jinx-title.png";
const OUT_DIR = "public/title";
const NAMES = ["j", "i", "n", "x", "bang"];
const MARGIN = 6;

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
  await full
    .clone()
    .extract(box)
    .png({ compressionLevel: 9 })
    .toFile(`${OUT_DIR}/${NAMES[index]}.png`);
  layout.push({ name: NAMES[index], x: left, y: y0, w: box.width, h: box.height });
}
await writeFile(
  `${OUT_DIR}/letters.json`,
  JSON.stringify({ width, height, letters: layout }, null, 2),
);
console.log(`Cut ${layout.length} letters into ${OUT_DIR}/`, layout);

/* 4. The site's icon is the J.
 *    app/icon.png        512 x 512, see-through around the J (browser tabs,
 *                        and phones that install the game)
 *    app/apple-icon.png  180 x 180 on the game's dark purple, for iPhones
 *                        (they don't show see-through icons well)
 * Next.js finds these two files by their names and adds them to every page. */
const j = `${OUT_DIR}/j.png`;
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
