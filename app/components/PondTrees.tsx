import { makeRandom } from "../lib/seeded-random";

/*
 * PondTrees
 * ---------
 * The forest behind the pond, and the leaves that its trees and the bushes
 * on the bank are made of. Part of the big drawing in PondScene.tsx
 * (1600 x 1000).
 *
 *   LeafShapes   the parts, drawn once: bunches of leaves, whole pines,
 *                oaks and a bare old tree. Must be in the drawing once.
 *   FarForest    the misty line of treetops on the hills
 *   Forest       the trees along the far bank
 *   ForestShade  the same trees as plain shapes, for the blurry reflection
 *   BushLeaves   one green bush, used on the bank in PondShore.tsx
 *
 * The trees are solid dark shapes, all in one color (DARK): the detail is in
 * their outline. Only the bushes have leaves in several greens.
 */
type Point = [number, number];
const n = (value: number) => String(Math.round(value * 10) / 10);

const FOOT = 459; // where the trees stand
const DARK = "#150a2c"; // the one color of every tree

/* ---- A bunch of leaves, about 44 wide, around 0,0 ------------------------------- */
/* One pointed leaf, from its stem outwards. */
function leafAt(x: number, y: number, angle: number, long: number) {
  const dx = Math.cos(angle) * long;
  const dy = Math.sin(angle) * long;
  const side = 0.34;
  return `M${n(x)} ${n(y)}q${n(dx * 0.5 - dy * side)} ${n(dy * 0.5 + dx * side)} ${n(dx)} ${n(dy)}q${n(-dx * 0.5 + dy * side)} ${n(-dy * 0.5 - dx * side)} ${n(-dx)} ${n(-dy)}z`;
}
function makeBunch(seed: number) {
  const random = makeRandom(seed);
  let body = "M-16.5 0a16.5 13 0 1 1 33 0a16.5 13 0 1 1 -33 0Z";
  for (let i = 0; i < 24; i++) {
    const angle = ((i + random() * 0.7) / 24) * Math.PI * 2;
    body += leafAt(
      Math.cos(angle) * 14.5,
      Math.sin(angle) * 11,
      angle + (random() - 0.5) * 0.9,
      6.5 + random() * 3.5,
    );
  }
  /* Leaves lying on top, more or less pointing away from the middle. */
  const leaves = (count: number, top: number, bottom: number) => {
    let d = "";
    for (let i = 0; i < count; i++) {
      const y = top + random() * (bottom - top);
      const room = Math.sqrt(Math.max(0, 1 - (y / 14) ** 2));
      const x = (random() - 0.5) * 31 * room;
      const angle = Math.atan2(y - 3, x * 0.7) + (random() - 0.5) * 1.3;
      d += leafAt(x, y, angle, 5 + random() * 3.2);
    }
    return d;
  };
  return { body, middle: leaves(19, -9, 9), light: leaves(13, -12, -1) };
}
const BUNCHES = [makeBunch(5), makeBunch(13), makeBunch(29)];

/* The colors of a bush: body, leaves, leaves in the moonlight. */
const TONES = {
  "bush-lit": ["#14382c", "#2a6a4b", "#62a572"],
  "bush-mid": ["#113027", "#20543e", "#3c7f59"],
  "bush-dark": ["#0c241f", "#153b30", "#215041"],
};
type Tone = keyof typeof TONES;

/* ---- Pine: rows of hanging branches, each lying over the one below -------------- */
function makePine(seed: number) {
  const random = makeRandom(seed);
  const rows = 10;
  return Array.from({ length: rows }, (_, i) => {
    const down = (i + 1) / rows;
    const y = -97 + down * 90;
    const half = 2.5 + 18.5 * down ** 0.9 * (0.88 + random() * 0.24);
    const left = half * (0.86 + random() * 0.24);
    const right = half * (0.86 + random() * 0.24);
    const tall = 9 + down * 10;
    // The ragged lower edge, from the right tip back to the left one.
    const teeth = 5 + Math.round(down * 6);
    const gap = (left + right) / teeth;
    let edge = "";
    for (let k = 1; k < teeth; k++) {
      const t = k / teeth;
      const x = right - (left + right) * t;
      const sag = Math.abs(t - 0.5) * 2; // the tips hang lower
      edge += `L${n(x + gap * 0.35)} ${n(y - 5 + sag * 2.6 + random())}L${n(x - gap * 0.1)} ${n(y - 1 + sag * 2 + random() * 2.2)}`;
    }
    const shape = `M0 ${n(y - tall)}Q${n(right * 0.35)} ${n(y - tall * 0.45)} ${n(right)} ${n(y + 1.5)}${edge}L${n(-left)} ${n(y + 1.5)}Q${n(-left * 0.35)} ${n(y - tall * 0.45)} 0 ${n(y - tall)}Z`;
    return shape;
  });
}
const PINES = [makePine(3), makePine(17), makePine(23)];

