/*
 * prepare-frog.mjs
 * ----------------
 * Turns the mascot drawing into the two files the game uses:
 *
 *   public/frog/frog.png      the frog with the background removed
 *   public/frog/frog-map.png  a "map" that says which pixels are skin, hat
 *                             and costume, so the game can recolor them
 *
 * Run it again any time the drawing changes:
 *
 *   node scripts/prepare-frog.mjs
 *   node scripts/prepare-clothes.mjs   (then this: the hats and robes)
 *
 * It reads public/jinx-frog.png. The drawing can have a white background or a
 * transparent one. Both work.
 *
 * How the map is stored (one pixel of the map = one pixel of the frog):
 *   red   = which part it is: 0 nothing, 60 skin, 120 hat, 180 costume
 *   green = how light or dark the fabric is there (128 = normal)
 *   blue  = how much of a star is on that pixel (255 = all star)
 */
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const INPUT = "public/jinx-frog.png";
const OUT_DIR = "public/frog";
const DEBUG_DIR = process.argv[2]; // optional: a folder for a preview image

// Closed-off white gaps to cut out too (see step 2).
const PAPER_GAPS = [
  [157, 589], // between the left leg and the sleeve (in the original drawing)
  [221, 537], // between the sleeve and the body
  [165, 657], // below the cuff, beside the wrist
];

const { data: src, info } = await sharp(INPUT)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
const W = info.width;
const H = info.height;
const N = W * H;

/* ---- 1. Work out hue, saturation, brightness for every pixel ------------ */
const hue = new Float32Array(N);
const sat = new Float32Array(N);
const val = new Float32Array(N);
const lum = new Float32Array(N);
for (let i = 0; i < N; i++) {
  const r = src[i * 4] / 255;
  const g = src[i * 4 + 1] / 255;
  const b = src[i * 4 + 2] / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  let h = 0;
  if (d > 0) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  hue[i] = h;
  sat[i] = max === 0 ? 0 : d / max;
  val[i] = max;
  lum[i] = 0.299 * r + 0.587 * g + 0.114 * b;
}

/* ---- 2. Find the background ---------------------------------------------
   Start at the edges of the picture and spread inward through bright (or
   already transparent) pixels. The dark outline of the frog stops the
   spread, so bright areas INSIDE the frog (eye shine, stars) are left alone. */
const isBackground = new Uint8Array(N);
{
  const stack = [];
  const visit = (x, y) => {
    if (x < 0 || y < 0 || x >= W || y >= H) return;
    const i = y * W + x;
    if (isBackground[i]) return;
    const transparent = src[i * 4 + 3] < 128;
    if (!transparent && lum[i] < 0.78) return;
    isBackground[i] = 1;
    stack.push(i);
  };
  for (let x = 0; x < W; x++) {
    visit(x, 0);
    visit(x, H - 1);
  }
  for (let y = 0; y < H; y++) {
    visit(0, y);
    visit(W - 1, y);
  }
  // Bits of paper that the outlines close off completely, so the spread from
  // the edges cannot reach them. Each is one point inside the gap (x, y).
  for (const [x, y] of PAPER_GAPS) visit(x, y);
  while (stack.length) {
    const i = stack.pop();
    const x = i % W;
    const y = (i / W) | 0;
    visit(x + 1, y);
    visit(x - 1, y);
    visit(x, y + 1);
    visit(x, y - 1);
  }
}

/* ---- 3. Keep only the biggest shape --------------------------------------
   Anything not joined to the frog (like the signature in the corner) is
   dropped, so the little in-game frog has no stray marks beside it.         */
{
  const label = new Int32Array(N);
  let best = 0;
  let bestSize = 0;
  let next = 0;
  for (let start = 0; start < N; start++) {
    if (isBackground[start] || label[start]) continue;
    next++;
    let size = 0;
    const stack = [start];
    label[start] = next;
    while (stack.length) {
      const i = stack.pop();
      size++;
      const x = i % W;
      for (const j of [i + 1, i - 1, i + W, i - W]) {
        if (j < 0 || j >= N || Math.abs((j % W) - x) > 1) continue;
        if (!isBackground[j] && !label[j]) {
          label[j] = next;
          stack.push(j);
        }
      }
    }
    if (size > bestSize) {
      bestSize = size;
      best = next;
    }
  }
  for (let i = 0; i < N; i++) if (label[i] !== best) isBackground[i] = 1;
}

