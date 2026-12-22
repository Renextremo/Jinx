import { makeRandom } from "../lib/seeded-random";

/*
 * PondRocks
 * ---------
 * The big mossy rocks in the two bottom corners, in front of the reeds.
 * Part of the big drawing in PondScene.tsx (1600 x 1000).
 *
 * A rock is a smooth, round outline lit from the top left. On it lie ledges
 * (a bright worn edge with shade under it), cracks, pits and lichen. The
 * moss is made of many little furry cushions, the same greens as the reeds.
 * A few cushions are drawn once and reused, so the page stays small.
 *
 * To reshape a rock, move the points of `outline`. `moss` is the line its
 * moss grows on.
 */
type Point = [number, number];
type Rock = {
  id: string;
  seed: number;
  outline: Point[];
  light: { x: number; y: number; r: number }; // where the moon hits it
  ledges: { line: Point[]; deep: number }[];
  cracks: { line: Point[]; w: number }[];
  moss: Point[];
  mossDepth: number;
  cushion: number; // size of one moss cushion
  patches: { x: number; y: number; size: number }[];
  lichen: { x: number; y: number; r: number }[];
  texture: { x: number; y: number; w: number; h: number; count: number };
};

const ROCKS: Rock[] = [
  // Left corner: the big one, then a smaller one leaning on it
  {
    id: "left",
    seed: 41,
    outline: [
      [-40, 776],
      [10, 756],
      [62, 743],
      [118, 742],
      [172, 748],
      [218, 765],
      [256, 793],
      [290, 820],
      [309, 856],
      [329, 892],
      [343, 934],
      [350, 980],
      [354, 1030],
    ],
    light: { x: 92, y: 792, r: 285 },
    ledges: [
      {
        line: [
          [-40, 864],
          [14, 862],
          [40, 867],
          [78, 857],
          [96, 849],
          [138, 851],
          [158, 859],
          [198, 856],
          [222, 850],
        ],
        deep: 58,
      },
      {
        line: [
          [222, 852],
          [234, 840],
          [258, 836],
          [282, 841],
          [302, 837],
        ],
        deep: 40,
      },
      {
        line: [
          [132, 922],
          [160, 920],
          [176, 911],
          [214, 908],
          [232, 915],
          [268, 912],
          [290, 903],
        ],
        deep: 46,
      },
    ],
    cracks: [
      {
        line: [
          [222, 850],
          [216, 868],
          [224, 886],
          [215, 904],
          [219, 926],
          [212, 946],
        ],
        w: 5,
      },
      {
        line: [
          [92, 852],
          [99, 870],
          [91, 890],
          [96, 912],
        ],
        w: 4,
      },
      {
        line: [
          [97, 872],
          [108, 882],
          [112, 896],
        ],
        w: 2.4,
      },
      {
        line: [
          [276, 846],
          [282, 862],
          [276, 880],
        ],
        w: 3,
      },
    ],
    moss: [
      [-40, 777],
      [10, 757],
      [62, 744],
      [118, 743],
      [172, 749],
      [218, 766],
      [256, 794],
      [290, 821],
      [309, 856],
    ],
    mossDepth: 54,
    cushion: 15,
    patches: [
      { x: 158, y: 910, size: 11 },
      { x: 30, y: 856, size: 10 },
    ],
    lichen: [
      { x: 152, y: 832, r: 9 },
      { x: 172, y: 838, r: 5 },
      { x: 258, y: 878, r: 8 },
      { x: 52, y: 896, r: 8 },
    ],
    texture: { x: -20, y: 775, w: 360, h: 205, count: 190 },
  },
  {
    id: "left-small",
    seed: 47,
    outline: [
      [228, 1030],
      [234, 976],
      [246, 932],
      [272, 908],
      [304, 895],
      [338, 897],
      [366, 914],
      [385, 942],
      [394, 982],
      [400, 1030],
    ],
    light: { x: 288, y: 920, r: 128 },
    ledges: [
      {
        line: [
          [250, 958],
          [282, 948],
          [314, 956],
          [346, 946],
          [378, 954],
        ],
        deep: 34,
      },
    ],
    cracks: [
      {
        line: [
          [314, 955],
          [308, 970],
          [316, 988],
        ],
        w: 3.4,
      },
    ],
    moss: [
      [242, 946],
      [250, 926],
      [272, 908],
      [304, 895],
      [338, 897],
      [366, 914],
      [384, 940],
    ],
    mossDepth: 26,
    cushion: 11,
    patches: [],
    lichen: [{ x: 342, y: 968, r: 5 }],
    texture: { x: 240, y: 915, w: 150, h: 80, count: 46 },
  },
  // Right corner: the same, the other way around
  {
    id: "right",
    seed: 53,
    outline: [
      [1246, 1030],
      [1250, 970],
      [1258, 922],
      [1276, 880],
      [1293, 838],
      [1318, 803],
      [1354, 776],
      [1392, 750],
      [1440, 734],
      [1494, 725],
      [1544, 724],
      [1592, 734],
      [1640, 746],
    ],
    light: { x: 1400, y: 786, r: 300 },
    ledges: [
      {
        line: [
          [1280, 874],
          [1304, 866],
          [1342, 867],
          [1362, 858],
          [1388, 852],
          [1430, 855],
          [1448, 863],
          [1486, 860],
          [1510, 853],
        ],
        deep: 58,
      },
      {
        line: [
          [1510, 854],
          [1524, 840],
          [1548, 834],
          [1580, 838],
          [1600, 831],
          [1640, 829],
        ],
        deep: 56,
      },
      {
        line: [
          [1306, 928],
          [1340, 926],
          [1358, 917],
          [1398, 913],
          [1420, 921],
          [1462, 918],
          [1488, 909],
        ],
        deep: 46,
      },
    ],
    cracks: [
      {
        line: [
          [1510, 853],
          [1503, 872],
          [1512, 892],
          [1502, 912],
          [1507, 936],
          [1500, 954],
        ],
        w: 5,
      },
      {
        line: [
          [1390, 854],
          [1397, 872],
          [1389, 892],
          [1395, 914],
        ],
        w: 4,
      },
      {
        line: [
          [1395, 876],
          [1408, 886],
          [1412, 900],
        ],
        w: 2.4,
      },
      {
        line: [
          [1576, 842],
          [1570, 860],
          [1578, 880],
        ],
        w: 3,
      },
    ],
    moss: [
      [1291, 842],
      [1318, 804],
      [1354, 777],
      [1392, 751],
      [1440, 735],
      [1494, 726],
      [1544, 725],
      [1592, 735],
      [1640, 747],
    ],
    mossDepth: 56,
    cushion: 15,
    patches: [
      { x: 1438, y: 913, size: 11 },
      { x: 1560, y: 834, size: 10 },
    ],
    lichen: [
      { x: 1362, y: 836, r: 9 },
      { x: 1346, y: 846, r: 5 },
      { x: 1462, y: 886, r: 8 },
      { x: 1552, y: 892, r: 8 },
    ],
    texture: { x: 1262, y: 765, w: 350, h: 215, count: 190 },
  },
  {
    id: "right-small",
    seed: 59,
    outline: [
      [1202, 1030],
      [1208, 984],
      [1220, 952],
      [1244, 934],
      [1276, 926],
      [1310, 930],
      [1340, 946],
      [1360, 974],
      [1372, 1030],
    ],
    light: { x: 1258, y: 946, r: 118 },
    ledges: [
      {
        line: [
          [1222, 982],
          [1256, 972],
          [1290, 980],
          [1324, 970],
          [1354, 978],
        ],
        deep: 30,
      },
    ],
    cracks: [],
    moss: [
      [1214, 966],
      [1222, 950],
      [1244, 934],
      [1276, 926],
      [1310, 930],
      [1340, 946],
      [1357, 968],
    ],
    mossDepth: 22,
    cushion: 10.5,
    patches: [],
    lichen: [],
    texture: { x: 1214, y: 945, w: 140, h: 50, count: 30 },
  },
];

