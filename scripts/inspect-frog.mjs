import sharp from "sharp";
const OUT = process.argv[2];
const { data, info } = await sharp("public/jinx-frog.png").removeAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width, H = info.height, N = W * H;
const lum = new Float32Array(N), hue = new Float32Array(N), sat = new Float32Array(N), val = new Float32Array(N);
for (let i = 0; i < N; i++) {
  const r = data[i * 3] / 255, g = data[i * 3 + 1] / 255, b = data[i * 3 + 2] / 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  let h = 0;
  if (d > 0) { if (mx === r) h = ((g - b) / d) % 6; else if (mx === g) h = (b - r) / d + 2; else h = (r - g) / d + 4; h *= 60; if (h < 0) h += 360; }
  hue[i] = h; sat[i] = mx === 0 ? 0 : d / mx; val[i] = mx; lum[i] = 0.299 * r + 0.587 * g + 0.114 * b;
}
// background flood from borders through bright pixels
const bg = new Uint8Array(N); const stack = [];
const push = (x, y) => { if (x < 0 || y < 0 || x >= W || y >= H) return; const i = y * W + x; if (bg[i] || lum[i] < 0.78) return; bg[i] = 1; stack.push(i); };
for (let x = 0; x < W; x++) { push(x, 0); push(x, H - 1); } for (let y = 0; y < H; y++) { push(0, y); push(W - 1, y); }
while (stack.length) { const i = stack.pop(); const x = i % W, y = (i / W) | 0; push(x + 1, y); push(x - 1, y); push(x, y + 1); push(x, y - 1); }
// classes: 0 bg, 1 ink, 2 green, 3 purple, 4 yellow, 5 other
const cls = new Uint8Array(N);
for (let i = 0; i < N; i++) {
  if (bg[i]) continue;
  const h = hue[i], s = sat[i], v = val[i];
  if (v < 0.2 || (s < 0.3 && v < 0.45)) cls[i] = 1;
  else if (h >= 255 && h <= 325 && s > 0.25) cls[i] = 3;
  else if (h >= 78 && h < 170 && s > 0.22) cls[i] = 2;
  else if (h >= 30 && h < 78 && s > 0.3) cls[i] = 4;
  else cls[i] = 5;
}
const colors = [[40, 40, 60], [0, 0, 0], [0, 200, 0], [200, 0, 255], [255, 220, 0], [255, 0, 0]];
const dbg = Buffer.alloc(N * 3);
for (let i = 0; i < N; i++) { const c = colors[cls[i]]; dbg[i * 3] = c[0]; dbg[i * 3 + 1] = c[1]; dbg[i * 3 + 2] = c[2]; }
await sharp(dbg, { raw: { width: W, height: H, channels: 3 } }).png().toFile(OUT + "/classes.png");
// components for purple and yellow
function comps(c) {
  const seen = new Uint8Array(N), out = [];
  for (let s0 = 0; s0 < N; s0++) {
    if (cls[s0] !== c || seen[s0]) continue;
    const st = [s0]; seen[s0] = 1; let n = 0, x0 = W, y0 = H, x1 = 0, y1 = 0;
    while (st.length) { const i = st.pop(); n++; const x = i % W, y = (i / W) | 0; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
      for (const j of [i + 1, i - 1, i + W, i - W]) { if (j < 0 || j >= N) continue; if (Math.abs((j % W) - x) > 1) continue; if (cls[j] === c && !seen[j]) { seen[j] = 1; st.push(j); } } }
    if (n > 60) out.push({ n, x0, y0, x1, y1 });
  }
  return out.sort((a, b) => b.n - a.n);
}
for (const [name, c] of [["green", 2], ["purple", 3], ["yellow", 4], ["other", 5], ["ink", 1]]) { console.log(name); for (const k of comps(c)) console.log("  ", JSON.stringify(k)); }
