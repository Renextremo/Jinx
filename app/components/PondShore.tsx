import type { CSSProperties } from "react";
import { makeRandom } from "../lib/seeded-random";
import PondLog from "./PondLog";
import { leaf } from "./PondReeds";
import { Stone, type StoneSpot } from "./PondRocks";
import { BushLeaves } from "./PondTrees";

/*
 * PondShore
 * ---------
 * The land all around the water, which is what makes the scene a pond:
 *
 *   FarShore   the bank under the trees, curving down both sides of the
 *              screen, with bushes, stones, reeds, flowers and a fallen log
 *   NearShore  the strip of bank along the bottom, closest to the viewer
 *
 * Both are parts of the big drawing in PondScene.tsx and use its grid
 * (1600 x 1000). To reshape the pond, move the points in SHORE or NEAR_EDGE:
 * the grass along the edge follows by itself.
 */

type Point = [number, number];

/* Short numbers: this drawing is sent along with every page. */
const n = (value: number) => String(Math.round(value * 10) / 10);

/* A smooth line through all the points, as many short steps. */
function smooth(points: Point[], steps = 14): Point[] {
  const line: Point[] = [];
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[Math.max(0, i - 1)];
    const b = points[i];
    const c = points[i + 1];
    const d = points[Math.min(points.length - 1, i + 2)];
    for (let step = 0; step < steps; step++) {
      const t = step / steps;
      const at = (k: 0 | 1) =>
        0.5 *
        (2 * b[k] +
          (c[k] - a[k]) * t +
          (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t +
          (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t);
      line.push([at(0), at(1)]);
    }
  }
  return [...line, points[points.length - 1]];
}
const toPath = (line: Point[]) =>
  `M${line.map(([x, y]) => `${n(x)} ${n(y)}`).join("L")}`;

/* The edge of the water, from the left rock, along the trees, to the right
   rock. */
const SHORE = smooth([
  [-40, 752],
  [22, 690],
  [74, 628],
  [150, 590],
  [214, 552],
  [300, 538],
  [392, 513],
  [505, 509],
  [620, 494],
  [760, 497],
  [880, 490],
  [1010, 499],
  [1130, 493],
  [1250, 503],
  [1345, 526],
  [1420, 538],
  [1480, 574],
  [1548, 606],
  [1588, 664],
  [1640, 738],
]);
const NEAR_EDGE = smooth([
  [-40, 946],
  [180, 962],
  [400, 962],
  [560, 976],
  [720, 972],
  [880, 981],
  [1040, 973],
  [1210, 966],
  [1400, 962],
  [1640, 944],
]);

/* Things far away are small, things close by are big. */
const sizeAt = (y: number) => 0.42 + Math.max(0, y - 490) / 260;

const shorePath = toPath(SHORE);
const LAND = `${shorePath}V446C1500 452 1380 444 1240 450S960 443 800 449S520 443 360 450S120 445 -40 450Z`;

/* ---- Grass ----------------------------------------------------------------- */
const GRASS = ["#16382f", "#1f4f3c", "#2b6749", "#5b9a68"];

/* Drawn relative to its own foot, which keeps the numbers short. */
function blade(x: number, y: number, h: number, lean: number, w: number) {
  const p = (...values: number[]) =>
    values.map(n).join(" ").replace(/ -/g, "-");
  return `M${p(x - w, y)}q${p(w * 0.7 + lean * 0.3, -h * 0.55, w + lean, -h)} ${p(w * 0.5 - lean * 0.65, h * 0.5, w - lean, h)}z`;
}

/* Short grass all along an edge, as one path per shade of green. Some
   blades also get a thin edge in the brightest one. */
function fringe(
  line: Point[],
  seed: number,
  perStep: number,
  size: (y: number) => number,
  onLand = false,
) {
  const random = makeRandom(seed);
  const shades = ["", "", "", ""];
  for (let i = 1; i < line.length; i++) {
    const [ax, ay] = line[i - 1];
    const [bx, by] = line[i];
    // Thick in some places, thin in others.
    const thick = 0.35 + 0.65 * Math.abs(Math.sin(i * 0.37 + seed));
    for (let k = 0; k < perStep; k++) {
      if (random() > thick) continue;
      const t = random();
      const s = size(ay);
      // Where the edge is steep, step back onto the land.
      const long = Math.hypot(bx - ax, by - ay) || 1;
      const back = onLand ? 5 * s : 0;
      const x = ax + (bx - ax) * t + ((by - ay) / long) * back;
      const y = ay + (by - ay) * t - ((bx - ax) / long) * back * 0.5;
      const tall = random() < 0.12 ? 1.8 : 1;
      const shade = Math.floor(random() * 3);
      const foot = y + random() * (onLand ? 2 : 5) * s;
      const h = (11 + random() * 17) * s * tall;
      const lean = (random() - 0.5) * 18 * s;
      const w = (1.5 + random() * 1.5) * s;
      shades[shade] += blade(x, foot, h, lean, w);
      if (shade > 0 && k % 2)
        shades[3] += blade(x - w * 0.5, foot, h * 0.94, lean, w * 0.32);
    }
  }
  return shades;
}
const SHORE_FRINGE = fringe(SHORE, 61, 5, sizeAt, true);
const NEAR_FRINGE = fringe(NEAR_EDGE, 67, 7, () => 1.35);

/* A second, lower row in front of the stones, so they sit in the grass. */
const NEAR_FRONT = fringe(
  NEAR_EDGE.map(([x, y]): Point => [x, y + 38]),
  73,
  5,
  () => 1.15,
);

/* Pebbles in the bare earth of the bank. */
const PEBBLES = (() => {
  const random = makeRandom(77);
  const colors = { dark: "", light: "" };
  for (const [x, y] of SHORE.slice(4, -4)) {
    if (random() < 0.66) continue;
    const s = sizeAt(y);
    const r = (0.8 + random() ** 3 * 4.5) * s;
    const down = random() * 3;
    const at = (top: number) =>
      `M${n(x - r)} ${n(top)}a${n(r)} ${n(r * 0.6)} 0 1 1 ${n(r * 2)} 0a${n(r)} ${n(r * 0.6)} 0 1 1 ${n(-r * 2)} 0`;
    colors.dark += at(y + 5.8 + down);
    colors.light += at(y + 5 + down);
  }
  return colors;
})();

/* Little tufts scattered over the land, so it isn't one flat color. */
const TUFTS = (() => {
  const random = makeRandom(71);
  const shades = ["", "", ""];
  for (let i = 0; i < 420; i++) {
    const [x, edge] = SHORE[Math.floor(random() * SHORE.length)];
    const y = 462 + random() * (edge - 468);
    const s = sizeAt(y);
    const shade = Math.floor(random() * 3);
    for (const lean of [-6, 0, 5])
      shades[shade] += blade(
        x + lean * s * 0.5,
        y,
        (8 + random() * 8) * s,
        lean * s,
        1.3 * s,
      );
  }
  return shades;
})();

function GrassPaths({ shades }: { shades: string[] }) {
  return shades.map((d, index) => (
    <path key={index} d={d} fill={GRASS[index]} />
  ));
}

/* ---- Shrubs ------------------------------------------------------------------ */
const SHRUBS = [
  { x: 36, y: 610, s: 1.25, seed: 3 },
  { x: 168, y: 548, s: 0.95, seed: 8 },
  { x: 262, y: 508, s: 0.7, seed: 5 },
  { x: 452, y: 486, s: 0.6, seed: 12 },
  { x: 566, y: 478, s: 0.42, seed: 17 },
  { x: 700, y: 476, s: 0.46, seed: 21 },
  { x: 946, y: 476, s: 0.42, seed: 26 },
  { x: 1088, y: 477, s: 0.55, seed: 30 },
  { x: 1300, y: 490, s: 0.72, seed: 34 },
  { x: 1446, y: 524, s: 0.95, seed: 39 },
  { x: 1566, y: 582, s: 1.3, seed: 44 },
];

/* Bunches of leaves (see PondTrees.tsx) with grass at their foot. Most
   bushes also carry berries or tiny white blossoms. */
function Shrub({ x, y, s, seed }: (typeof SHRUBS)[number]) {
  const random = makeRandom(seed);
  const berries = seed % 2 === 1;
  const dots = Array.from({ length: seed % 3 ? 11 : 0 }, () => {
    const x = (random() - 0.5) * 84;
    const y = -10 - random() * (36 - Math.abs(x) * 0.5);
    return [x, y, 1.5 + random() * 0.7];
  });
  const foot = ["", "", ""];
  for (let i = 0; i < 26; i++)
    foot[Math.floor(random() * 3)] += blade(
      (random() - 0.5) * 108,
      3 + random() * 4,
      7 + random() * 11,
      (random() - 0.5) * 9,
      1.5,
    );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="3" rx="60" ry="8" fill="#06120f" opacity="0.45" />
      <BushLeaves seed={seed} />
      {dots.map(([dx, dy, r], index) => (
        <g key={index}>
          <circle
            cx={n(dx)}
            cy={n(dy)}
            r={n(r)}
            fill={berries ? "#c8406f" : "#efe6ff"}
            stroke="#0c1a1a"
            strokeWidth="0.6"
          />
          <circle
            cx={n(berries ? dx - r * 0.3 : dx)}
            cy={n(berries ? dy - r * 0.3 : dy)}
            r={n(r * 0.35)}
            fill={berries ? "#ffb3cb" : "#ffd95c"}
          />
        </g>
      ))}
      <GrassPaths shades={foot} />
    </g>
  );
}