/* ---- Lines ------------------------------------------------------------------- */
const n = (value: number) => String(Math.round(value * 10) / 10);
const p = ([x, y]: Point) => `${n(x)} ${n(y)}`;

/* A smooth curve through all the points. */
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

/* A brush stroke along the points: thin at both ends (or only at the last
   one), thick in between. "crack": opens up quickly from a point at the
   start, then thins slowly to the end, so it never starts with a cut-off
   edge. */
function brush(
  points: Point[],
  w: number,
  from: "both" | "end" | "crack" = "both",
) {
  const last = points.length - 1;
  const edge = (side: number) =>
    points.map(([x, y], i): Point => {
      const [ax, ay] = points[Math.max(0, i - 1)];
      const [bx, by] = points[Math.min(last, i + 1)];
      const long = Math.hypot(bx - ax, by - ay) || 1;
      const t = i / last;
      const half =
        (from === "both"
          ? Math.sin(Math.PI * t) * [1, 0.45, 0.85, 1.1, 0.55][i % 5]
          : from === "crack"
            ? Math.min(1, (t + 0.05) / 0.3) * (1 - t)
            : 1 - t) *
        (w / 2) *
        side;
      return [x - ((by - ay) / long) * half, y + ((bx - ax) / long) * half];
    });
  const back = edge(-1).reverse();
  return `M${p(edge(1)[0])}${curve(edge(1))}L${p(back[0])}${curve(back)}Z`;
}