/* ---- 4. Soft edges --------------------------------------------------------
   Right at the outline, pixels are a blend of black ink and white paper.
   Those become partly see-through black, so the frog has a smooth edge on
   any background instead of a pale fringe.                                  */
const alpha = new Float32Array(N);
const out = Buffer.alloc(N * 4);
for (let i = 0; i < N; i++) {
  const x = i % W;
  const y = (i / W) | 0;
  let nearEdge = false;
  for (let dy = -2; dy <= 2 && !nearEdge; dy++) {
    for (let dx = -2; dx <= 2; dx++) {
      const xx = x + dx;
      const yy = y + dy;
      if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue;
      if (isBackground[yy * W + xx] !== isBackground[i]) {
        nearEdge = true;
        break;
      }
    }
  }
  let a = isBackground[i] ? 0 : 1;
  const grayish = sat[i] < 0.3 || val[i] < 0.3;
  if (nearEdge && grayish && src[i * 4 + 3] >= 128) {
    a = Math.min(1, Math.max(0, (1 - lum[i]) / 0.9));
    if (a < 0.04) a = 0;
  }
  alpha[i] = a;
  for (let c = 0; c < 3; c++) {
    let v = src[i * 4 + c] / 255;
    // Take the white paper back out of the blended pixels.
    if (a > 0 && a < 1) v = Math.min(1, Math.max(0, (v - (1 - a)) / a));
    out[i * 4 + c] = Math.round(v * 255);
  }
  out[i * 4 + 3] = Math.round(a * 255);
}

/* ---- 5. Sort the pixels into parts ---------------------------------------
   Colors tell us what each pixel is: green is skin, purple and yellow are
   cloth. Cloth above the neck line is the hat, cloth below it is the
   costume. The yellow of the eyes is left alone.                            */
const SKIN = 1;
const HAT = 2;
const COSTUME = 3;
const NECK_LINE = 457; // y position between the hat brim and the collar
const region = new Uint8Array(N);
const isStar = new Uint8Array(N);
const isBelly = new Uint8Array(N); // the belly: never recolored as clothes
for (let i = 0; i < N; i++) {
  if (alpha[i] < 0.5) continue;
  const x = i % W;
  const y = (i / W) | 0;
  const h = hue[i];
  const s = sat[i];
  const v = val[i];
  const ink = v < 0.2 || (s < 0.3 && v < 0.45);
  if (ink) continue;

  const purple = h >= 240 && h <= 330 && s > 0.08;
  const green = h >= 78 && h < 170 && s > 0.08;
  // The stars are pure yellow (hue about 60). The frog's belly, peeking
  // out under the jacket, is a greener yellow (hue about 67): it is part of
  // the frog, not the clothes, so it keeps its own color.
  const belly = y >= NECK_LINE && h >= 63.5 && h < 78 && s > 0.4;
  const yellow = h >= 30 && h < 63.5 && s > 0.3;
  const inEyeBox = x >= 140 && x <= 310 && y >= 325 && y <= 425;

  if (belly) isBelly[i] = 1;
  else if (green) region[i] = SKIN;
  else if (purple) region[i] = y < NECK_LINE ? HAT : COSTUME;
  else if (yellow && !inEyeBox) {
    region[i] = y < NECK_LINE ? HAT : COSTUME;
    isStar[i] = 1;
  }
}