/* ---- Oak: a trunk that splits into branches, with bunches of leaves on it -------- */
type Bunch = { x: number; y: number; s: number; kind: number };
function makeOak(seed: number) {
  const random = makeRandom(seed);
  const bunches: Bunch[] = [];
  const rings = [
    { count: 11, rx: 25, ry: 23 },
    { count: 7, rx: 14, ry: 13 },
    { count: 2, rx: 4, ry: 4 },
  ];
  for (const { count, rx, ry } of rings)
    for (let i = 0; i < count; i++) {
      const angle = ((i + random() * 0.6) / count) * Math.PI * 2;
      bunches.push({
        x: Math.cos(angle) * rx * (0.88 + random() * 0.24),
        y: -66 + Math.sin(angle) * ry * (0.88 + random() * 0.24),
        s: 0.46 + random() * 0.2,
        kind: Math.floor(random() * 3),
      });
    }
  return bunches;
}
const OAKS = [makeOak(8), makeOak(31)];
const OAK_WOOD =
  "M-9 1Q-4 -2 -3.4 -12Q-3 -26 -5 -34Q-8 -42 -19 -50L-17.5 -52Q-8 -47 -4 -41Q-4 -52 -9 -64L-7 -65Q-1 -54 0 -42Q4 -52 13 -60L15 -58.5Q6 -48 4.5 -40Q9 -44 21 -47L21.5 -45Q9 -40 4.5 -31Q2.8 -20 3.6 -11Q4.5 -2 10 1Q5 0 3 1.5Q0 -0.5 -3 1.5Q-5 0 -9 1Z";

/* ---- A bare old tree ------------------------------------------------------------- */
function makeBareTree(seed: number) {
  const random = makeRandom(seed);
  let d = "";
  const grow = (
    x: number,
    y: number,
    angle: number,
    long: number,
    w: number,
  ) => {
    const bend = (random() - 0.5) * 0.5;
    const ex = x + Math.cos(angle + bend) * long;
    const ey = y + Math.sin(angle + bend) * long;
    const mx = x + Math.cos(angle - bend) * long * 0.5;
    const my = y + Math.sin(angle - bend) * long * 0.5;
    const px = -Math.sin(angle) * w;
    const py = Math.cos(angle) * w;
    const end = long < 7 ? 0 : 0.6;
    d += `M${n(x - px)} ${n(y - py)}Q${n(mx - px * 0.8)} ${n(my - py * 0.8)} ${n(ex - px * end)} ${n(ey - py * end)}L${n(ex + px * end)} ${n(ey + py * end)}Q${n(mx + px * 0.8)} ${n(my + py * 0.8)} ${n(x + px)} ${n(y + py)}Z`;
    if (long < 7) return;
    const forks = long > 24 ? 3 : 2;
    for (let i = 0; i < forks; i++)
      grow(
        ex,
        ey,
        angle + bend + (i - (forks - 1) / 2) * 0.85 + (random() - 0.5) * 0.35,
        long * (0.55 + random() * 0.2),
        w * 0.58,
      );
  };
  grow(0, 0, -Math.PI / 2, 34, 3.6);
  return `${d}M-8 1Q-4 -2 -3.4 -10L3.4 -10Q4 -2 8 1Z`;
}
const BARE_TREE = makeBareTree(19);