/* The shade under a ledge. Its color fades out before the sides of this
   shape, so only the ledge itself makes an edge. */
function underLedge(line: Point[], deep: number) {
  const bottom = Math.max(...line.map(([, y]) => y)) + deep;
  const [left] = line[0];
  return `M${p(line[0])}${curve(line)}V${n(bottom)}H${n(left)}Z`;
}

/* ---- The stone's surface --------------------------------------------------------- */
function texture({ seed, texture: area, light }: Rock) {
  const random = makeRandom(seed + 300);
  const marks = { dark: "", light: "", pits: "", lips: "" };
  for (let i = 0; i < area.count; i++) {
    const x = area.x + random() * area.w;
    const y = area.y + random() * area.h;
    const lit = Math.hypot(x - light.x, y - light.y) < light.r * 0.62;
    const kind = random();
    if (kind < 0.16) {
      // A pit: a dark dent with a bright lower lip
      const r = 1.2 + random() * 1.9;
      marks.pits += `M${n(x - r)} ${n(y)}a${n(r)} ${n(r * 0.6)} 0 1 1 ${n(r * 2)} 0a${n(r)} ${n(r * 0.6)} 0 1 1 ${n(-r * 2)} 0`;
      marks.lips += `M${n(x - r)} ${n(y + 0.7)}q${n(r)} ${n(r * 1.3)} ${n(r * 2)} 0`;
    } else if (kind < 0.55) {
      // A short scratch, following the round of the rock
      const long = 4 + random() * 11;
      const dash = `M${n(x)} ${n(y)}q${n(long / 2)} ${n(-1 - random() * 2)} ${n(long)} ${n((random() - 0.4) * 3)}`;
      if (lit && random() < 0.6) marks.light += dash;
      else marks.dark += dash;
    } else {
      // A grain
      const dash = `M${n(x)} ${n(y)}h.1`;
      if (lit && random() < 0.65) marks.light += dash;
      else marks.dark += dash;
    }
  }
  return marks;
}

/* Lichen: a pale, crumbly little crust. */
function lichenPath(rock: Rock) {
  const random = makeRandom(rock.seed + 400);
  return rock.lichen
    .map(({ x, y, r }) => {
      let d = "";
      for (let i = 0; i < 15; i++) {
        const angle = random() * Math.PI * 2;
        const far = Math.sqrt(random()) * r;
        const size = 0.7 + random() * r * 0.2;
        d += `M${n(x + Math.cos(angle) * far * 1.3 - size)} ${n(y + Math.sin(angle) * far * 0.8)}a${n(size)} ${n(size * 0.8)} 0 1 1 ${n(size * 2)} 0a${n(size)} ${n(size * 0.8)} 0 1 1 ${n(-size * 2)} 0`;
      }
      return d;
    })
    .join("");
}