/* ---- Stones ------------------------------------------------------------------ */
/* x, y = the middle of its bottom edge. */
const SHORE_STONES: StoneSpot[] = [
  { x: 742, y: 503, w: 34, h: 15, seed: 4, moss: true },
  { x: 770, y: 505, w: 18, h: 8, seed: 9 },
  { x: 606, y: 503, w: 20, h: 9, seed: 14 },
  { x: 900, y: 498, w: 22, h: 10, seed: 19, moss: true },
  { x: 1052, y: 505, w: 30, h: 13, seed: 23 },
  { x: 1076, y: 507, w: 16, h: 7, seed: 28 },
  { x: 500, y: 518, w: 42, h: 21, seed: 33, moss: true },
  { x: 533, y: 519, w: 22, h: 10, seed: 37 },
  { x: 1262, y: 513, w: 46, h: 23, seed: 42, moss: true },
  { x: 1296, y: 521, w: 24, h: 11, seed: 46 },
  { x: 222, y: 563, w: 66, h: 34, seed: 51, moss: true },
  { x: 178, y: 588, w: 34, h: 15, seed: 56 },
  { x: 1424, y: 550, w: 62, h: 34, seed: 62, moss: true },
  { x: 1466, y: 574, w: 36, h: 16, seed: 66 },
  { x: 86, y: 640, w: 78, h: 40, seed: 70, moss: true },
  { x: 1536, y: 614, w: 74, h: 40, seed: 75, moss: true },
];
const NEAR_STONES: StoneSpot[] = [
  { x: 476, y: 988, w: 62, h: 34, seed: 81, moss: true, dry: true },
  { x: 520, y: 993, w: 32, h: 16, seed: 84, dry: true },
  { x: 852, y: 995, w: 48, h: 25, seed: 88, dry: true },
  { x: 888, y: 998, w: 26, h: 13, seed: 93, dry: true },
  { x: 1136, y: 990, w: 66, h: 36, seed: 97, moss: true, dry: true },
  { x: 1094, y: 995, w: 30, h: 16, seed: 102, dry: true },
];
/* A few up on the far bank, in the grass. */
const LAND_STONES: StoneSpot[] = [
  { x: 350, y: 486, w: 34, h: 17, seed: 107, moss: true, dry: true },
  { x: 796, y: 476, w: 22, h: 10, seed: 111, dry: true },
  { x: 1204, y: 479, w: 28, h: 14, seed: 116, dry: true },
  { x: 1228, y: 482, w: 15, h: 7, seed: 120, dry: true },
  { x: 1380, y: 494, w: 36, h: 18, seed: 125, moss: true, dry: true },
  { x: 108, y: 544, w: 46, h: 24, seed: 129, moss: true, dry: true },
];