/* ---- The forest -------------------------------------------------------------------- */
type Tree = {
  x: number;
  h: number;
  w: number;
  kind: "pine" | "oak" | "bare";
  look: number;
};
const TREES = (() => {
  const random = makeRandom(7);
  const trees: Tree[] = [];
  let x = -40;
  while (x < 1660) {
    // Smaller trees in the middle
    const middle = Math.abs(x - 800) < 330;
    const h = (middle ? 40 : 70) + random() * (middle ? 45 : 120);
    const w = h * (0.32 + random() * 0.18);
    const kind = random() < 0.68 ? "pine" : "oak";
    trees.push({ x, h, w, kind, look: trees.length });
    x += 14 + random() * (middle ? 46 : 30);
  }
  // More of them in the middle, between the ones above
  const more = makeRandom(61);
  for (let at = 462; at < 1140; at += 15 + more() * 21) {
    const h = 52 + more() * 66;
    const w = h * (0.34 + more() * 0.16);
    const kind = more() < 0.66 ? "pine" : "oak";
    trees.push({ x: at, h, w, kind, look: trees.length });
  }
  // A few old ones that lost their leaves
  for (const [at, h] of [
    [478, 92],
    [872, 98],
    [1060, 104],
  ])
    trees.push({ x: at, h, w: h * 0.42, kind: "bare", look: 0 });
  // Tall ones at the back
  return trees.sort((a, b) => b.h - a.h);
})();

/* The dark undergrowth at their feet */
const UNDERGROWTH = (() => {
  const random = makeRandom(43);
  return Array.from({ length: 62 }, (_, i) => ({
    x: -20 + i * 27 + random() * 16,
    y: FOOT - 1 - random() * 4,
    s: 0.36 + random() * 0.42,
    kind: i % 3,
  }));
})();

/* Without a tone it is a plain shape, in the color of what it belongs to. */
function LeafBunch({ x, y, s, kind, tone }: Bunch & { tone?: Tone }) {
  return (
    <use
      href={`#pond-${tone ?? "leaves"}-${kind}`}
      transform={`translate(${n(x)} ${n(y)}) scale(${s.toFixed(2)})`}
    />
  );
}

export function LeafShapes() {
  return (
    <defs>
      {BUNCHES.map(({ body }, index) => (
        <path key={index} id={`pond-leaves-${index}`} d={body} />
      ))}
      {(Object.keys(TONES) as Tone[]).map((tone) =>
        BUNCHES.map(({ middle, light }, index) => (
          <g key={tone + index} id={`pond-${tone}-${index}`}>
            <use href={`#pond-leaves-${index}`} fill={TONES[tone][0]} />
            <path d={middle} fill={TONES[tone][1]} />
            <path d={light} fill={TONES[tone][2]} />
          </g>
        )),
      )}
      {PINES.map((rows, index) => (
        <path
          key={index}
          id={`pond-pine-${index}`}
          d={`M-2 -12L-2.8 1H2.8L2 -12Z${rows.join("")}`}
        />
      ))}
      {OAKS.map((bunches, index) => (
        <g key={index} id={`pond-oak-${index}`}>
          <path d={OAK_WOOD} />
          {bunches.map((bunch) => (
            <LeafBunch key={`${bunch.x} ${bunch.y}`} {...bunch} />
          ))}
        </g>
      ))}
      <path id="pond-bare-tree" d={BARE_TREE} />
    </defs>
  );
}

/* The treetops far away on the hills: one long ragged edge. */
const FAR_LINE = (() => {
  const random = makeRandom(57);
  const ground = (x: number) =>
    FOOT - 34 - 20 * Math.sin(x / 210 + 0.6) - 9 * Math.sin(x / 87);
  let d = `M-20 ${FOOT + 4}V${n(ground(-20))}`;
  for (let x = -20; x < 1620;) {
    const w = 8 + random() * 9;
    const h = 18 + random() * 26;
    const y = ground(x);
    const to = (across: number, up: number) =>
      `L${n(x + w * across)} ${n(y - h * up)}`;
    if (random() < 0.28)
      // A round top
      d += `Q${n(x)} ${n(y - h * 0.8)} ${n(x + w / 2)} ${n(y - h * 0.75)}T${n(x + w)} ${n(y)}`;
    else
      // A pine, with two steps on each side
      d +=
        to(0.24, 0.34) +
        to(0.16, 0.34) +
        to(0.36, 0.66) +
        to(0.3, 0.66) +
        to(0.5, 1) +
        to(0.7, 0.66) +
        to(0.64, 0.66) +
        to(0.84, 0.34) +
        to(0.76, 0.34) +
        `L${n(x + w)} ${n(ground(x + w))}`;
    x += w;
  }
  return `${d}V${FOOT + 4}Z`;
})();