/* ---- Moss ------------------------------------------------------------------------- */
/* One furry cushion, about 40 wide, around 0,0. */
function makeCushion(seed: number) {
  const random = makeRandom(seed);
  const count = 46;
  const edge: string[] = [];
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const r = i % 2 ? 0.84 + random() * 0.06 : 0.94 + random() * 0.16;
    edge.push(
      `${n(Math.cos(angle) * 20 * r)} ${n(Math.sin(angle) * 14.5 * r)}`,
    );
  }
  /* Little hairs, pointing away from the middle. */
  const hairs = (amount: number, from: number, to: number) => {
    let d = "";
    for (let i = 0; i < amount; i++) {
      const angle = Math.PI * (from + random() * (to - from));
      const far = 0.3 + random() * 0.55;
      const x = Math.cos(angle) * 20 * far;
      const y = Math.sin(angle) * 14.5 * far;
      const long = 2.4 + random() * 2.6;
      d += `M${n(x)} ${n(y)}q${n(Math.cos(angle) * long * 0.3)} ${n(-long * 0.5)} ${n(Math.cos(angle) * long)} ${n(Math.sin(angle) * long * 0.7 - 0.8)}`;
    }
    return d;
  };
  return {
    body: `M${edge.join("L")}Z`,
    light: hairs(26, 1.02, 1.9),
    dark: hairs(22, -0.05, 1.05),
  };
}
const CUSHIONS = [
  { tone: "lit", ...makeCushion(3) },
  { tone: "lit", ...makeCushion(11) },
  { tone: "warm", ...makeCushion(19) },
  { tone: "deep", ...makeCushion(27) },
  { tone: "deep", ...makeCushion(35) },
];

export type Tuft = {
  x: number;
  y: number;
  s: number;
  turn: number;
  kind: number;
};

/* Cushions along the moss line, in rows going down the rock. Some spots
   grow further down than others. */
function growMoss(rock: Rock) {
  const random = makeRandom(rock.seed);
  const { moss, mossDepth, cushion } = rock;
  const lengths = moss
    .slice(1)
    .map(([x, y], i) => Math.hypot(x - moss[i][0], y - moss[i][1]));
  const total = lengths.reduce((sum, length) => sum + length, 0);
  const at = (distance: number) => {
    let left = distance;
    let i = 0;
    while (i < lengths.length - 1 && left > lengths[i]) left -= lengths[i++];
    const t = Math.min(1, left / lengths[i]);
    const [ax, ay] = moss[i];
    const [bx, by] = moss[i + 1];
    return {
      x: ax + (bx - ax) * t,
      y: ay + (by - ay) * t,
      turn: (Math.atan2(by - ay, bx - ax) * 180) / Math.PI,
    };
  };
  const reach = (distance: number) => {
    const wave =
      0.5 +
      0.3 * Math.sin(distance / (cushion * 2.1) + rock.seed) +
      0.28 * Math.sin(distance / (cushion * 0.95) + rock.seed * 2);
    const ends = Math.min(1, distance / 60, (total - distance) / 60);
    // At the edge of the screen the moss just goes on.
    const open = at(distance).x < 40 || at(distance).x > 1560;
    return mossDepth * Math.max(0.12, wave) * (open ? 1 : ends);
  };
  const tufts: Tuft[] = [];
  for (let row = 0; row * cushion * 0.62 < mossDepth; row++) {
    const down = row * cushion * 0.62;
    for (
      let distance = random() * cushion * 0.5;
      distance < total;
      distance += cushion * (0.75 + random() * 0.5)
    ) {
      if (down > reach(distance)) continue;
      const spot = at(distance);
      const slope = (spot.turn * Math.PI) / 180;
      const low = down > reach(distance) * 0.55 && row > 0;
      tufts.push({
        x: spot.x - Math.sin(slope) * down * 0.6 + (random() - 0.5) * 4,
        y: spot.y + 3 + down * (0.75 + 0.25 * Math.cos(slope)) + random() * 4,
        s: (cushion / 20) * (0.75 + random() * 0.5) * (low ? 0.86 : 1),
        turn: spot.turn * 0.7 + (random() - 0.5) * 16,
        kind: low
          ? 3 + Math.floor(random() * 2)
          : random() < 0.18
            ? 2
            : Math.floor(random() * 2),
      });
    }
  }
  /* Tiny stalks with a seed pod, standing on top. */
  const stalks: { x: number; y: number; h: number; lean: number }[] = [];
  for (let distance = 30; distance < total - 20;) {
    const spot = at(distance);
    for (let i = 0; i < 2 + random() * 3; i++)
      stalks.push({
        x: spot.x + (random() - 0.5) * 18,
        y: spot.y,
        h: cushion * (0.9 + random() * 0.7),
        lean: (random() - 0.4) * 7,
      });
    distance += 34 + random() * 60;
  }
  return { tufts, stalks };
}
/* A little patch lower on the rock, where a ledge holds water. */
function growPatch(
  { x, y, size }: Rock["patches"][number],
  seed: number,
): Tuft[] {
  const random = makeRandom(seed);
  return [-1.5, -0.6, 0.4, 1.4, -0.9, 0.1, 0.9].map((step, i) => ({
    x: x + step * size,
    y: y + (i > 3 ? size * 0.5 : 0) + random() * 3,
    s: (size / 20) * (0.7 + random() * 0.5),
    turn: (random() - 0.5) * 20,
    kind: i > 3 ? 3 + (i % 2) : i % 3,
  }));
}

