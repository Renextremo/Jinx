/*
 * prepare-modes.mjs
 * -----------------
 * Draws the home screen's CASUAL / RANKED lily pads and re-shades the lotus
 * in flat cartoon colors, like the title letters. Run it from the project:
 *
 *   node scripts/prepare-modes.mjs
 *
 * Writes casual-lily.png, ranked-lily.png and lotus-toon.png in public/modes.
 * The older casual.png, ranked.png and lotus.png are left alone.
 */
import sharp from "sharp";

const DIR = "public/modes/";
const W = 520;
const H = 509;
const CX = 273;
const CY = 255;
const HUB = [246, 250]; // where the notch ends and the veins start

/* A repeatable "random" number, so every run draws the same pad. */
function random(seed) {
  let n = seed;
  return () => ((n = (n * 16807) % 2147483647) - 1) / 2147483646;
}

/* The point on a wobbly ring: `size` 1 is the pad's edge, 0 its middle. */
function ring(angle, size, wobble, seed) {
  const bump =
    Math.sin(angle * 3 + seed) * 0.5 +
    Math.sin(angle * 5 + seed * 2.3) * 0.3 +
    Math.sin(angle * 9 + seed * 1.7) * 0.2;
  const r = size * (1 + bump * wobble);
  // Rings close in on the hub, not on the exact middle.
  const pull = (1 - size) ** 2;
  const x = CX * (1 - pull) + HUB[0] * pull;
  const y = CY * (1 - pull) + HUB[1] * pull;
  return [x + Math.cos(angle) * 236 * r, y + Math.sin(angle) * 228 * r];
}
const blob = (size, wobble, seed) => {
  const pts = [];
  for (let i = 0; i < 180; i++)
    pts.push(ring((i / 180) * Math.PI * 2, size, wobble, seed));
  return "M" + pts.map((p) => p.map((n) => n.toFixed(1)).join(" ")).join("L") + "Z";
};