/* Where a yellow star meets the purple cloth, the drawing has a thin line of
   in-between colors (orange, pink, brown). Those are neither purple nor
   yellow, so they were left out above, and a recolored hat would show the
   star's outline. Hand them to the cloth next to them. Only pixels right
   beside a star are looked at, so the eyes and the zipper stay as they are. */
{
  // The soft edge of the belly (darker in-between colors) stays with the
  // belly too.
  const nearBelly = (x, y) => {
    for (let dy = -2; dy <= 2; dy++) {
      for (let dx = -2; dx <= 2; dx++) {
        const xx = x + dx;
        const yy = y + dy;
        if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue;
        if (isBelly[yy * W + xx]) return true;
      }
    }
    return false;
  };
  const nearStar = (x, y, reach) => {
    for (let dy = -reach; dy <= reach; dy++) {
      for (let dx = -reach; dx <= reach; dx++) {
        const xx = x + dx;
        const yy = y + dy;
        if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue;
        if (isStar[yy * W + xx]) return true;
      }
    }
    return false;
  };
  for (let pass = 0; pass < 3; pass++) {
    const grow = [];
    for (let i = 0; i < N; i++) {
      if (region[i] || alpha[i] < 0.5) continue;
      const x = i % W;
      const y = (i / W) | 0;
      if (x >= 140 && x <= 310 && y >= 325 && y <= 425) continue; // the eyes
      if (val[i] < 0.12) continue; // real ink lines stay
      if (isBelly[i] || nearBelly(x, y)) continue; // the belly stays as drawn
      if (hue[i] >= 78 && hue[i] < 170 && sat[i] > 0.08) continue; // skin
      if (!nearStar(x, y, 3)) continue;
      for (const j of [i - 1, i + 1, i - W, i + W]) {
        if (j < 0 || j >= N) continue;
        if (region[j] === HAT || region[j] === COSTUME) {
          grow.push([i, region[j]]);
          break;
        }
      }
    }
    for (const [i, part] of grow) {
      region[i] = part;
      // Warm in-between colors lean towards the star, cool ones the cloth.
      isStar[i] = hue[i] < 78 && sat[i] > 0.2 ? 1 : 0;
    }
  }
}

/* ---- 6. Light and shade ----------------------------------------------------
   For cloth, remember how much lighter or darker than normal each pixel is.
   The game paints a new color and then puts this shading back on top, which
   keeps the folds and highlights of the original drawing.                   */
function median(values) {
  const sorted = Float32Array.from(values).sort();
  return sorted.length ? sorted[sorted.length >> 1] : 0.5;
}
const normal = {}; // the usual brightness of each kind of cloth
for (const part of [HAT, COSTUME]) {
  const base = [];
  const star = [];
  for (let i = 0; i < N; i++) {
    if (region[i] !== part) continue;
    (isStar[i] ? star : base).push(lum[i]);
  }
  normal[part] = { base: median(base), star: median(star) };
}

// Blur the star edges by one pixel so recolored stars are not jagged.
const cover = new Float32Array(N);
for (let i = 0; i < N; i++) {
  if (region[i] !== HAT && region[i] !== COSTUME) continue;
  const x = i % W;
  const y = (i / W) | 0;
  let sum = 0;
  let count = 0;
  for (let dy = -1; dy <= 1; dy++) {
    for (let dx = -1; dx <= 1; dx++) {
      const xx = x + dx;
      const yy = y + dy;
      if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue;
      const j = yy * W + xx;
      if (region[j] !== region[i]) continue;
      sum += isStar[j];
      count++;
    }
  }
  cover[i] = count ? sum / count : isStar[i];
}

let shade = new Float32Array(N).fill(0.5);
for (let i = 0; i < N; i++) {
  const part = region[i];
  if (part !== HAT && part !== COSTUME) continue;
  const expected =
    normal[part].base * (1 - cover[i]) + normal[part].star * cover[i];
  shade[i] = Math.min(1, Math.max(0, (lum[i] / expected) * 0.5));
}