/* shadow: how far its shadow falls below it. */
export function Moss({
  tufts,
  shadow = 6,
}: {
  tufts: Tuft[];
  shadow?: number;
}) {
  return (
    <>
      {/* Its shadow on the stone */}
      <path
        d={tufts
          .map(({ x, y, s }) => {
            const rx = s * 19;
            const ry = s * 14;
            return `M${n(x - rx + shadow / 2)} ${n(y + shadow)}a${n(rx)} ${n(ry)} 0 1 1 ${n(rx * 2)} 0a${n(rx)} ${n(ry)} 0 1 1 ${n(-rx * 2)} 0`;
          })
          .join("")}
        fill="#070512"
        opacity="0.5"
      />
      {tufts.map(({ x, y, s, turn, kind }, index) => (
        <use
          key={index}
          href={`#pond-moss-${kind}`}
          transform={`translate(${n(x)} ${n(y)}) rotate(${Math.round(turn)}) scale(${s.toFixed(2)})`}
        />
      ))}
    </>
  );
}

/* ---- One rock ---------------------------------------------------------------------- */
function MossyRock(rock: Rock) {
  const { id, seed, outline, light, ledges, cracks, patches } = rock;
  // Closed below the bottom of the screen, in its corner.
  const corner = outline[0][0] < 0 ? -40 : outline[0][0];
  const far = Math.max(...outline.map(([x]) => x));
  const shape = `M${p(outline[0])}${curve(outline)}L${n(far)} 1040L${n(corner)} 1040Z`;
  const marks = texture(rock);
  const { tufts, stalks } = growMoss(rock);
  const up = (line: Point[], by: number) =>
    line.map(([x, y]): Point => [x, y + by]);
  return (
    <g>
      <defs>
        <radialGradient
          id={`pond-rock-${id}`}
          gradientUnits="userSpaceOnUse"
          cx={light.x}
          cy={light.y}
          r={light.r}
        >
          <stop offset="0" stopColor="#8179a8" />
          <stop offset="0.35" stopColor="#5f5785" />
          <stop offset="0.7" stopColor="#3a3358" />
          <stop offset="1" stopColor="#1d1733" />
        </radialGradient>
        <clipPath id={`pond-rock-clip-${id}`}>
          <path d={shape} />
        </clipPath>
      </defs>
      <path d={shape} fill={`url(#pond-rock-${id})`} />
      <g clipPath={`url(#pond-rock-clip-${id})`}>
        {/* Ledges: shade below, and the worn edge that catches the moon */}
        {ledges.map(({ line, deep }) => (
          <g key={line[0].join()}>
            <path d={underLedge(line, deep)} fill="url(#pond-rock-shade)" />
            <path
              d={brush(up(line, -2.6), 6.5)}
              fill="#b7aede"
              opacity="0.34"
            />
            <path d={brush(up(line, -1.6), 2.2)} fill="#ded6ff" opacity="0.5" />
            <path d={brush(up(line, 0.8), 3)} fill="#0f0a1f" opacity="0.75" />
          </g>
        ))}
        {/* The grain of the stone */}
        <g fill="none" strokeLinecap="round">
          <path
            d={marks.dark}
            stroke="#120c24"
            strokeWidth="1.3"
            opacity="0.45"
          />
          <path
            d={marks.light}
            stroke="#cfc6f5"
            strokeWidth="1.2"
            opacity="0.32"
          />
          <path
            d={marks.lips}
            stroke="#cfc6f5"
            strokeWidth="0.9"
            opacity="0.35"
          />
        </g>
        <path d={marks.pits} fill="#120c24" opacity="0.6" />
        {/* Cracks: a thin light edge beside the dark gap */}
        {cracks.map(({ line, w }) => (
          <g key={line[0].join()}>
            <path
              d={brush(
                line.map(([x, y]): Point => [x + w * 0.4, y]),
                w,
                "crack",
              )}
              fill="#b7aede"
              opacity="0.35"
            />
            <path d={brush(line, w, "crack")} fill="#0c0819" />
          </g>
        ))}
        <path d={lichenPath(rock)} fill="#a9c48c" opacity="0.42" />
        {/* Damp and dark near the water */}
        <rect
          x={outline[0][0] - 10}
          y="880"
          width="420"
          height="150"
          fill="url(#pond-rock-damp)"
        />
      </g>
      <path
        d={shape}
        stroke="#0d0a18"
        strokeWidth="2.2"
        strokeLinejoin="round"
        fill="none"
      />
      {patches.map((patch, index) => (
        <Moss key={index} tufts={growPatch(patch, seed + 500 + index)} />
      ))}
      {/* The stalks stand behind the cushions they grow from */}
      <g fill="none" strokeLinecap="round">
        <path
          d={stalks
            .map(
              ({ x, y, h, lean }) =>
                `M${n(x)} ${n(y)}q0 ${n(-h * 0.6)} ${n(lean)} ${n(-h)}`,
            )
            .join("")}
          stroke="#6f9f5f"
          strokeWidth="1.1"
        />
        <path
          d={stalks
            .map(
              ({ x, y, h, lean }) =>
                `M${n(x + lean)} ${n(y - h)}l${n(lean * 0.2 + 0.6)} -2.6`,
            )
            .join("")}
          stroke="#c99a5b"
          strokeWidth="2.5"
        />
      </g>
      <Moss tufts={tufts} />
    </g>
  );
}