function pad(c, { seed, lightX }) {
  const rand = random(seed * 991);
  // The outline: once around the edge, then in to the hub along the notch.
  const edge = [];
  const open = 0.19;
  for (let i = 0; i <= 160; i++) {
    const a = -Math.PI + open + (i / 160) * (Math.PI * 2 - open * 2);
    edge.push(ring(a, 1, 0.012, seed));
  }
  const last = edge[edge.length - 1];
  const first = edge[0];
  const leaf =
    "M" + edge.map((p) => p.map((n) => n.toFixed(1)).join(" ")).join("L") +
    `Q${last[0] + 95} ${last[1] - 22} ${HUB[0] - 18} ${HUB[1]}` +
    `Q${first[0] + 95} ${first[1] + 18} ${first[0]} ${first[1]}Z`;

  // Veins: long tapered lines that bend a little, from the hub to the rim.
  let veins = "";
  const COUNT = 9;
  for (let i = 0; i < COUNT; i++) {
    const a = -Math.PI + 0.55 + (i / (COUNT - 1)) * (Math.PI * 2 - 1.1);
    const main = i === (COUNT - 1) / 2;
    const w = main ? 8 : 5;
    const bend = main ? 0.03 : 0.16 * Math.sign(a) * (0.6 + rand() * 0.6);
    const [x2, y2] = ring(a, main ? 0.9 : 0.8 + rand() * 0.1, 0, 0);
    const [mx, my] = ring(a - bend, 0.5, 0, 0);
    const nx = -Math.sin(a) * w;
    const ny = Math.cos(a) * w;
    veins +=
      `M${HUB[0] + nx} ${HUB[1] + ny}Q${mx + nx / 2} ${my + ny / 2} ${x2} ${y2}` +
      `Q${mx - nx / 2} ${my - ny / 2} ${HUB[0] - nx} ${HUB[1] - ny}Z`;
  }

  let specks = "";
  for (let i = 0; i < 14; i++) {
    const [x, y] = ring(rand() * Math.PI * 2, 0.35 + rand() * 0.55, 0, 0);
    const r = 1.8 + rand() * 2.8;
    specks += `<ellipse cx="${x}" cy="${y}" rx="${r * 1.2}" ry="${r}"/>`;
  }
  // Dew drops, in the same spots as on the first pads.
  const drops = [
    [118, 134, 27], [302, 60, 15], [464, 168, 14], [293, 452, 16],
    [312, 130, 9], [379, 384, 7], [76, 330, 8], [232, 65, 6], [438, 204, 6],
  ]
    .map(([x, y, r]) => {
      const glint = `<circle cx="${x + (lightX * r) / 3}" cy="${y - r / 3}" r="${r * 0.28}" fill="#fff"/>`;
      return `<circle cx="${x}" cy="${y}" r="${r}" fill="${c.drop}"/>${r > 8 ? glint : ""}`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <clipPath id="face"><path d="${blob(0.915, 0.035, seed + 1)}"/></clipPath>
  <clipPath id="leaf"><path d="${leaf}"/></clipPath>
  <mask id="lit"><rect width="520" height="509" fill="#fff"/><path d="${blob(0.915, 0.035, seed + 1)}" transform="translate(${-lightX * 13} 15)" fill="#000"/></mask>
  <mask id="edge"><rect width="520" height="509" fill="#fff"/><path d="${blob(0.985, 0.01, seed)}" transform="translate(${-lightX * 8} 9)" fill="#000"/></mask>
  <mask id="dim"><rect width="520" height="509" fill="#fff"/><path d="${blob(1, 0.01, seed)}" transform="translate(${lightX * 14} -26)" fill="#000"/></mask>
  <g clip-path="url(#leaf)">
    <rect width="520" height="509" fill="${c.rim}"/>
    <rect width="520" height="509" fill="${c.rimLight}" mask="url(#edge)"/>
    <path d="${blob(0.915, 0.035, seed + 1)}" fill="${c.outer}"/>
    <path d="${blob(0.83, 0.07, seed + 2)}" fill="${c.main}"/>
    <path d="${veins}" fill="${c.vein}"/>
    <path d="${blob(0.07, 0.2, seed + 4)}" fill="${c.hub}"/>
    <g fill="${c.speck}">${specks}</g>
    <rect width="520" height="509" fill="${c.shade}" mask="url(#dim)"/>
    <g clip-path="url(#face)"><rect width="520" height="509" fill="${c.light}" mask="url(#lit)"/></g>
    ${drops}
  </g>
  <path d="${leaf}" fill="none" stroke="#050208" stroke-width="10" stroke-linejoin="round"/>
</svg>`;
}

const GREEN = {
  rim: "#74406b", rimLight: "#a8689a", outer: "#6f9420", main: "#86b022",
  vein: "#b4d440", hub: "#eebd35", speck: "#5b4a24a0",
  shade: "#2c145566", light: "#e4ff8a70", drop: "#d3f07a",
};
const ORANGE = {
  rim: "#d81f45", rimLight: "#ff6b7d", outer: "#f4482a", main: "#ff6d1f",
  vein: "#ffb23a", hub: "#ffdf5a", speck: "#8c1626a0",
  shade: "#4a0a5566", light: "#ffd0a070", drop: "#ffb98a",
};

/* The lotus keeps its outlines and its middle. Each petal is found as one
   closed area and filled again with flat steps of color. */
async function lotus() {
  const K = 6; // work this much bigger, for smooth edges
  const file = sharp(DIR + "lotus.png");
  const { width: w0, height: h0 } = await file.metadata();
  const w = w0 * K;
  const h = h0 * K;
  const { data } = await file
    .ensureAlpha()
    .resize(w, h, { kernel: "cubic" })
    .raw()
    .toBuffer({ resolveWithObject: true });
  const cx = 130 * K;
  const cy = 125.5 * K;
  const R = 33.5 * K;
  const isPetal = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) {
    const x = i % w;
    const y = (i / w) | 0;
    const bright = Math.max(data[i * 4], data[i * 4 + 1], data[i * 4 + 2]);
    if (data[i * 4 + 3] > 128 && bright > 110 && Math.hypot(x - cx, y - cy) > R)
      isPetal[i] = 1;
  }
  const label = new Int32Array(w * h);
  const petals = [null];
  for (let s = 0; s < w * h; s++) {
    if (!isPetal[s] || label[s]) continue;
    const id = petals.length;
    const stack = [s];
    label[s] = id;
    let far = 0;
    let near = 1e9;
    let tip = [0, 0];
    let size = 0;
    while (stack.length) {
      const i = stack.pop();
      size++;
      const dx = (i % w) - cx;
      const dy = ((i / w) | 0) - cy;
      const d = Math.hypot(dx, dy);
      if (d > far) [far, tip] = [d, [dx, dy]];
      near = Math.min(near, d);
      for (const j of [i - 1, i + 1, i - w, i + w])
        if (isPetal[j] && !label[j]) {
          label[j] = id;
          stack.push(j);
        }
    }
    petals.push({ far, near, size, ux: tip[0] / far, uy: tip[1] / far });
  }
  console.log("petals", petals.slice(1).map((p) => p.size));

  const hex = (s) => [1, 3, 5].map((k) => parseInt(s.slice(k, k + 2), 16));
  const [BASE, MID, TIP, GLOSS] = ["#f3b4ee", "#e77fdc", "#c93fc0", "#ffe6fb"].map(hex);
  const SHADE = hex("#7a34c4");
  const out = Buffer.from(data);
  const inside = (id, x, y) => label[Math.round(y) * w + Math.round(x)] === id;
  for (let i = 0; i < w * h; i++) {
    const x = i % w;
    const y = (i / w) | 0;
    const id = label[i];
    const inMiddle = Math.hypot(x - cx, y - cy) <= R;
    let color;
    if (id) {
      const p = petals[id];
      const along = (x - cx) * p.ux + (y - cy) * p.uy;
      const side = Math.abs((x - cx) * p.uy - (y - cy) * p.ux) / K;
      // 0 where the petal starts, 1 at its tip; the steps curve like a leaf
      const t = (along - p.near) / (p.far - p.near) + (side / 17) ** 2 * 0.22;
      color = t > 0.8 ? TIP : t > 0.52 ? MID : BASE;
      const shaded = !inside(id, x + 5 * K, y + 7 * K);
      const glossy = !inside(id, x - 3.5 * K, y - 4.5 * K) && inside(id, x - 1.6 * K, y - 2 * K);
      if (shaded) color = color.map((v, k) => v * 0.55 + SHADE[k] * 0.45);
      else if (glossy) color = GLOSS;
    } else if (inMiddle) {
      color = [data[i * 4], data[i * 4 + 1], data[i * 4 + 2]];
      if (Math.hypot(x - cx + 3 * K, y - cy + 5 * K) > R * 0.93)
        color = [color[0] * 0.72, color[1] * 0.5, color[2] * 0.6 + 40];
    } else color = [5, 2, 8];
    out[i * 4] = color[0];
    out[i * 4 + 1] = color[1];
    out[i * 4 + 2] = color[2];
  }
  await sharp(out, { raw: { width: w, height: h, channels: 4 } })
    .resize(w0 * 2, h0 * 2)
    .png({ compressionLevel: 9 })
    .toFile(DIR + "lotus-toon.png");
}

// The RANKED picture is mirrored on the page, so its light comes from the
// other side here and ends up matching.
const draw = (name, svg) =>
  sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(DIR + name);
await draw("casual-lily.png", pad(GREEN, { seed: 3, lightX: -1 }));
await draw("ranked-lily.png", pad(ORANGE, { seed: 8, lightX: 1 }));
await lotus();