export function FarForest() {
  return (
    <>
      <linearGradient id="pond-far-forest" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#23114c" />
        <stop offset="1" stopColor="#331e69" />
      </linearGradient>
      <path d={FAR_LINE} fill="url(#pond-far-forest)" opacity="0.85" />
    </>
  );
}

export function Forest() {
  return (
    <g fill={DARK}>
      {TREES.map(({ x, h, w, kind, look }) => {
        const size = h / 100;
        const wide = (w / h / 0.43) * size;
        const shape = {
          bare: "bare-tree",
          pine: `pine-${look % 3}`,
          oak: `oak-${look % 2}`,
        }[kind];
        // Every other one is mirrored, so no two look the same.
        const flip = look % 4 > 1 ? -1 : 1;
        return (
          <use
            key={x}
            href={`#pond-${shape}`}
            transform={`translate(${n(x)} ${FOOT}) scale(${(wide * flip).toFixed(2)} ${size.toFixed(2)})`}
          />
        );
      })}
      {UNDERGROWTH.map((bunch) => (
        <LeafBunch key={bunch.x} {...bunch} />
      ))}
    </g>
  );
}

export function ForestShade() {
  const shape = ({ x, h, w, kind }: Tree) => {
    if (kind === "bare")
      return `M${n(x - 2)} ${FOOT}V${n(FOOT - h * 0.5)}h4V${FOOT}Z`;
    if (kind === "pine") {
      // Five steps wide, like its rows of branches
      const side = (way: number) =>
        [0.2, 0.4, 0.6, 0.8, 1].map(
          (down) =>
            [
              [x + way * w * 0.48 * down, FOOT - h * (1 - down)],
              [x + way * w * 0.28 * down, FOOT - h * (1 - down) - h * 0.02],
            ] as Point[],
        );
      const points = [
        ...side(1).flat(),
        ...side(-1)
          .flatMap(([tip, inner]) => [tip, inner])
          .reverse(),
      ];
      return `M${n(x)} ${n(FOOT - h)}L${points.map(([px, py]) => `${n(px)} ${n(py)}`).join("L")}Z`;
    }
    // An oak: a trunk and a lumpy crown
    const lump = (dx: number, up: number, size: number) => {
      const r = h * size;
      return `M${n(x + dx * w - r)} ${n(FOOT - h * up)}a${n(r)} ${n(r)} 0 1 1 ${n(r * 2)} 0a${n(r)} ${n(r)} 0 1 1 ${n(-r * 2)} 0Z`;
    };
    return (
      `M${n(x - 3)} ${FOOT}V${n(FOOT - h * 0.66)}h6V${FOOT}Z` +
      lump(-0.5, 0.62, 0.15) +
      lump(-0.34, 0.8, 0.14) +
      lump(0.05, 0.86, 0.15) +
      lump(0.42, 0.76, 0.16) +
      lump(0.5, 0.56, 0.13) +
      lump(0, 0.64, 0.22)
    );
  };
  return <path d={TREES.map(shape).join("")} />;
}

/* ---- Bushes on the bank ------------------------------------------------------------- */
/* Bunches of leaves piled up into a round bush, about 120 wide. */
export function BushLeaves({ seed }: { seed: number }) {
  const random = makeRandom(seed);
  const pile: { at: Point; s: number; tone: Tone }[] = [];
  const row = (count: number, half: number, up: number, tone: Tone) => {
    for (let i = 0; i < count; i++) {
      const t = (i / (count - 1)) * 2 - 1;
      pile.push({
        at: [
          t * half + (random() - 0.5) * 7,
          -up * Math.cos(t * 1.15) - 5 - random() * 4,
        ],
        s: 0.82 + random() * 0.28,
        tone,
      });
    }
  };
  // The top first; the bunches in front overlap it.
  row(4, 33, 36, "bush-lit");
  row(5, 45, 24, "bush-mid");
  row(4, 33, 14, "bush-lit");
  row(6, 46, 2, "bush-dark");
  return (
    <>
      <path d="M-46 0Q-44 -34 0 -42Q44 -34 46 0Z" fill="#0c241f" />
      {pile.map(({ at, s, tone }, index) => (
        <LeafBunch
          key={index}
          x={at[0]}
          y={at[1]}
          s={s}
          kind={index % 3}
          tone={tone}
        />
      ))}
    </>
  );
}