// Inside a star, the drawing's light and shade belongs to the yellow star,
// not to the cloth. If it were kept, a recolored hat would still show pale
// star shapes. So, for every pixel in or near a star, the shading is
// rebuilt from the cloth around it: each such pixel takes the average of
// its neighbours, over and over, until the shading flows smoothly across
// as if the star had never been there. (Painters call this "inpainting".)
{
  const rebuild = new Uint8Array(N);
  const REACH = 3; // how far around each star to rebuild
  for (let i = 0; i < N; i++) {
    if (region[i] !== HAT && region[i] !== COSTUME) continue;
    if (cover[i] > 0) {
      rebuild[i] = 1;
      continue;
    }
    const x = i % W;
    const y = (i / W) | 0;
    search: for (let dy = -REACH; dy <= REACH; dy++) {
      for (let dx = -REACH; dx <= REACH; dx++) {
        const xx = x + dx;
        const yy = y + dy;
        if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue;
        const j = yy * W + xx;
        if (region[j] === region[i] && isStar[j]) {
          rebuild[i] = 1;
          break search;
        }
      }
    }
  }

  // A sensible starting guess: the usual shade of the cloth.
  const todo = [];
  for (let i = 0; i < N; i++) {
    if (!rebuild[i]) continue;
    shade[i] = 0.5;
    todo.push(i);
  }
  // Then smooth it out from the known cloth around it.
  for (let pass = 0; pass < 600; pass++) {
    for (const i of todo) {
      let sum = 0;
      let count = 0;
      for (const j of [i - 1, i + 1, i - W, i + W]) {
        if (j < 0 || j >= N || region[j] !== region[i]) continue;
        sum += shade[j];
        count++;
      }
      if (count) shade[i] = sum / count;
    }
  }
}

/* ---- 7. Crop to the frog and save ---------------------------------------- */
let x0 = W;
let y0 = H;
let x1 = 0;
let y1 = 0;
for (let i = 0; i < N; i++) {
  if (alpha[i] === 0) continue;
  const x = i % W;
  const y = (i / W) | 0;
  x0 = Math.min(x0, x);
  x1 = Math.max(x1, x);
  y0 = Math.min(y0, y);
  y1 = Math.max(y1, y);
}
const PAD = 6;
const left = Math.max(0, x0 - PAD);
const top = Math.max(0, y0 - PAD);
const crop = {
  left,
  top,
  width: Math.min(W, x1 + PAD + 1) - left,
  height: Math.min(H, y1 + PAD + 1) - top,
};

const map = Buffer.alloc(N * 3);
for (let i = 0; i < N; i++) {
  map[i * 3] = region[i] * 60;
  map[i * 3 + 1] = Math.round(shade[i] * 255);
  map[i * 3 + 2] = Math.round(cover[i] * 255);
}

await mkdir(OUT_DIR, { recursive: true });
await sharp(out, { raw: { width: W, height: H, channels: 4 } })
  .extract(crop)
  .png({ compressionLevel: 9 })
  .toFile(`${OUT_DIR}/frog.png`);
await sharp(map, { raw: { width: W, height: H, channels: 3 } })
  .extract(crop)
  .png({ compressionLevel: 9 })
  .toFile(`${OUT_DIR}/frog-map.png`);

console.log(`Saved ${OUT_DIR}/frog.png and ${OUT_DIR}/frog-map.png`);
console.log(
  `Size: ${crop.width} x ${crop.height} pixels (cut from x=${left}, y=${top})`,
);
console.log("Usual brightness of the cloth:", normal);

// Optional previews, to check the result by eye.
if (DEBUG_DIR) {
  const frog = await sharp(out, { raw: { width: W, height: H, channels: 4 } })
    .extract(crop)
    .png()
    .toBuffer();
  await sharp({
    create: {
      width: crop.width,
      height: crop.height,
      channels: 3,
      background: "#2a0f55",
    },
  })
    .composite([{ input: frog }])
    .png()
    .toFile(`${DEBUG_DIR}/cutout-preview.png`);
  await sharp(map, { raw: { width: W, height: H, channels: 3 } })
    .extract(crop)
    .png()
    .toFile(`${DEBUG_DIR}/map-preview.png`);
}