/* ---- Tall grass and cattails at the water's edge ------------------------------- */
const REED_BEDS = [
  { x: 120, y: 612, s: 0.95, count: 11, tails: 2, seed: 7 },
  { x: 408, y: 519, s: 0.62, count: 10, tails: 2, seed: 13 },
  { x: 662, y: 502, s: 0.42, count: 9, tails: 1, seed: 18 },
  { x: 836, y: 499, s: 0.36, count: 7, tails: 0, seed: 24 },
  { x: 988, y: 504, s: 0.44, count: 10, tails: 2, seed: 29 },
  { x: 1186, y: 503, s: 0.5, count: 8, tails: 1, seed: 36 },
  { x: 1372, y: 538, s: 0.74, count: 11, tails: 2, seed: 43 },
  { x: 1508, y: 596, s: 0.95, count: 11, tails: 1, seed: 48 },
];

/* Folded leaves and cattails, like the big ones in PondReeds.tsx. */
function ReedBed({ x, y, s, count, tails, seed }: (typeof REED_BEDS)[number]) {
  const random = makeRandom(seed);
  const leaves = Array.from({ length: count + 3 }, (_, i) =>
    leaf({
      x: ((i + random()) / (count + 3) - 0.5) * 66,
      y: random() * 6,
      h: 50 + random() * 60,
      lean: (random() - 0.5) * 44,
      w: 2.4 + random() * 1.8,
      bent: random() < 0.25,
    }),
  );
  const join = (part: "whole" | "shade" | "light") =>
    leaves.map((one) => one[part]).join("");
  const stalks = Array.from({ length: tails }, (_, i) => ({
    x: (i === 0 ? -12 : 15) + random() * 6,
    h: 92 + random() * 22,
    lean: (random() - 0.5) * 16,
  }));
  const plants = (
    <>
      {stalks.map((stalk) => {
        const d = `M${n(stalk.x)} 0Q${n(stalk.x)} ${n(-stalk.h * 0.5)} ${n(stalk.x + stalk.lean)} ${n(-stalk.h)}`;
        return (
          <g key={stalk.x} fill="none">
            <path d={d} stroke="#0a211d" strokeWidth="3.4" />
            <path d={d} stroke="#3d7a50" strokeWidth="2" />
            <use
              href="#pond-cattail"
              transform={`translate(${n(stalk.x + stalk.lean)} ${n(-stalk.h)}) rotate(${n(stalk.lean * 0.9)}) scale(.42)`}
            />
          </g>
        );
      })}
      <path
        d={join("whole")}
        fill="url(#pond-reed-shore)"
        stroke="#0a211d"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
      <path d={join("shade")} fill="#06201d" opacity="0.36" />
      <path
        d={join("light")}
        fill="none"
        stroke="#c4f0bd"
        strokeWidth="0.8"
        opacity="0.35"
      />
    </>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g transform="scale(1 -0.5)" opacity="0.28">
        <use href={`#pond-reeds-${seed}`} />
      </g>
      <g
        className="pond-sway is-slow"
        style={
          {
            "--delay": `${(seed % 7) * 0.5}s`,
            transformOrigin: "0 0",
          } as CSSProperties
        }
      >
        <g id={`pond-reeds-${seed}`}>{plants}</g>
      </g>
      <path
        d="M-42 2Q0 12 42 2"
        stroke="#b9a5f0"
        strokeOpacity="0.28"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
}

/* ---- Flowers ------------------------------------------------------------------- */
const PETALS = ["#f3a6d0", "#e6dcff", "#b99cf5"];
function makeFlowers(
  line: Point[],
  seed: number,
  spots: number,
  size: (y: number) => number,
) {
  const random = makeRandom(seed);
  return Array.from({ length: spots }, () => {
    const [x, y] = line[Math.floor(random() * line.length)];
    const color = PETALS[Math.floor(random() * PETALS.length)];
    // They grow in little groups of one color.
    return Array.from({ length: 2 + Math.floor(random() * 4) }, () => {
      const s = size(y) * (0.75 + random() * 0.4);
      return {
        x: x + (random() - 0.5) * 46 * s,
        y: y - (3 + random() * 14) * s,
        s,
        color,
      };
    });
  }).flat();
}
/* How far down the land goes at this x. */
const shoreY = (x: number) =>
  SHORE.reduce((best, point) =>
    Math.abs(point[0] - x) < Math.abs(best[0] - x) ? point : best,
  )[1];
const SHORE_FLOWERS = makeFlowers(SHORE, 83, 30, sizeAt)
  .map((flower) => ({ ...flower, y: flower.y - 6 * flower.s }))
  .filter(({ x, y, s }) => y + 14 * s < shoreY(x));
const NEAR_FLOWERS = makeFlowers(NEAR_EDGE.slice(30, -30), 89, 7, () => 1.2);

/* The flower itself is drawn once (in FarShore) and reused. */
function FlowerShape() {
  return (
    <g id="pond-flower">
      <path
        d="M0 0Q1.4 6 0 13"
        stroke="#2b6749"
        strokeWidth="1.2"
        fill="none"
      />
      <path
        d="M0.6 9Q4 8.4 5.6 4.6Q1.8 4.8 0.6 9M0.5 11.5Q-3.2 10.4 -4.4 7Q-0.6 7.4 0.5 11.5"
        fill="#3c8458"
      />
      {/* Five petals, each with a fold */}
      {[0, 72, 144, 216, 288].map((turn) => (
        <g key={turn} transform={`rotate(${turn})`}>
          <path
            d="M0 -0.6C-2.8 -2 -2.6 -5.4 -0.7 -5.7Q0 -5.2 0.7 -5.7C2.6 -5.4 2.8 -2 0 -0.6Z"
            stroke="#2a1440"
            strokeWidth="0.45"
            strokeOpacity="0.5"
          />
          <path
            d="M0 -1.5V-3.9"
            stroke="#6d3f96"
            strokeWidth="0.5"
            strokeOpacity="0.55"
            strokeLinecap="round"
          />
        </g>
      ))}
      <circle r="1.5" fill="#ffd95c" stroke="#b8741c" strokeWidth="0.4" />
      <circle cx="-0.4" cy="-0.4" r="0.5" fill="#fff6c9" />
    </g>
  );
}
function Flowers({ flowers }: { flowers: typeof SHORE_FLOWERS }) {
  return flowers.map(({ x, y, s, color }, index) => (
    <use
      key={index}
      href="#pond-flower"
      transform={`translate(${n(x)} ${n(y)}) scale(${n(s)})`}
      fill={color}
    />
  ));
}

/* ---- The two shores ----------------------------------------------------------------- */
export function FarShore() {
  return (
    <g className="pond-far-shore">
      <defs>
        {/* Misty and purple far away, greener close by */}
        <linearGradient
          id="pond-land"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="446"
          x2="0"
          y2="740"
        >
          <stop offset="0" stopColor="#22274f" />
          <stop offset="0.16" stopColor="#1d3d42" />
          <stop offset="0.5" stopColor="#1c4636" />
          <stop offset="1" stopColor="#143427" />
        </linearGradient>
        <linearGradient
          id="pond-reed-shore"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="-105"
          x2="0"
          y2="5"
        >
          <stop offset="0" stopColor="#8cbf7c" />
          <stop offset="0.5" stopColor="#35795a" />
          <stop offset="1" stopColor="#14403a" />
        </linearGradient>
        <FlowerShape />
        <clipPath id="pond-land-clip">
          <path d={LAND} />
        </clipPath>
      </defs>
      {/* The bank's dark reflection, then its bare earth edge, then the land */}
      <path
        d={LAND}
        transform="translate(0 30)"
        fill="#0a0a20"
        opacity="0.55"
        filter="url(#pond-blur-reflect)"
      />
      <path
        d={shorePath}
        transform="translate(0 11)"
        stroke="#b9a5f0"
        strokeOpacity="0.3"
        strokeWidth="2"
        fill="none"
      />
      <path d={LAND} transform="translate(0 9)" fill="#1b1226" />
      <path d={LAND} transform="translate(0 4)" fill="#33223a" />
      <path d={PEBBLES.dark} fill="#120a1c" />
      <path d={PEBBLES.light} fill="#6b5a80" />
      <path d={LAND} fill="url(#pond-land)" />
      {/* Gentle mounds, and the shade under the trees */}
      <g clipPath="url(#pond-land-clip)">
        <path
          d="M-40 520Q120 470 330 500T640 480T980 486T1290 478T1640 520V560H-40Z"
          fill="#2c6a50"
          opacity="0.22"
        />
        <path
          d="M-40 610Q90 540 230 545T420 500V760H-40ZM1640 590Q1540 530 1420 525T1270 498V760H1640Z"
          fill="#2f7052"
          opacity="0.2"
        />
        <path
          d="M-40 440H1640V462Q1500 470 1380 461T1120 463T820 458T520 464T240 461T-40 468Z"
          fill="#120a2c"
          opacity="0.45"
        />
      </g>
      <GrassPaths shades={TUFTS} />
      {LAND_STONES.map((stone) => (
        <Stone key={stone.x} {...stone} />
      ))}
      {SHRUBS.map((shrub) => (
        <Shrub key={shrub.x} {...shrub} />
      ))}
      <GrassPaths shades={SHORE_FRINGE} />
      <Flowers flowers={SHORE_FLOWERS} />
      <PondLog />
      {REED_BEDS.map((bed) => (
        <ReedBed key={bed.x} {...bed} />
      ))}
      {SHORE_STONES.map((stone) => (
        <Stone key={stone.x} {...stone} />
      ))}
    </g>
  );
}

export function NearShore() {
  const edge = toPath(NEAR_EDGE);
  return (
    <g className="pond-near-shore">
      <defs>
        <linearGradient
          id="pond-near-land"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="945"
          x2="0"
          y2="1000"
        >
          <stop offset="0" stopColor="#1f4f3a" />
          <stop offset="1" stopColor="#0a1d16" />
        </linearGradient>
      </defs>
      <path
        d={edge}
        transform="translate(0 -4)"
        stroke="#b9a5f0"
        strokeOpacity="0.22"
        strokeWidth="1.6"
        fill="none"
      />
      {/* Behind the bank, so it hides where the blades are cut off */}
      <GrassPaths shades={NEAR_FRINGE} />
      <path d={`${edge}V1020H-40Z`} fill="url(#pond-near-land)" />
      <Flowers flowers={NEAR_FLOWERS} />
      {NEAR_STONES.map((stone) => (
        <Stone key={stone.x} {...stone} />
      ))}
      <GrassPaths shades={NEAR_FRONT} />
    </g>
  );
}
