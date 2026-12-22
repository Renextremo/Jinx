import { makeRandom } from "./seeded-random";

/*
 * The shape of a lily pad, used by the pads in the pond (PondPads.tsx) and
 * by the leaf pads frogs stand on (pad-designs.tsx), so they all match.
 */
type Point = [number, number];
export const n = (value: number) => String(Math.round(value * 100) / 100);
const p = ([x, y]: Point) => `${n(x)} ${n(y)}`;

/* A soft curve through every point. */
function curve(points: Point[]) {
  let d = "";
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[Math.max(0, i - 1)];
    const b = points[i];
    const c = points[i + 1];
    const e = points[Math.min(points.length - 1, i + 2)];
    d += `C${p([b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6])} ${p([c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6])} ${p(c)}`;
  }
  return d;
}

/* Everything needed to draw one leaf of radius r. `flat` is how flat it looks
   from the side, `cleft` where its cut points (in degrees), and `seed` picks
   its own little irregularities. */
export function makeLeaf({
  r,
  flat,
  cleft,
  seed,
}: {
  r: number;
  flat: number;
  cleft: number;
  seed: number;
}) {
  const random = makeRandom(seed);
  const wave = [random() * 6.3, random() * 6.3];
  /* A point on the leaf: how far out (0 to 1) and in which direction. */
  const at = (far: number, degrees: number): Point => {
    const t = (degrees * Math.PI) / 180;
    const wavy =
      1 +
      far *
        (0.016 * Math.sin(3 * t + wave[0]) + 0.011 * Math.sin(7 * t + wave[1]));
    return [Math.cos(t) * r * far * wavy, Math.sin(t) * r * flat * far * wavy];
  };

  // The outline: all around, with round corners at the cleft.
  const open = 11;
  const edge: Point[] = [
    at(0.8, cleft + open * 0.75),
    at(0.95, cleft + open * 0.95),
  ];
  for (let i = 0; i <= 26; i++)
    edge.push(at(1, cleft + open + 7 + ((346 - open * 2) * i) / 26));
  edge.push(at(0.95, cleft - open * 0.95), at(0.8, cleft - open * 0.75));
  const middle = at(0.1, cleft);
  const outline = `M${p(middle)}Q${p(at(0.45, cleft + open * 0.35))} ${p(edge[0])}${curve(edge)}Q${p(at(0.45, cleft - open * 0.35))} ${p(middle)}Z`;

  // Veins fan out from the middle and split in two near the edge. Beside
  // each one the leaf folds down a little: the folds are darker wedges.
  const count = r > 90 ? 17 : r > 50 ? 13 : r > 32 ? 11 : 9;
  const gap = (360 - open * 2) / count;
  let veins = "";
  let forks = "";
  let folds = "";
  for (let i = 0; i < count; i++) {
    const angle = cleft + open + gap * (i + 0.5) + (random() - 0.5) * 5;
    const bend = (random() - 0.5) * 7;
    const wide = 1.3; // degrees, so veins are thicker in the middle
    veins += `M${p(at(0.035, angle - 75))}Q${p(at(0.5, angle + bend - wide))} ${p(at(0.93, angle))}Q${p(at(0.5, angle + bend + wide))} ${p(at(0.035, angle + 75))}Z`;
    const split = at(0.6 + random() * 0.08, angle + bend * 0.7);
    for (const side of [-1, 1])
      forks += `M${p(split)}Q${p(at(0.8, angle + side * gap * 0.16))} ${p(at(0.94, angle + side * gap * 0.33))}`;
    folds += `M0 0Q${p(at(0.5, angle + bend))} ${p(at(1.05, angle))}L${p(at(1.05, angle + gap * 0.42))}Z`;
  }
  const drops = Array.from({ length: r > 50 ? 5 : r > 32 ? 3 : 1 }, () => {
    const [dx, dy] = at(0.35 + random() * 0.45, cleft + 40 + random() * 280);
    return {
      x: dx,
      y: dy,
      s: (1.5 + random() * 1.7) * Math.min(1, 0.35 + r / 90),
    };
  });
  return { outline, veins, forks, folds, drops };
}