/* ---- The small stones: on the bank, in the grass, at the water's edge ------------
   x, y = the middle of its bottom edge. dry = on land, so no water line.           */
export type StoneSpot = {
  x: number;
  y: number;
  w: number;
  h: number;
  seed: number;
  moss?: boolean;
  dry?: boolean;
};
export function Stone({ x, y, w, h, seed, moss, dry }: StoneSpot) {
  const random = makeRandom(seed);
  const at = (px: number, py: number): Point => [
    px * w + (random() - 0.5) * w * 0.07,
    py * h + (random() - 0.5) * h * 0.1,
  ];
  // The tall side is left on some, right on others.
  const tallLeft = seed % 2 === 1;
  const top = [
    at(-0.5, 0.1),
    at(-0.48, -0.34),
    at(-0.32, tallLeft ? -0.82 : -0.66),
    at(tallLeft ? -0.06 : 0.06, -0.99),
    at(0.28, tallLeft ? -0.7 : -0.84),
    at(0.46, -0.34),
    at(0.5, 0.1),
  ];
  const ledge = [
    at(-0.42, -0.3),
    at(-0.18, -0.34),
    at(0.02, -0.24),
    at(0.2, -0.36),
    at(0.43, -0.3),
  ];
  const crack = [at(0.04, -0.26), at(0, -0.12), at(0.07, 0.04)];
  const fine = Math.min(1, w / 60); // small ones get thinner lines
  const grain = Array.from(
    { length: 9 },
    () =>
      `M${n((random() - 0.45) * w * 0.7)} ${n(-h * (0.06 + random() * 0.5))}h${n(random() * 2.4 * fine + 0.1)}`,
  ).join("");
  /* A cap of moss: along the top edge, then uneven rows below it. */
  const tufts: Tuft[] = [];
  for (let row = 0; moss && row < 3; row++)
    for (let i = 0; i < 9 - row; i++) {
      if (row > 0 && random() < row * 0.32) continue;
      const along = (tallLeft ? 1.3 : 1.7) + ((i + row * 0.5) / 8) * 3;
      const from = top[Math.floor(along)];
      const to = top[Math.min(6, Math.floor(along) + 1)];
      const t = along % 1;
      tufts.push({
        x: (from[0] + (to[0] - from[0]) * t) * (0.97 - row * 0.09),
        y: from[1] + (to[1] - from[1]) * t + h * (0.07 + row * 0.15),
        s: (w / 165) * (0.8 + random() * 0.4) * (1 - row * 0.1),
        turn: (i - 4 + row * 0.5) * 8,
        kind: row > 0 ? 3 + (i % 2) : (i + seed) % 3,
      });
    }
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* Its shadow on land, or its dark reflection in the water */}
      <path
        d={`M${n(-w * 0.54)} 0Q0 ${n(h * (dry ? 0.5 : 1.15))} ${n(w * 0.54)} 0Z`}
        fill="#080414"
        opacity="0.5"
      />
      <path
        d={`M${p(top[0])}${curve(top)}Q0 ${n(h * 0.28)} ${p(top[0])}Z`}
        fill="url(#pond-rock-near)"
        stroke="#0d0a18"
        strokeWidth={n(0.7 + fine * 0.9)}
        strokeLinejoin="round"
      />
      <path d={brush(ledge, 2.6 * fine)} fill="#0f0a1f" opacity="0.7" />
      <path
        d={brush(
          ledge.map(([lx, ly]): Point => [lx, ly - 1.4 * fine]),
          2 * fine,
        )}
        fill="#cfc6f5"
        opacity="0.5"
      />
      <path d={brush(crack, 2.2 * fine, "end")} fill="#0c0819" />
      <path
        d={grain}
        stroke="#120c24"
        strokeWidth={n(0.5 + fine * 0.6)}
        strokeLinecap="round"
        opacity="0.5"
      />
      {moss && <Moss tufts={tufts} shadow={h * 0.07} />}
      {!dry && (
        <path
          d={`M${n(-w * 0.6)} ${n(h * 0.06)}Q0 ${n(h * 0.42)} ${n(w * 0.6)} ${n(h * 0.06)}`}
          stroke="#b9a5f0"
          strokeOpacity="0.36"
          strokeWidth={n(0.8 + fine * 0.5)}
          strokeLinecap="round"
          fill="none"
        />
      )}
    </g>
  );
}

export default function PondRocks() {
  return (
    <g>
      <defs>
        <radialGradient
          id="pond-rock-shade"
          gradientTransform="translate(0.5 0.12) scale(1 1.7) translate(-0.5 -0.12)"
          cx="0.5"
          cy="0.12"
          r="0.5"
        >
          <stop offset="0" stopColor="#0c0719" stopOpacity="0.66" />
          <stop offset="0.5" stopColor="#0c0719" stopOpacity="0.34" />
          <stop offset="1" stopColor="#0c0719" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="pond-rock-near" cx="0.36" cy="0.22" r="0.85">
          <stop offset="0" stopColor="#8179a8" />
          <stop offset="0.4" stopColor="#5a5280" />
          <stop offset="1" stopColor="#1d1733" />
        </radialGradient>
        <linearGradient id="pond-rock-damp" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a1a1c" stopOpacity="0" />
          <stop offset="0.7" stopColor="#0a1a1c" stopOpacity="0.8" />
        </linearGradient>
        {/* The reeds' greens */}
        {[
          ["lit", "#86bd76", "#3f8555", "#17463a"],
          ["warm", "#b3bd72", "#55904f", "#1a4a3a"],
          ["deep", "#4c8f5d", "#266247", "#10352e"],
        ].map(([name, top, middle, foot]) => (
          <linearGradient
            key={name}
            id={`pond-moss-${name}`}
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop offset="0" stopColor={top} />
            <stop offset="0.42" stopColor={middle} />
            <stop offset="1" stopColor={foot} />
          </linearGradient>
        ))}
        {CUSHIONS.map(({ tone, body, light, dark }, index) => (
          <g key={index} id={`pond-moss-${index}`} strokeLinecap="round">
            <path
              d={body}
              fill={`url(#pond-moss-${tone})`}
              stroke="#0a211d"
              strokeWidth="0.9"
              strokeOpacity="0.55"
              strokeLinejoin="round"
            />
            <path
              d={dark}
              fill="none"
              stroke="#0a2a22"
              strokeWidth="1"
              opacity="0.5"
            />
            <path
              d={light}
              fill="none"
              stroke="#c4f0bd"
              strokeWidth="0.9"
              opacity={tone === "deep" ? 0.28 : 0.5}
            />
          </g>
        ))}
      </defs>
      {ROCKS.map((rock) => (
        <MossyRock key={rock.id} {...rock} />
      ))}
    </g>
  );
}
