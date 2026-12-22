import type { CSSProperties, ReactNode } from "react";
import { makeLeaf, n } from "../lib/leaf-shape";
import { makeRandom } from "../lib/seeded-random";
import Lotus, { LotusDefs } from "./Lotus";

/*
 * pad-designs
 * -----------
 * What every lily pad in the shop looks like. FrogPad.tsx draws the shape
 * they share (a flat oval on a thicker oval, in a 240 x 70 box) and adds the
 * outline, the shading and the moonlight; a design only says what is on it:
 *
 *   under   drawn first, behind everything (a UFO's tractor beam)
 *   rim     painted on the side band (gems, stripes, lights)
 *   deco    painted on the top, clipped so it never spills over the edge
 *   over    drawn last, on top of the pad (a lotus flower, crystals, drips)
 *   leaf    a real leaf with a cut in it, instead of an oval
 *
 * Moving parts carry the class "fp-motion" or "fp-twinkle"/"fp-glow",
 * so low power mode can switch them off (see app/extras.css).
 */

export const INK = "#12051f";
export const TOP = { cx: 120, cy: 32, rx: 114, ry: 26 };
export const SIDE = { cx: 120, cy: 40, rx: 114, ry: 26 };
/* The middle of the side band, where jewels and lights sit. */
const BAND = { ...TOP, cy: 36.6 };
const FLAT = TOP.ry / TOP.rx;

export type Side = "left" | "right";
export type Design = {
  side: string; // fill of the side band
  top: string; // fill of the top
  ink?: string; // color of the outline (a very dark version of the pad)
  outline?: boolean; // false = no outline (the cloud draws its own)
  leaf?: ReturnType<typeof makeLeaf>;
  shine?: number; // how strongly the moon shines on it, 0 to 1
  defs?: ReactNode;
  under?: ReactNode;
  rim?: ReactNode;
  deco?: ReactNode;
  over?: ReactNode;
  className?: string;
};

type Point = [number, number];

/* A point on the top oval: r = 0 (middle) to 1 (edge), angle in degrees
   (0 = right, 90 = front, 180 = left, 270 = back). */
function at(r: number, degrees: number, oval = TOP): Point {
  const t = (degrees * Math.PI) / 180;
  return [
    Math.round((oval.cx + oval.rx * r * Math.cos(t)) * 10) / 10,
    Math.round((oval.cy + oval.ry * r * Math.sin(t)) * 10) / 10,
  ];
}

/* Where a drip leaves the side of the pad, so it looks like one piece. */
const dripTop = (x: number) =>
  SIDE.cy - 3.5 + SIDE.ry * Math.sqrt(1 - ((x - SIDE.cx) / SIDE.rx) ** 2);

/* A wobbly closed shape around the middle (frosting, cheese, slime). */
function blob(r: number, wobble: number, waves: number, phase = 0) {
  const points = Array.from({ length: 120 }, (_, i) => {
    const degrees = i * 3;
    const t = (Math.PI / 180) * (degrees * waves + phase);
    // A whole number of waves, so the line meets itself again
    const t2 = (Math.PI / 180) * (degrees * Math.round(waves * 2.3) + phase);
    // The pad is much wider than deep, so at its two ends a wave would turn
    // into a spike: it gets smaller there
    const calm = 1 - 0.68 * Math.cos((degrees * Math.PI) / 180) ** 2;
    const wave = Math.sin(t) + 0.3 * Math.sin(t2);
    return at(r + wobble * calm * wave, degrees);
  });
  return `M${points.map(([x, y]) => `${x} ${y}`).join("L")}Z`;
}

/* Points spread evenly over the top, with a little disorder. */
function scatter(seed: number, count: number, from = 0, to = 0.94) {
  const random = makeRandom(seed);
  return Array.from({ length: count }, (_, i) => {
    const r =
      from + (to - from) * Math.sqrt((i + 0.3 + random() * 0.5) / count);
    const angle = i * 137.5 + (random() - 0.5) * 22;
    const [x, y] = at(r, angle);
    return { x, y, r, angle, pick: random(), size: random() };
  });
}

/* An oval ring lying on the pad. */
function Ring({
  r,
  ...paint
}: { r: number } & React.SVGProps<SVGEllipseElement>) {
  return (
    <ellipse
      cx={TOP.cx}
      cy={TOP.cy}
      rx={n(TOP.rx * r)}
      ry={n(TOP.ry * r)}
      fill="none"
      {...paint}
    />
  );
}

/* A little four-point sparkle. */
function Sparkle({
  x,
  y,
  size: s,
  color = "#fff",
  delay = 0,
}: {
  x: number;
  y: number;
  size: number;
  color?: string;
  delay?: number;
}) {
  return (
    <path
      className="fp-twinkle"
      style={{ animationDelay: `${delay}s` } as CSSProperties}
      d={`M${x} ${y - s}Q${x} ${y} ${x + s} ${y}Q${x} ${y} ${x} ${y + s}Q${x} ${y} ${x - s} ${y}Q${x} ${y} ${x} ${y - s}Z`}
      fill={color}
    />
  );
}

/* Drops of water lying on the pad. */
function Drops({
  spots,
  dark = "#0b3a33",
}: {
  spots: number[][];
  dark?: string;
}) {
  return spots.map(([x, y, s]) => (
    <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse
        cx="0.3"
        cy="0.4"
        rx="1.35"
        ry="0.75"
        fill={dark}
        opacity="0.45"
      />
      <ellipse rx="1.2" ry="0.72" fill="#e2fbff" opacity="0.6" />
      <ellipse cx="-0.4" cy="-0.25" rx="0.4" ry="0.22" fill="#fff" />
    </g>
  ));
}

/* Colors from the middle of the pad out to its edge. */
function Round({ id, colors }: { id: string; colors: string[] }) {
  return (
    <radialGradient id={id} cx="0.45" cy="0.38" r="0.62">
      {colors.map((color, i) => (
        <stop
          key={color}
          offset={n(i / (colors.length - 1))}
          stopColor={color}
        />
      ))}
    </radialGradient>
  );
}
/* Colors from left to right (x) or top to bottom (y). */
function Straight({
  id,
  colors,
  way = "y",
}: {
  id: string;
  colors: string[];
  way?: "x" | "y";
}) {
  return (
    <linearGradient
      id={id}
      x1="0"
      y1="0"
      x2={way === "x" ? 1 : 0}
      y2={way === "y" ? 1 : 0}
    >
      {colors.map((color, i) => (
        <stop key={i} offset={n(i / (colors.length - 1))} stopColor={color} />
      ))}
    </linearGradient>
  );
}

/* ---- Leaves ---------------------------------------------------------------------- */
/* Folds, veins and a tinted edge, like the pads in the pond. */
function LeafDetail({
  leaf,
  vein,
  fold,
  edge,
  strong = 1,
}: {
  leaf: ReturnType<typeof makeLeaf>;
  vein: string;
  fold: string;
  edge: string;
  strong?: number;
}) {
  return (
    <g transform="translate(120 32)">
      <path d={leaf.folds} fill={fold} opacity="0.2" />
      <path
        d={leaf.outline}
        fill="none"
        stroke={edge}
        strokeWidth="17"
        opacity="0.18"
      />
      <path
        d={leaf.outline}
        fill="none"
        stroke={edge}
        strokeWidth="8"
        opacity="0.28"
      />
      <path d={leaf.veins} fill={vein} opacity={0.25 * strong} />
      <path
        d={leaf.forks}
        fill="none"
        stroke={vein}
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity={0.2 * strong}
      />
    </g>
  );
}
/* The cut points outward and a little to the back, where no frog sits. */
const LEAVES = {
  classicLeft: makeLeaf({ r: 114, flat: FLAT, cleft: 192, seed: 11 }),
  classicRight: makeLeaf({ r: 114, flat: FLAT, cleft: 348, seed: 19 }),
  meadow: makeLeaf({ r: 114, flat: FLAT, cleft: 338, seed: 27 }),
  lotus: makeLeaf({ r: 114, flat: FLAT, cleft: 168, seed: 35 }),
};

/* ---- Pieces that only depend on chance: worked out once ----------------------------- */
const MUSHROOM_SPOTS: [number, number, number][] = [
  [0.55, 200, 13],
  [0.75, 120, 11],
  [0.5, 60, 9],
  [0.82, 25, 10],
  [0.3, 150, 7],
  [0.85, 160, 8],
  [0.7, 330, 9],
  [0.65, 245, 8],
  [0.84, 78, 6],
  [0.88, 195, 4.5],
  [0.62, 8, 4.5],
  [0.9, 288, 6],
  [0.72, 96, 3],
  [0.55, 178, 3],
  [0.9, 50, 3.2],
];
const CRUMBS = scatter(5, 60, 0.1, 0.94);
const SPRINKLES = scatter(8, 44, 0.12, 0.78);
const SPECKS = scatter(13, 70, 0.05, 0.96);
const STARS = scatter(21, 74, 0.05, 0.97);
const ARM_STARS = (() => {
  const random = makeRandom(44);
  return Array.from({ length: 84 }, (_, i) => {
    const along = random() * 21;
    const r = 0.1 + along * 0.037 + (random() - 0.5) * 0.12;
    const [x, y] = at(r, (i % 2) * 180 + along * 13 + (random() - 0.5) * 8);
    return { x, y, size: n(0.25 + random() * 0.45) };
  });
})();
const GEMS = scatter(29, 24, 0.22, 0.82).sort((a, b) => a.y - b.y);

/* A drop-shaped melon seed, pointing at the middle. */
const SEEDS = [0, 40, 80, 120, 160, 200, 240, 290, 330].flatMap((angle, i) =>
  [0.45, 0.72].map((r) => {
    const turn = angle + i * 7 + r * 30;
    const [x, y] = at(r, turn);
    return { x, y, turn };
  }),
);

/* Cracked ice and cooled lava: jagged lines that branch. */
function crack(seed: number, start: Point, heading: number, length: number) {
  const random = makeRandom(seed);
  let [x, y] = start;
  let d = `M${n(x)} ${n(y)}`;
  let side = "";
  for (let gone = 0; gone < length;) {
    const step = 7 + random() * 10;
    const turn = ((heading + (random() - 0.5) * 75) * Math.PI) / 180;
    x += Math.cos(turn) * step;
    y += Math.sin(turn) * step * 0.34;
    d += `L${n(x)} ${n(y)}`;
    if (random() < 0.45) {
      const off = turn + (random() < 0.5 ? 1 : -1) * (0.7 + random() * 0.6);
      side += `M${n(x)} ${n(y)}l${n(Math.cos(off) * 9)} ${n(Math.sin(off) * 4)}`;
    }
    gone += step;
  }
  return d + side;
}
const ICE_CRACKS = [
  crack(3, [26, 38], -8, 74),
  crack(6, [214, 36], 172, 66),
  crack(9, [104, 55], -30, 44),
  crack(15, [150, 9], 120, 30),
].join("");
const LAVA_CRACKS = [
  crack(4, [10, 34], 4, 92),
  crack(10, [116, 57], -42, 60),
  crack(12, [230, 34], 176, 76),
  crack(18, [66, 12], 30, 52),
  crack(22, [186, 12], 150, 46),
  crack(26, [50, 52], -60, 24),
  crack(32, [196, 50], -120, 24),
].join("");

/* A snowflake lying flat on the ice. */
function Snowflake({ x, y, s }: { x: number; y: number; s: number }) {
  const arms = [0, 60, 120, 180, 240, 300]
    .map((angle) => {
      const t = (angle * Math.PI) / 180;
      const to = (far: number, off = 0): string =>
        `${n(Math.cos(t + off) * far * s)} ${n(Math.sin(t + off) * far * s * 0.45)}`;
      return `M0 0L${to(7)}M${to(4)}L${to(6, 0.4)}M${to(4)}L${to(6, -0.4)}`;
    })
    .join("");
  return (
    <g transform={`translate(${x} ${y})`} fill="none" strokeLinecap="round">
      <path
        d={arms}
        transform="translate(0.5 0.8)"
        stroke="#4fa6d6"
        strokeWidth="1.3"
        opacity="0.6"
      />
      <path d={arms} stroke="#fff" strokeWidth="1.1" />
    </g>
  );
}

/* A crystal with a light face, a dark face and a cut tip. */
function Crystal({
  x,
  y,
  w,
  h,
  lean = 0,
  id,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  lean?: number;
  id: string;
}) {
  const shoulder = h * 0.7;
  const l = `${n(x - w + lean * 0.7)} ${n(y - shoulder)}`;
  const m = `${n(x + w * 0.15 + lean * 0.7)} ${n(y - shoulder + w * 0.35)}`;
  const r = `${n(x + w + lean * 0.7)} ${n(y - shoulder - w * 0.1)}`;
  const tip = `${n(x + w * 0.1 + lean)} ${n(y - h)}`;
  const foot = `${n(x + w * 0.15)} ${n(y + w * 0.4)}`;
  return (
    <g strokeLinejoin="round">
      <path
        d={`M${n(x - w)} ${y}L${l}L${tip}L${r}L${n(x + w)} ${n(y)}L${foot}Z`}
        fill={`url(#${id})`}
        stroke="#2a0d45"
        strokeWidth="1.3"
      />
      <path
        d={`M${foot}L${m}L${r}L${n(x + w)} ${n(y)}Z`}
        fill="#4a148c"
        opacity="0.5"
      />
      <path d={`M${m}L${tip}L${r}Z`} fill="#8e3cc4" opacity="0.6" />
      <path d={`M${l}L${tip}L${m}Z`} fill="#fff" opacity="0.5" />
      <path
        d={`M${n(x - w * 0.6)} ${n(y - 1)}L${n(x - w * 0.6 + lean * 0.65)} ${n(y - shoulder + w * 0.4)}`}
        stroke="#fff"
        strokeWidth={n(Math.max(0.6, w * 0.16))}
        strokeLinecap="round"
        opacity="0.7"
      />
    </g>
  );
}

/* ---- The designs ---------------------------------------------------------------- */
export function design(padId: string, side: Side, uid: string): Design {
  const g = (name: string) => `${uid}-${name}`; // unique gradient ids
  const url = (name: string) => `url(#${g(name)})`;

  switch (padId) {
    /* A fresh green leaf with a cut, like a real lily pad. */
    case "pad-meadow": {
      const leaf = LEAVES.meadow;
      return {
        leaf,
        side: "#123f2a",
        ink: "#0b2a1d",
        top: url("leaf"),
        defs: (
          <Round id={g("leaf")} colors={["#c9f285", "#6cc455", "#2c8a45"]} />
        ),
        deco: (
          <>
            <LeafDetail
              leaf={leaf}
              vein="#efffb8"
              fold="#0d4a2c"
              edge="#1d6b3a"
            />
            <Drops
              spots={[
                [60, 47, 3.4],
                [69, 50, 1.9],
                [176, 50, 2.8],
                [150, 43, 2.1],
                [32, 33, 2],
              ]}
            />
          </>
        ),
      };
    }

    /* A green leaf with a big pink lotus in bloom, and a bud. */
    case "pad-lotus": {
      const leaf = LEAVES.lotus;
      return {
        leaf,
        side: "#103a30",
        ink: "#0a2620",
        top: url("leaf"),
        defs: (
          <>
            <Round id={g("leaf")} colors={["#a5e08a", "#46a866", "#1c6b4c"]} />
            <LotusDefs id={uid} />
          </>
        ),
        deco: (
          <>
            <LeafDetail
              leaf={leaf}
              vein="#d4f7b4"
              fold="#0b3a33"
              edge="#5d2f57"
            />
            <Drops
              spots={[
                [92, 52, 2.6],
                [150, 51, 2.2],
                [66, 42, 1.8],
              ]}
            />
          </>
        ),
        over: (
          <>
            <g transform="translate(204 25) scale(0.62)">
              <Lotus id={uid} />
            </g>
            {/* A bud about to open, back left (the frog sits in the middle) */}
            <g transform="translate(34 23) rotate(-8)">
              <ellipse
                cx="1"
                cy="1.5"
                rx="9"
                ry="2.6"
                fill="#08261f"
                opacity="0.5"
              />
              <g stroke="#8c2f68" strokeWidth="0.9" strokeLinejoin="round">
                <path
                  d="M0 0C-10 -4 -8 -16 -2 -21C3 -15 4 -5 0 0Z"
                  fill={`url(#${uid}-petal-back)`}
                />
                <path
                  d="M0 0C10 -4 8 -16 2 -21C-3 -15 -4 -5 0 0Z"
                  fill={`url(#${uid}-petal-back)`}
                />
                <path
                  d="M0 1C-7 -5 -5 -17 0 -24C5 -17 7 -5 0 1Z"
                  fill={`url(#${uid}-petal-front)`}
                />
              </g>
              <path
                d="M-7 -5Q-4 2 0 1.5Q4 2 7 -5Q3 -1 0 -3Q-3 -1 -7 -5Z"
                fill="#3c8f5a"
                stroke="#0b2a1d"
                strokeWidth="0.9"
              />
            </g>
          </>
        ),
      };
    }

    /* A red toadstool cap with white spots. */
    case "pad-mushroom":
      return {
        side: url("stem"),
        ink: "#2b0a12",
        top: url("cap"),
        defs: (
          <>
            <Round id={g("cap")} colors={["#ff8a72", "#e2392f", "#a3151f"]} />
            <Straight
              id={g("stem")}
              colors={["#b99e78", "#f7ead0", "#cdb48c"]}
            />
            <Straight
              id={g("spot")}
              colors={["#ffffff", "#fff3e0", "#dcbfa4"]}
            />
          </>
        ),
        // The gills under the cap
        rim: (
          <>
            {[0, 1].map((k) => (
              <path
                key={k}
                d={Array.from({ length: 44 }, (_, i) => {
                  const x = 8 + i * 5.1 + k * 1.2;
                  const bend = (x - 120) * 0.06;
                  return `M${n(x)} 40Q${n(x - bend * 0.3)} 54 ${n(x - bend)} 68`;
                }).join("")}
                stroke={k ? "#fffaf0" : "#9c8058"}
                strokeWidth={k ? 0.8 : 1.1}
                opacity={k ? 0.6 : 0.75}
                fill="none"
              />
            ))}
          </>
        ),
        deco: (
          <>
            {/* Fine streaks running to the edge */}
            <path
              d={Array.from({ length: 48 }, (_, i) => {
                const [x1, y1] = at(0.62 + (i % 3) * 0.09, i * 7.5);
                const [x2, y2] = at(0.98, i * 7.5);
                return `M${x1} ${y1}L${x2} ${y2}`;
              }).join("")}
              stroke="#7d0f1a"
              strokeWidth="1"
              opacity="0.28"
            />
            {MUSHROOM_SPOTS.map(([r, angle, size]) => {
              const [x, y] = at(r, angle);
              const w = size;
              const h = size * 0.44;
              return (
                <g key={angle} transform={`translate(${x} ${y})`}>
                  <ellipse
                    cx="0.6"
                    cy={n(h * 0.35)}
                    rx={n(w * 1.07)}
                    ry={n(h * 1.06)}
                    fill="#6d0a16"
                    opacity="0.55"
                  />
                  <path
                    d={`M${-w} 0C${-w} ${n(-h * 0.8)} ${n(-w * 0.45)} ${n(-h * 1.1)} ${n(w * 0.1)} ${n(-h)}C${n(w * 0.75)} ${n(-h * 0.95)} ${w} ${n(-h * 0.4)} ${n(w * 0.96)} ${n(h * 0.15)}C${n(w * 0.9)} ${n(h * 0.85)} ${n(w * 0.3)} ${n(h * 0.95)} ${n(-w * 0.2)} ${n(h * 0.92)}C${n(-w * 0.75)} ${n(h * 0.9)} ${-w} ${n(h * 0.5)} ${-w} 0Z`}
                    fill={url("spot")}
                    stroke="#7d1a1f"
                    strokeWidth="0.8"
                  />
                  {size > 6 && (
                    <path
                      d={`M${n(-w * 0.5)} ${n(h * 0.35)}q${n(w * 0.3)} ${n(h * 0.3)} ${n(w * 0.6)} ${n(h * 0.05)}M${n(w * 0.2)} ${n(-h * 0.3)}q${n(w * 0.2)} ${n(h * 0.15)} ${n(w * 0.4)} 0`}
                      stroke="#c9a78a"
                      strokeWidth="0.8"
                      strokeLinecap="round"
                      fill="none"
                    />
                  )}
                </g>
              );
            })}
          </>
        ),
      };

    /* A juicy watermelon slice, seeds and all. */
    case "pad-watermelon":
      return {
        side: url("rind"),
        ink: "#0c2414",
        top: "#b9e79a",
        defs: (
          <>
            <Straight
              id={g("rind")}
              colors={["#5fb354", "#2f7d3b", "#1c5a2e"]}
            />
            <Round id={g("flesh")} colors={["#ff9a8c", "#f2534f", "#cf2b3c"]} />
            <Straight id={g("seed")} colors={["#5a3a30", "#1c0e10"]} />
          </>
        ),
        // Zigzag stripes on the rind
        rim: (
          <path
            d={Array.from({ length: 17 }, (_, i) => {
              const x = 2 + i * 14.6;
              return `M${n(x)} 38l4 5l-3 5l5 5l-3 5l3 10h5l-2 -10l4 -5l-5 -5l4 -5l-3 -5Z`;
            }).join("")}
            fill="#0f4422"
            opacity="0.85"
          />
        ),
        deco: (
          <>
            {/* Rind, then white, then the flesh */}
            <Ring r={0.965} stroke="#4f9d4b" strokeWidth="3.4" opacity="0.55" />
            <Ring r={0.91} fill="#eef9d2" />
            <Ring r={0.885} fill="#ffc4ae" />
            <Ring r={0.865} fill={url("flesh")} />
            {/* Juicy fibers, all pointing at the middle */}
            <path
              d={SPECKS.filter(({ r }) => r < 0.8)
                .map(({ angle, r }) => {
                  const [x1, y1] = at(r, angle);
                  const [x2, y2] = at(r + 0.07, angle + 1.5);
                  return `M${x1} ${y1}L${x2} ${y2}`;
                })
                .join("")}
              stroke="#ffd0c0"
              strokeWidth="1.1"
              strokeLinecap="round"
              opacity="0.5"
            />
            <path d={blob(0.5, 0.05, 7)} fill="#ffb3a4" opacity="0.22" />
            {SEEDS.map(({ x, y, turn }) => (
              <g
                key={`${x}-${y}`}
                transform={`translate(${x} ${y}) scale(1 0.6) rotate(${n(turn)})`}
              >
                <path
                  d="M-5.4 0C-2 -4.2 4.6 -3.6 4.8 0C4.6 3.6 -2 4.2 -5.4 0Z"
                  fill="#a81e30"
                  opacity="0.6"
                  transform="translate(0.5 1.3)"
                />
                <path
                  d="M-4.4 0C-1.6 -3.1 3.8 -2.8 4 0C3.8 2.8 -1.6 3.1 -4.4 0Z"
                  fill={url("seed")}
                />
                <path
                  d="M-1.4 -1.2Q1 -2 2.6 -0.9"
                  stroke="#fff"
                  strokeWidth="0.8"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.6"
                />
              </g>
            ))}
            <Drops
              spots={[
                [38, 44, 2.1],
                [198, 47, 2.3],
                [146, 51, 1.7],
              ]}
              dark="#8e1526"
            />
          </>
        ),
      };

    /* A pink-frosted donut with sprinkles. */
    case "pad-donut":
      return {
        side: url("dough"),
        ink: "#33151d",
        top: url("crust"),
        defs: (
          <>
            <Straight
              id={g("dough")}
              colors={["#c98544", "#f3cd92", "#b9733a", "#8f5227"]}
            />
            <Round id={g("crust")} colors={["#f7d29a", "#e6ac68", "#bb7539"]} />
            <Round id={g("icing")} colors={["#ffc9e6", "#ff8ac6", "#e85aa6"]} />
          </>
        ),
        rim: (
          <path
            d="M10 52Q120 78 230 52"
            stroke="#fff0cf"
            strokeWidth="2.2"
            fill="none"
            opacity="0.6"
          />
        ),
        deco: (
          <>
            {CRUMBS.filter(({ r }) => r > 0.78).map(({ x, y, size }) => (
              <ellipse
                key={`${x}${y}`}
                cx={x}
                cy={y}
                rx={n(1 + size * 1.6)}
                ry="0.8"
                fill="#9c5c2a"
                opacity="0.4"
              />
            ))}
            {/* The icing: its shadow, itself, a lit lip and a glossy streak */}
            <path
              d={blob(0.83, 0.05, 9)}
              transform="translate(0.5 2.4)"
              fill="#7a3a1e"
              opacity="0.5"
            />
            <path
              d={blob(0.83, 0.05, 9)}
              fill={url("icing")}
              stroke="#b83a80"
              strokeWidth="1"
            />
            <path
              d={blob(0.78, 0.045, 9)}
              fill="none"
              stroke="#ffe3f2"
              strokeWidth="1.4"
              opacity="0.55"
            />
            <path d={blob(0.56, 0.04, 7, 40)} fill="#ffd9ec" opacity="0.28" />
            {SPRINKLES.map(({ x, y, angle, pick }, i) => {
              const colors = [
                "#ffffff",
                "#5ad1ff",
                "#ffe14d",
                "#7cf08a",
                "#b47cff",
                "#ff5e6c",
              ];
              return (
                <g
                  key={i}
                  transform={`translate(${x} ${y}) scale(1 0.62) rotate(${n(angle * 3 + pick * 90)})`}
                >
                  <rect
                    x="-3.9"
                    y="-0.6"
                    width="8"
                    height="3.1"
                    rx="1.5"
                    fill="#a52f70"
                    opacity="0.5"
                  />
                  <rect
                    x="-4"
                    y="-1.6"
                    width="8"
                    height="3.2"
                    rx="1.6"
                    fill={colors[i % colors.length]}
                  />
                  <path
                    d="M-2.4 -0.7H2"
                    stroke="#fff"
                    strokeWidth="0.9"
                    strokeLinecap="round"
                    opacity="0.75"
                  />
                </g>
              );
            })}
          </>
        ),
      };

    /* Pepperoni pizza, extra cheese. */
    case "pad-pizza":
      return {
        side: url("bread"),
        ink: "#2c1410",
        top: url("crust"),
        defs: (
          <>
            <Straight
              id={g("bread")}
              colors={["#e2a357", "#b9702f", "#7c4319"]}
            />
            <Round id={g("crust")} colors={["#f3c987", "#e3a356", "#ad6527"]} />
            <Round
              id={g("cheese")}
              colors={["#fff0a0", "#ffcf4a", "#f09a1c"]}
            />
            <Round id={g("meat")} colors={["#ee6a4e", "#c9302c", "#8e1a20"]} />
          </>
        ),
        rim: (
          <path
            d={Array.from(
              { length: 13 },
              (_, i) =>
                `M${14 + i * 17} ${n(57 + Math.sin(i * 2.1) * 4)}q5 -3 10 0`,
            ).join("")}
            stroke="#6a3512"
            strokeWidth="2.6"
            strokeLinecap="round"
            fill="none"
            opacity="0.45"
          />
        ),
        deco: (
          <>
            {/* Toasted spots on the crust */}
            {Array.from({ length: 20 }, (_, i) => {
              const [x, y] = at(0.95, i * 18 + ((i * 7) % 5) * 2);
              return (
                <ellipse
                  key={i}
                  cx={x}
                  cy={y}
                  rx={n(4 + (i % 4))}
                  ry="1.5"
                  fill="#8a4a1a"
                  opacity="0.4"
                />
              );
            })}
            <path d={blob(0.895, 0.018, 13)} fill="#a82318" />
            <path d={blob(0.88, 0.016, 13)} fill="#df4a26" />
            <path
              d={blob(0.84, 0.035, 11)}
              transform="translate(0 1)"
              fill="#b5651a"
              opacity="0.7"
            />
            <path d={blob(0.84, 0.035, 11)} fill={url("cheese")} />
            {/* Melted bubbles, some a bit browned */}
            {CRUMBS.filter(({ r }) => r < 0.78).map(({ x, y, size, pick }) => (
              <ellipse
                key={`${x}${y}`}
                cx={x}
                cy={y}
                rx={n(2.5 + size * 5)}
                ry={n(1 + size * 1.7)}
                fill={pick < 0.3 ? "#d9801a" : "#fff8cc"}
                opacity={pick < 0.3 ? 0.3 : 0.42}
              />
            ))}
            {[
              [0.55, 30],
              [0.7, 100],
              [0.5, 160],
              [0.75, 210],
              [0.35, 270],
              [0.72, 320],
              [0.25, 80],
              [0.74, 60],
              [0.73, 178],
            ].map(([r, angle]) => {
              const [x, y] = at(r, angle);
              return (
                <g key={angle} transform={`translate(${x} ${y})`}>
                  <ellipse
                    cx="0.6"
                    cy="1.5"
                    rx="11"
                    ry="5.2"
                    fill="#9c4a0c"
                    opacity="0.5"
                  />
                  <ellipse rx="10.5" ry="4.9" fill="#7d151c" />
                  <ellipse cy="-0.4" rx="9.6" ry="4.2" fill={url("meat")} />
                  <path
                    d="M-5 -0.6l1.6 0.3M2 1.4l1.8 -0.3M-1 -2l1.4 0.2M4.4 -1.3l1.4 0.3M-3 1.6l1.2 0.2"
                    stroke="#ffb59a"
                    strokeWidth="1"
                    strokeLinecap="round"
                    opacity="0.75"
                  />
                  <path
                    d="M-7.6 -1.6Q-4 -3.8 1 -3.6"
                    stroke="#ffc4a8"
                    strokeWidth="0.8"
                    strokeLinecap="round"
                    fill="none"
                    opacity="0.7"
                  />
                </g>
              );
            })}
            {[
              [0.62, 80, -20],
              [0.45, 190, 25],
              [0.8, 142, -35],
              [0.8, 12, 30],
            ].map(([r, angle, turn]) => {
              const [x, y] = at(r, angle);
              return (
                <g
                  key={angle}
                  transform={`translate(${x} ${y}) rotate(${turn})`}
                >
                  <path
                    d="M-7 0.8Q0 -3.6 7 0.8Q0 4.6 -7 0.8Z"
                    fill="#8a4a0c"
                    opacity="0.4"
                  />
                  <path
                    d="M-7 0Q0 -4.4 7 0Q0 3.6 -7 0Z"
                    fill="#2f8a3e"
                    stroke="#12441f"
                    strokeWidth="0.7"
                  />
                  <path
                    d="M-5.6 0H5.4M-2 0l1.6 -1.6M1 0l1.6 -1.4M-2 0l1.6 1.4M1 0l1.6 1.2"
                    stroke="#a8e08a"
                    strokeWidth="0.6"
                    opacity="0.8"
                  />
                </g>
              );
            })}
          </>
        ),
      };

    /* Gooey green slime that drips over the edge. */
    case "pad-slime":
      return {
        side: url("goo"),
        ink: "#0f3312",
        top: url("slime"),
        shine: 0.6,
        defs: (
          <>
            <Round id={g("slime")} colors={["#e6ff9c", "#93e04a", "#3fa52c"]} />
            <Straight
              id={g("drip")}
              colors={["#226b22", "#5fc03a", "#8be04e", "#3f9d2c"]}
            />
            <Straight
              id={g("goo")}
              colors={["#8be04e", "#3f9d2c", "#1f6b22"]}
            />
            <radialGradient id={g("bubble")} cx="0.4" cy="0.35" r="0.65">
              <stop offset="0.3" stopColor="#f8ffd8" stopOpacity="0.1" />
              <stop offset="1" stopColor="#f2ffc2" stopOpacity="0.75" />
            </radialGradient>
          </>
        ),
        rim: (
          <path
            d="M16 55Q60 69 120 69"
            stroke="#d9ff9a"
            strokeWidth="2"
            fill="none"
            opacity="0.5"
          />
        ),
        deco: (
          <>
            {/* Thick folds of goo */}
            <path d={blob(0.8, 0.05, 6)} fill="#2f8a24" opacity="0.22" />
            <path d={blob(0.74, 0.055, 6, 20)} fill="#c8f76e" opacity="0.35" />
            <path d={blob(0.46, 0.07, 5, 60)} fill="#f0ffb0" opacity="0.35" />
            {/* Bubbles trapped inside */}
            {[
              [0.5, 40, 6],
              [0.7, 140, 5],
              [0.35, 200, 3.6],
              [0.8, 70, 4],
              [0.82, 168, 3.2],
              [0.62, 112, 2.6],
              [0.84, 20, 4.4],
              [0.75, 205, 4],
              [0.9, 110, 2.4],
              [0.66, 330, 3.4],
              [0.72, 52, 2],
            ].map(([r, angle, size]) => {
              const [x, y] = at(r, angle);
              return (
                <g key={angle} transform={`translate(${x} ${y})`}>
                  <ellipse
                    cx="0.4"
                    cy={n(size * 0.3)}
                    rx={size}
                    ry={n(size * 0.62)}
                    fill="#1f6b1c"
                    opacity="0.35"
                  />
                  <ellipse
                    rx={size}
                    ry={n(size * 0.64)}
                    fill={url("bubble")}
                    stroke="#f6ffd6"
                    strokeWidth="0.7"
                  />
                  <ellipse
                    cx={n(-size * 0.35)}
                    cy={n(-size * 0.25)}
                    rx={n(size * 0.26)}
                    ry={n(size * 0.15)}
                    fill="#fff"
                  />
                </g>
              );
            })}
            {/* Wet, glossy streaks */}
            <path
              d="M34 24Q62 12 98 11"
              stroke="#fff"
              strokeWidth="3.4"
              strokeLinecap="round"
              fill="none"
              opacity="0.6"
            />
            <path
              d="M108 10.5h9"
              stroke="#fff"
              strokeWidth="2.8"
              strokeLinecap="round"
              opacity="0.55"
            />
          </>
        ),
        over: (
          <g className="fp-drips">
            {[
              [42, 14],
              [96, 20],
              [150, 11],
              [196, 16],
            ].map(([x, length]) => (
              <g
                key={x}
                transform={`translate(0 ${n(dripTop(x))}) translate(0 -62)`}
              >
                <path
                  d={`M${x - 9} 62Q${x - 5} 63 ${x - 4.6} ${62 + length * 0.6}C${x - 7} ${68 + length} ${x - 3} ${72 + length} ${x} ${72 + length}C${x + 3} ${72 + length} ${x + 7} ${68 + length} ${x + 4.6} ${62 + length * 0.6}Q${x + 5} 63 ${x + 9} 62`}
                  fill={url("drip")}
                  stroke="#0f3312"
                  strokeWidth="1.8"
                />
                <path
                  d={`M${x - 2} ${64 + length * 0.5}v${length * 0.35}`}
                  stroke="#efffc4"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  opacity="0.8"
                />
              </g>
            ))}
          </g>
        ),
      };

    /* Ice, with cracks, snowflakes and glints. */
    case "pad-frost":
      return {
        side: url("cold"),
        ink: "#0f2c4a",
        top: url("ice"),
        shine: 1,
        defs: (
          <>
            <linearGradient id={g("ice")} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f6fdff" />
              <stop offset="0.45" stopColor="#bfe7fa" />
              <stop offset="1" stopColor="#62b2e0" />
            </linearGradient>
            <Straight
              id={g("cold")}
              colors={["#c8f0ff", "#58aedd", "#2a6fa8"]}
            />
          </>
        ),
        // Clear and cloudy blocks in the thickness of the ice
        rim: (
          <>
            <path
              d={Array.from(
                { length: 15 },
                (_, i) =>
                  `M${4 + i * 16} 38l${4 + (i % 3) * 3} 30h${3 + (i % 4) * 2}l-4 -30Z`,
              ).join("")}
              fill="#fff"
              opacity="0.35"
            />
            <path
              d={Array.from(
                { length: 12 },
                (_, i) => `M${12 + i * 19} 40l${(i % 3) * 2 - 2} 26`,
              ).join("")}
              stroke="#1f5f96"
              strokeWidth="1"
              opacity="0.5"
            />
          </>
        ),
        deco: (
          <>
            {/* Flat faces, deep in the ice */}
            <g fill="#fff">
              <path d="M6 30L60 8L92 22L52 44Z" opacity="0.3" />
              <path d="M92 22L150 6L176 24L130 34Z" opacity="0.22" />
              <path d="M130 34L176 24L226 44L160 58Z" opacity="0.14" />
            </g>
            <g fill="#2f86bd">
              <path d="M52 44L92 22L130 34L104 58Z" opacity="0.14" />
              <path d="M176 24L220 14L236 36L226 44Z" opacity="0.2" />
            </g>
            {/* Cracks: a dark line deep down and a white one on the surface */}
            <path
              d={ICE_CRACKS}
              transform="translate(0.5 0.9)"
              stroke="#2f7fb5"
              strokeWidth="1.1"
              fill="none"
              strokeLinejoin="round"
              opacity="0.6"
            />
            <path
              d={ICE_CRACKS}
              stroke="#fff"
              strokeWidth="0.75"
              fill="none"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            {/* Frost that gathered along the edge */}
            <Ring
              r={0.975}
              stroke="#fff"
              strokeWidth="5"
              strokeDasharray="17 5 9 3 24 8 5 4"
              strokeLinecap="round"
              opacity="0.6"
            />
            {SPECKS.filter(({ r }) => r > 0.72).map(({ x, y, size }) => (
              <ellipse
                key={`${x}${y}`}
                cx={x}
                cy={y}
                rx={n(0.8 + size * 1.5)}
                ry={n(0.5 + size * 0.7)}
                fill="#fff"
                opacity="0.75"
              />
            ))}
            <Snowflake x={36} y={27} s={1.3} />
            <Snowflake x={204} y={31} s={1.45} />
            <Snowflake x={106} y={50} s={1.05} />
            <Snowflake x={72} y={47} s={0.75} />
            <Snowflake x={172} y={49} s={0.8} />
            <Sparkle x={188} y={50} size={5} />
            <Sparkle x={54} y={40} size={4} delay={0.8} />
          </>
        ),
      };

    /* A fluffy cloud to float on. */
    case "pad-cloud": {
      const puffs = [
        [270, 14],
        [240, 15],
        [300, 15],
        [210, 15],
        [330, 15],
        [180, 16],
        [0, 16],
        [20, 15],
        [160, 15],
        [143, 16],
        [37, 16],
        [126, 17],
        [54, 17],
        [108, 18],
        [72, 18],
        [90, 19],
      ].map(([angle, r]) => [...at(0.93, angle), r]);
      return {
        side: "#c9cdf2",
        top: "#ffffff",
        outline: false,
        shine: 0,
        className: "fp-cloud",
        defs: (
          <>
            <radialGradient id={g("puff")} cx="0.42" cy="0.3" r="0.75">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.55" stopColor="#f2f3ff" />
              <stop offset="1" stopColor="#aeb2e6" />
            </radialGradient>
            <Round id={g("fluff")} colors={["#ffffff", "#fbfbff", "#dfe2fa"]} />
          </>
        ),
        under: (
          <>
            {puffs.map(([x, y, r], i) => (
              <circle
                key={`o${i}`}
                cx={x}
                cy={y + 4}
                r={r + 1.3}
                fill="#2b2459"
              />
            ))}
            <ellipse {...SIDE} fill="#c9cdf2" />
            {puffs.map(([x, y, r], i) => (
              <circle
                key={`f${i}`}
                cx={x}
                cy={y + 4}
                r={r}
                fill={url("puff")}
              />
            ))}
          </>
        ),
        deco: <ellipse {...TOP} fill={url("fluff")} />,
        over: (
          <g fill="none" strokeLinecap="round">
            {/* Soft curls where one puff folds over the next */}
            <path
              d="M22 38q4 8 13 5M46 50q6 7 15 2M78 55q7 6 15 1M112 57q8 6 16 0M146 55q8 5 14 -2M176 49q9 4 14 -4M204 41q9 2 12 -6"
              stroke="#a3a8e0"
              strokeWidth="1.7"
              opacity="0.75"
            />
            <path
              d="M30 25q10 -8 24 -6M150 12q16 -2 28 4M66 40q9 5 18 1q3 -4 -2 -5M158 41q8 4 16 0q3 -4 -2 -5"
              stroke="#c4c8f0"
              strokeWidth="1.6"
              opacity="0.8"
            />
            <path
              d="M14 28q3 -8 11 -10M214 20q9 3 11 10"
              stroke="#fff"
              strokeWidth="2.4"
            />
          </g>
        ),
      };
    }

    /* A geode: dark rock full of purple crystals. */
    case "pad-crystal":
      return {
        side: url("rock"),
        ink: "#14081f",
        top: url("inside"),
        shine: 0.5,
        defs: (
          <>
            <Straight
              id={g("gem")}
              colors={["#f7dcff", "#c069e0", "#6a1b9a"]}
            />
            <Straight
              id={g("rock")}
              colors={["#7a6a8c", "#463656", "#231730"]}
            />
            <Round
              id={g("inside")}
              colors={["#b24fd8", "#5b2390", "#241038"]}
            />
          </>
        ),
        // Layers in the stone, like agate
        rim: (
          <g fill="none">
            <path
              d="M6 45Q60 66 120 65T234 45"
              stroke="#d9a5ee"
              strokeWidth="1.6"
              opacity="0.6"
            />
            <path
              d="M6 49Q70 70 130 68T234 48"
              stroke="#1c1028"
              strokeWidth="1.3"
              opacity="0.6"
            />
            <path
              d="M22 52l6 6M58 60l4 6M188 60l-3 6M216 52l-5 6"
              stroke="#1c1028"
              strokeWidth="1.2"
              opacity="0.7"
            />
          </g>
        ),
        deco: (
          <>
            {/* The rough stone edge and bright bands inside it */}
            <Ring r={0.965} stroke="#57456a" strokeWidth="7" />
            <path
              d={blob(0.9, 0.02, 17)}
              fill="none"
              stroke="#f0d2ff"
              strokeWidth="1.6"
              opacity="0.8"
            />
            <path
              d={blob(0.86, 0.02, 17, 60)}
              fill="none"
              stroke="#a55fd0"
              strokeWidth="2.2"
              opacity="0.8"
            />
            {GEMS.map(({ x, y, size, angle, pick }, i) => (
              <Crystal
                key={i}
                x={x}
                y={y + 3}
                w={3.2 + size * 2.4}
                h={9 + pick * 8}
                lean={Math.cos(angle) * 3}
                id={g("gem")}
              />
            ))}
            <Sparkle x={96} y={44} size={4.5} />
            <Sparkle x={150} y={30} size={4} delay={1.1} />
          </>
        ),
        over: (
          <>
            <Crystal x={34} y={42} w={6} h={25} lean={-3} id={g("gem")} />
            <Crystal x={20} y={40} w={8} h={36} lean={-5} id={g("gem")} />
            <Crystal x={43} y={48} w={4.5} h={15} lean={2} id={g("gem")} />
            <Crystal x={206} y={42} w={6} h={26} lean={3} id={g("gem")} />
            <Crystal x={220} y={40} w={8.5} h={37} lean={5} id={g("gem")} />
            <Crystal x={197} y={48} w={4.5} h={14} lean={-2} id={g("gem")} />
            <Sparkle x={16} y={10} size={4} delay={0.5} />
            <Sparkle x={225} y={9} size={4} delay={1.4} />
          </>
        ),
      };

    /* A spinning vinyl record. */
    case "pad-record":
      return {
        side: url("edge"),
        ink: "#050308",
        top: url("vinyl"),
        defs: (
          <>
            <Round id={g("vinyl")} colors={["#3a3744", "#1d1b24", "#0d0c12"]} />
            <Straight
              id={g("edge")}
              colors={["#5c5868", "#1a181f", "#0a090d"]}
            />
            <Round id={g("label")} colors={["#ff8a7a", "#e53935", "#a81a24"]} />
          </>
        ),
        rim: (
          <path
            d="M30 57Q80 69 130 68.5"
            stroke="#b9b4cc"
            strokeWidth="1.6"
            fill="none"
            opacity="0.7"
          />
        ),
        deco: (
          <>
            {/* Fine grooves, with a gap between the songs */}
            {Array.from({ length: 27 }, (_, i) => 0.97 - i * 0.0235)
              .filter((_, i) => i % 8 !== 6)
              .map((r, i) => (
                <Ring
                  key={r}
                  r={r}
                  stroke={i % 2 ? "#4a4656" : "#08070b"}
                  strokeWidth="0.75"
                  opacity="0.9"
                />
              ))}
            {/* The light catching the grooves, going round and round. */}
            <g
              transform="translate(120 32) scale(1 0.228)"
              className="fp-motion"
            >
              <g>
                {[
                  [44, 0.07, "#fff"],
                  [28, 0.12, "#d8ccff"],
                  [11, 0.2, "#fff"],
                ].map(([w, opacity, color]) => (
                  <path
                    key={String(w)}
                    d={`M0 0L${-Number(w)} -112L${w} -112ZM0 0L${-Number(w)} 112L${w} 112Z`}
                    fill={String(color)}
                    opacity={opacity}
                  />
                ))}
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  from="0"
                  to="360"
                  dur="3s"
                  repeatCount="indefinite"
                />
              </g>
            </g>
            <Ring r={0.315} fill="#08070b" />
            <Ring r={0.3} fill={url("label")} />
            <Ring r={0.27} stroke="#ffd0c8" strokeWidth="0.8" opacity="0.9" />
            <Ring r={0.17} stroke="#ffd0c8" strokeWidth="0.8" opacity="0.7" />
            <path
              d="M104 27.6h32M109 36.6h22M113 38.6h14"
              stroke="#ffe6df"
              strokeWidth="1"
              strokeLinecap="round"
              opacity="0.8"
            />
            <ellipse cx="120" cy="32" rx="4" ry="1.4" fill="#f5f0ff" />
            <ellipse cx="120" cy="32.2" rx="2.8" ry="0.9" fill="#0a0810" />
          </>
        ),
      };

    /* Real gold, with jewels around the rim and a shine sweeping across. */
    case "pad-gold":
      return {
        side: url("goldSide"),
        ink: "#3a2000",
        top: url("gold"),
        shine: 1,
        defs: (
          <>
            <linearGradient id={g("gold")} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#fff9c9" />
              <stop offset="0.3" stopColor="#ffd95e" />
              <stop offset="0.55" stopColor="#f0b429" />
              <stop offset="0.75" stopColor="#ffe07a" />
              <stop offset="1" stopColor="#a96f05" />
            </linearGradient>
            <Straight
              way="x"
              id={g("goldSide")}
              colors={["#6e4300", "#e0a526", "#ffe48a", "#d1921a", "#6e4300"]}
            />
          </>
        ),
        rim: (
          <>
            <path
              d="M6 43Q120 80 234 43"
              transform="translate(0 2)"
              stroke="#5c3600"
              strokeWidth="1"
              fill="none"
              opacity="0.6"
            />
          </>
        ),
        deco: (
          <>
            {/* Brushed metal */}
            {[0.95, 0.91, 0.66, 0.6, 0.54, 0.48, 0.42, 0.36, 0.3].map(
              (r, i) => (
                <Ring
                  key={r}
                  r={r}
                  stroke={i % 2 ? "#fff6c4" : "#9c6a00"}
                  strokeWidth="0.8"
                  opacity="0.4"
                />
              ),
            )}
            {/* An engraved band: a groove, leaves all around, a groove */}
            <Ring r={0.88} stroke="#8a5a00" strokeWidth="1.6" />
            <Ring r={0.865} stroke="#fff9d4" strokeWidth="0.9" />
            <Ring r={0.71} stroke="#8a5a00" strokeWidth="1.4" />
            <Ring r={0.695} stroke="#fff9d4" strokeWidth="0.9" />
            {Array.from({ length: 36 }, (_, i) => {
              const a = i * 10;
              const [x1, y1] = at(0.8, a - 4);
              const [x2, y2] = at(0.8, a + 4);
              const [ox, oy] = at(0.85, a + 1);
              const [ix, iy] = at(0.745, a + 1);
              return (
                <g key={a}>
                  <path
                    d={`M${x1} ${y1}Q${ox} ${oy} ${x2} ${y2}Q${ix} ${iy} ${x1} ${y1}Z`}
                    transform="translate(0 0.7)"
                    fill="#fffbe0"
                    opacity="0.85"
                  />
                  <path
                    d={`M${x1} ${y1}Q${ox} ${oy} ${x2} ${y2}Q${ix} ${iy} ${x1} ${y1}Z`}
                    fill="#a87008"
                  />
                </g>
              );
            })}
            <g className="fp-motion" transform="skewX(-25)">
              <rect
                x="-60"
                y="0"
                width="26"
                height="70"
                fill="#fff"
                opacity="0.4"
              >
                <animate
                  attributeName="x"
                  from="-60"
                  to="300"
                  dur="2.8s"
                  repeatCount="indefinite"
                />
              </rect>
              <rect
                x="-28"
                y="0"
                width="6"
                height="70"
                fill="#fff"
                opacity="0.4"
              >
                <animate
                  attributeName="x"
                  from="-28"
                  to="332"
                  dur="2.8s"
                  repeatCount="indefinite"
                />
              </rect>
            </g>
            <Sparkle x={40} y={24} size={5} />
            <Sparkle x={200} y={42} size={4.5} delay={0.9} />
          </>
        ),
        // Jewels set into the side
        over: (
          <>
            {[15, 30, 45, 60, 75, 90, 105, 120, 135, 150, 165].map(
              (angle, i) => {
                const [x, y] = at(1, angle, BAND);
                if (i % 2)
                  return (
                    <g key={angle}>
                      <circle cx={x} cy={y} r="1.9" fill="#7a4a00" />
                      <circle
                        cx={x - 0.3}
                        cy={y - 0.4}
                        r="1.4"
                        fill="#fff3b0"
                      />
                    </g>
                  );
                const [light, main, dark] = [
                  ["#ff9d94", "#e53935", "#8e0f1c"],
                  ["#9fd4ff", "#1e88e5", "#0b3d8a"],
                  ["#b2f5b0", "#2fa84a", "#0d5a25"],
                ][(i / 2) % 3];
                return (
                  <g
                    key={angle}
                    transform={`translate(${x} ${y}) scale(0.88 0.7)`}
                  >
                    <path
                      d="M0 -6.4L6.4 0L0 6.4L-6.4 0Z"
                      fill="#fff0a8"
                      stroke="#5c3600"
                      strokeWidth="0.9"
                    />
                    <path d="M0 -4.8L4.8 0L0 4.8L-4.8 0Z" fill={main} />
                    <path d="M0 -4.8L-4.8 0L-1.9 0L0 -1.9Z" fill={light} />
                    <path d="M0 4.8L4.8 0L1.9 0L0 1.9Z" fill={dark} />
                    <circle cx="-1.6" cy="-1.8" r="0.7" fill="#fff" />
                  </g>
                );
              },
            )}
          </>
        ),
      };

    /* Cooling lava: dark rock with glowing cracks and floating embers. */
    case "pad-lava":
      return {
        side: url("basalt"),
        ink: "#100607",
        top: url("crust"),
        shine: 0.45,
        defs: (
          <>
            <Round id={g("crust")} colors={["#6b4038", "#3d2424", "#1d1012"]} />
            <Straight
              id={g("basalt")}
              colors={["#5a3632", "#2a1718", "#4a1508"]}
            />
            <radialGradient id={g("pool")}>
              <stop offset="0" stopColor="#fffbd0" />
              <stop offset="0.4" stopColor="#ffc02e" />
              <stop offset="0.8" stopColor="#ff6a00" />
              <stop offset="1" stopColor="#a81c00" />
            </radialGradient>
            <radialGradient id={g("heat")}>
              <stop offset="0" stopColor="#ff7a1a" stopOpacity="0.6" />
              <stop offset="1" stopColor="#ff4a00" stopOpacity="0" />
            </radialGradient>
          </>
        ),
        // Lava glowing through the cracks in the side
        rim: (
          <g
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="fp-glow"
          >
            {[
              ["#c22a00", 4],
              ["#ff8a1a", 2],
              ["#ffe79a", 0.8],
            ].map(([color, width]) => (
              <path
                key={color}
                d="M34 48l5 5l-3 6M74 56l-4 5l5 6M118 58l5 4l-4 6M164 57l-3 5l6 4M204 49l-6 5l3 6"
                stroke={String(color)}
                strokeWidth={width}
              />
            ))}
          </g>
        ),
        deco: (
          <>
            {/* Bumps and pits in the rock */}
            {SPECKS.map(({ x, y, size, pick }) => (
              <g key={`${x}${y}`}>
                <ellipse
                  cx={x}
                  cy={y}
                  rx={n(2 + size * 4)}
                  ry={n(0.9 + size * 1.3)}
                  fill={pick < 0.5 ? "#140a0b" : "#8a5a4c"}
                  opacity={pick < 0.5 ? 0.5 : 0.35}
                />
              </g>
            ))}
            <g className="fp-glow">
              <ellipse cx="62" cy="46" rx="34" ry="11" fill={url("heat")} />
              <ellipse cx="188" cy="46" rx="32" ry="10" fill={url("heat")} />
              <ellipse
                cx="120"
                cy="30"
                rx="60"
                ry="16"
                fill={url("heat")}
                opacity="0.6"
              />
            </g>
            <g
              className="fp-glow"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path
                d={LAVA_CRACKS}
                stroke="#8e1a00"
                strokeWidth="5"
                opacity="0.7"
              />
              <path d={LAVA_CRACKS} stroke="#ff6200" strokeWidth="2.8" />
              <path d={LAVA_CRACKS} stroke="#ffe38a" strokeWidth="1.1" />
            </g>
            {[
              [62, 47, 11, 3.6],
              [190, 47, 9, 3],
              [28, 35, 5, 1.8],
            ].map(([x, y, rx, ry]) => (
              <g key={x}>
                <ellipse
                  cx={x}
                  cy={y}
                  rx={rx + 1.6}
                  ry={ry + 0.9}
                  fill="#120607"
                />
                <ellipse
                  cx={x}
                  cy={y + 0.3}
                  rx={rx}
                  ry={ry}
                  fill={url("pool")}
                  className="fp-glow"
                />
              </g>
            ))}
          </>
        ),
        over: (
          <g className="fp-motion">
            {[
              [40, 0, 2],
              [70, 1.7, 1.3],
              [96, 0.7, 1.7],
              [176, 1.3, 2.1],
              [196, 2, 1.2],
              [210, 0.4, 1.6],
            ].map(([x, delay, size]) => (
              <g key={x}>
                <circle
                  cx={x}
                  cy="40"
                  r={size * 2.2}
                  fill="#ff6a00"
                  opacity="0"
                >
                  <animate
                    attributeName="cy"
                    from="44"
                    to="-18"
                    dur="2.4s"
                    begin={`${delay}s`}
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0;0.35;0"
                    dur="2.4s"
                    begin={`${delay}s`}
                    repeatCount="indefinite"
                  />
                </circle>
                <circle cx={x} cy="40" r={size} fill="#ffd166" opacity="0">
                  <animate
                    attributeName="cy"
                    from="44"
                    to="-18"
                    dur="2.4s"
                    begin={`${delay}s`}
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0;1;0"
                    dur="2.4s"
                    begin={`${delay}s`}
                    repeatCount="indefinite"
                  />
                </circle>
              </g>
            ))}
          </g>
        ),
      };

    /* Concentric rainbow rings. */
    case "pad-rainbow": {
      const bands = [
        ["#ff4d4d", "#ff9a8f", "#c01f3a"],
        ["#ff9f1c", "#ffcf7a", "#d56a00"],
        ["#ffe14d", "#fff6b8", "#dba400"],
        ["#5ee06a", "#b4f7b4", "#259a48"],
        ["#4fb5ff", "#b4e0ff", "#1c6fd0"],
        ["#9b6bff", "#d3bcff", "#5a2bc8"],
      ];
      return {
        side: url("sides"),
        ink: "#2a0d36",
        top: bands[0][0],
        shine: 1,
        defs: (
          <Straight
            way="x"
            id={g("sides")}
            colors={bands.map(([main]) => main)}
          />
        ),
        rim: (
          <>
            <path
              d="M6 41Q120 78 234 41"
              stroke="#fff"
              strokeWidth="1.6"
              fill="none"
              opacity="0.5"
            />
            <path
              d={Array.from(
                { length: 20 },
                (_, i) => `M${12 + i * 11.4} 40l${n((i - 10) * -0.4)} 28`,
              ).join("")}
              stroke="#fff"
              strokeWidth="0.8"
              opacity="0.22"
            />
          </>
        ),
        deco: (
          <>
            {/* Every band is a rounded ridge: dark, then its color, then light */}
            {bands.map(([main, light, dark], i) => {
              const r = 1 - i * 0.14;
              return (
                <g key={main}>
                  <Ring r={r} fill={dark} />
                  <Ring r={r - 0.014} fill={main} />
                  <Ring
                    r={r - 0.055}
                    stroke={light}
                    strokeWidth="2.2"
                    opacity="0.75"
                  />
                  <Ring
                    r={r - 0.05}
                    stroke="#fff"
                    strokeWidth="0.8"
                    opacity="0.55"
                  />
                </g>
              );
            })}
            <Ring r={0.17} fill="#fff" opacity="0.85" />
            <Ring r={0.11} fill="#fff8e0" />
            {/* Sugar glitter */}
            {SPECKS.filter((_, i) => i % 2).map(({ x, y, size }) => (
              <ellipse
                key={`${x}${y}`}
                cx={x}
                cy={y}
                rx={n(0.5 + size * 0.8)}
                ry={n(0.35 + size * 0.4)}
                fill="#fff"
                opacity="0.8"
              />
            ))}
            <Sparkle x={44} y={40} size={5.5} />
            <Sparkle x={198} y={28} size={4.5} delay={0.9} />
            <Sparkle x={150} y={53} size={3.5} delay={1.4} />
          </>
        ),
      };
    }

    /* Deep space: a nebula and twinkling stars. */
    case "pad-galaxy":
      return {
        side: url("night"),
        ink: "#05020f",
        top: url("space"),
        shine: 0.35,
        defs: (
          <>
            <Round id={g("space")} colors={["#5a2aa8", "#26105c", "#080420"]} />
            <Straight
              id={g("night")}
              colors={["#5b34a8", "#1b0f46", "#0a0524"]}
            />
            <radialGradient id={g("core")}>
              <stop offset="0" stopColor="#fffbe6" />
              <stop offset="0.25" stopColor="#ffd9f4" stopOpacity="0.85" />
              <stop offset="1" stopColor="#c45cff" stopOpacity="0" />
            </radialGradient>
            {[
              ["pink", "#ff4fd8"],
              ["cyan", "#2de2e6"],
              ["gold", "#ffb84d"],
            ].map(([name, color]) => (
              <radialGradient key={name} id={g(name)}>
                <stop offset="0" stopColor={color} stopOpacity="0.75" />
                <stop offset="1" stopColor={color} stopOpacity="0" />
              </radialGradient>
            ))}
          </>
        ),
        rim: (
          <>
            {Array.from({ length: 26 }, (_, i) => (
              <circle
                key={i}
                cx={10 + i * 8.8}
                cy={n(
                  51 + Math.sin(i * 2.7) * 8 + (1 - Math.abs(i - 13) / 13) * 8,
                )}
                r={i % 4 ? 0.7 : 1.2}
                fill="#fff"
                opacity="0.85"
              />
            ))}
          </>
        ),
        deco: (
          <>
            {/* Clouds of gas */}
            <ellipse cx="70" cy="38" rx="56" ry="15" fill={url("pink")} />
            <ellipse cx="172" cy="26" rx="56" ry="14" fill={url("cyan")} />
            <ellipse
              cx="128"
              cy="49"
              rx="48"
              ry="9"
              fill={url("gold")}
              opacity="0.7"
            />
            <ellipse
              cx="204"
              cy="42"
              rx="32"
              ry="10"
              fill={url("pink")}
              opacity="0.8"
            />
            <ellipse
              cx="38"
              cy="24"
              rx="32"
              ry="9"
              fill={url("cyan")}
              opacity="0.7"
            />
            {/* The arms of the galaxy, turning out from its bright heart */}
            <g fill="none" stroke="#e2a8ff" strokeLinecap="round">
              {[0, 180].flatMap((turn) =>
                [13, 9, 5, 2].map((width) => (
                  <path
                    key={`${turn}-${width}`}
                    d={`M${Array.from({ length: 22 }, (_, i) => at(0.1 + i * 0.037, turn + i * 13).join(" ")).join("L")}`}
                    strokeWidth={width}
                    opacity="0.09"
                  />
                )),
              )}
            </g>
            {/* Star dust along the arms */}
            {ARM_STARS.map(({ x, y, size }, i) => (
              <circle
                key={i}
                cx={x}
                cy={y}
                r={size}
                fill="#fff"
                opacity="0.8"
              />
            ))}
            <ellipse cx="120" cy="32" rx="34" ry="9" fill={url("core")} />
            {STARS.map(({ x, y, size, pick }, i) => (
              <circle
                key={i}
                cx={x}
                cy={y}
                r={n(i % 9 === 0 ? 1.5 : 0.45 + size * 0.6)}
                fill={pick < 0.2 ? "#ffd9a0" : pick < 0.4 ? "#b8ecff" : "#fff"}
                className={i % 6 === 0 ? "fp-twinkle" : undefined}
                style={
                  i % 6 === 0
                    ? { animationDelay: `${(i % 7) * 0.3}s` }
                    : undefined
                }
              />
            ))}
            {/* A little planet with a ring */}
            <g transform="translate(204 38)">
              <ellipse
                rx="10"
                ry="2.2"
                fill="none"
                stroke="#ffe2b0"
                strokeWidth="1.3"
                transform="rotate(-14)"
              />
              <circle r="5" fill="#ff9d5c" />
              <path
                d="M-5 0a5 5 0 0 0 10 0q-5 3 -10 0Z"
                fill="#b2405e"
                opacity="0.8"
              />
              <circle cx="-1.6" cy="-1.8" r="1.2" fill="#ffe6c4" />
              <path
                d="M-9.7 2.4Q0 3.6 9.7 -2.4"
                fill="none"
                stroke="#ffe2b0"
                strokeWidth="1.3"
              />
            </g>
            <Sparkle x={58} y={44} size={5} />
            <Sparkle x={182} y={48} size={4} delay={1.2} color="#ffe9fb" />
            <Sparkle x={34} y={30} size={3.5} delay={0.6} color="#c8f6ff" />
          </>
        ),
      };

    /* Glowing neon rings on a synthwave grid. */
    case "pad-neon":
      return {
        side: url("body"),
        ink: "#07010f",
        top: url("floor"),
        shine: 0.4,
        defs: (
          <>
            <Round id={g("floor")} colors={["#3d1280", "#1d0748", "#0a021f"]} />
            <Straight
              id={g("body")}
              colors={["#3a1470", "#14052e", "#090216"]}
            />
            <filter id={g("glow")} x="-20%" y="-50%" width="140%" height="200%">
              <feGaussianBlur stdDeviation="2.2" />
            </filter>
          </>
        ),
        // A glowing tube around the side
        rim: (
          <g fill="none" className="fp-glow">
            <path
              d="M6 42A114 26 0 0 0 234 42"
              transform="translate(0 -1)"
              stroke="#ff2fd6"
              strokeWidth="4.6"
              opacity="0.45"
            />
            <path
              d="M6 42A114 26 0 0 0 234 42"
              transform="translate(0 -1)"
              stroke="#ff7ae6"
              strokeWidth="2"
            />
            <path
              d="M6 42A114 26 0 0 0 234 42"
              transform="translate(0 -1)"
              stroke="#fff"
              strokeWidth="0.7"
            />
          </g>
        ),
        deco: (
          <>
            {/* Grid lines, like a road racing to the horizon. */}
            <g stroke="#a04bff" strokeWidth="0.8">
              {Array.from({ length: 19 }, (_, i) => (i - 9) * 13).map(
                (offset) => (
                  <path
                    key={offset}
                    d={`M${n(120 + offset * 0.35)} 6L${n(120 + offset * 1.7)} 58`}
                    opacity="0.55"
                  />
                ),
              )}
              {[8, 11, 15, 20, 26, 33.5, 42, 51.5].map((y) => (
                <path key={y} d={`M0 ${y}H240`} opacity={n(0.3 + y / 130)} />
              ))}
            </g>
            <g className="fp-glow">
              {[
                [0.84, "#ff2fd6", "#ffa8f0"],
                [0.58, "#2de2e6", "#b4fbff"],
              ].map(([r, color, light]) => (
                <g key={color}>
                  <Ring
                    r={Number(r)}
                    stroke={String(color)}
                    strokeWidth="6"
                    filter={url("glow")}
                  />
                  <Ring r={Number(r)} stroke={String(color)} strokeWidth="3" />
                  <Ring
                    r={Number(r)}
                    stroke={String(light)}
                    strokeWidth="1.2"
                  />
                </g>
              ))}
            </g>
            {/* Lights where the lines cross the rings */}
            {[12, 48, 90, 132, 168, 205, 335].map((angle) => {
              const [x, y] = at(0.71, angle);
              return (
                <g key={angle}>
                  <ellipse
                    cx={x}
                    cy={y}
                    rx="3.4"
                    ry="1.8"
                    fill="#ffe14d"
                    opacity="0.35"
                  />
                  <ellipse cx={x} cy={y} rx="1.5" ry="0.9" fill="#fffbd6" />
                </g>
              );
            })}
          </>
        ),
      };

    /* A flying saucer, with blinking lights and a tractor beam. */
    case "pad-ufo":
      return {
        side: url("hull"),
        ink: "#10131f",
        top: url("deck"),
        shine: 1,
        defs: (
          <>
            <Straight
              way="x"
              id={g("hull")}
              colors={["#394156", "#8a95ad", "#e6ecf7", "#98a3ba", "#394156"]}
            />
            <linearGradient id={g("deck")} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#fbfdff" />
              <stop offset="0.45" stopColor="#c3ccdd" />
              <stop offset="0.6" stopColor="#e4eaf5" />
              <stop offset="1" stopColor="#7f8aa3" />
            </linearGradient>
            <linearGradient id={g("beam")} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#a6ffb4" stopOpacity="0.75" />
              <stop offset="1" stopColor="#8dffa0" stopOpacity="0.12" />
            </linearGradient>
            <radialGradient id={g("hatch")}>
              <stop offset="0" stopColor="#eafff0" />
              <stop offset="0.5" stopColor="#6dff9a" />
              <stop offset="1" stopColor="#159a55" />
            </radialGradient>
          </>
        ),
        under: (
          <g className="fp-glow" fill={url("beam")}>
            {/* Ends in a curve: the near edge of the pool of light that
                PadWater.tsx draws on the water */}
            <path d="M70 54H170L200 86A80 16 0 0 1 40 86Z" opacity="0.75" />
            <path d="M94 54H146L158 86A38 8 0 0 1 82 86Z" opacity="0.6" />
          </g>
        ),
        rim: (
          <>
            <path
              d="M6 41Q120 77 234 41"
              stroke="#fff"
              strokeWidth="1.2"
              fill="none"
              opacity="0.7"
            />
            {[0, 20, 40, 60, 80, 100, 120, 140, 160, 180].map((angle) => {
              const [x, y] = at(0.99, angle, SIDE);
              return (
                <path
                  key={angle}
                  d={`M${x} ${y - 10}V${y + 3}`}
                  stroke="#2c3348"
                  strokeWidth="0.9"
                  opacity="0.6"
                />
              );
            })}
          </>
        ),
        deco: (
          <>
            {/* Panels: a dark seam with a lit edge beside it */}
            {[0.9, 0.64, 0.4].map((r) => (
              <g key={r}>
                <Ring r={r} stroke="#56617a" strokeWidth="1.3" />
                <Ring
                  r={r - 0.014}
                  stroke="#fff"
                  strokeWidth="0.8"
                  opacity="0.8"
                />
              </g>
            ))}
            {Array.from({ length: 16 }, (_, i) => {
              const angle = i * 22.5 + 6;
              const [x1, y1] = at(0.64, angle);
              const [x2, y2] = at(0.9, angle);
              const [bx, by] = at(0.85, angle + 5);
              const [cx, cy] = at(0.69, angle + 6);
              return (
                <g key={i}>
                  <path
                    d={`M${x1} ${y1}L${x2} ${y2}`}
                    stroke="#56617a"
                    strokeWidth="1.2"
                  />
                  <path
                    d={`M${x1 + 1} ${y1}L${x2 + 1} ${y2}`}
                    stroke="#fff"
                    strokeWidth="0.7"
                    opacity="0.7"
                  />
                  {[
                    [bx, by],
                    [cx, cy],
                  ].map(([x, y]) => (
                    <ellipse
                      key={x}
                      cx={x}
                      cy={y}
                      rx="1.2"
                      ry="0.7"
                      fill="#4a546c"
                    />
                  ))}
                </g>
              );
            })}
            {/* Two darker vents, and the glowing hatch in the middle */}
            {[35, 145].map((angle) => {
              const [x, y] = at(0.77, angle);
              return (
                <g key={angle}>
                  <ellipse cx={x} cy={y} rx="9" ry="2.6" fill="#39435c" />
                  <path
                    d={`M${x - 5} ${y - 1.4}v2.8M${x - 1.7} ${y - 1.8}v3.6M${x + 1.7} ${y - 1.8}v3.6M${x + 5} ${y - 1.4}v2.8`}
                    stroke="#8ea0c4"
                    strokeWidth="1"
                  />
                </g>
              );
            })}
            <Ring r={0.3} fill="#2c3850" />
            <Ring r={0.26} fill={url("hatch")} className="fp-glow" />
          </>
        ),
        // The blinking lights around the side
        over: (
          <>
            {[10, 30, 50, 70, 90, 110, 130, 150, 170].map((angle, i) => {
              const [x, y] = at(1, angle, BAND);
              const [color, light] =
                i % 2 ? ["#39bdf5", "#d8f6ff"] : ["#ffcf2e", "#fffbd0"];
              return (
                <g key={angle}>
                  <circle cx={x} cy={y} r="4.1" fill="#2c3348" />
                  <g>
                    <animate
                      className="fp-motion"
                      attributeName="opacity"
                      values="1;0.25;1"
                      dur="1.2s"
                      begin={`${i * 0.13}s`}
                      repeatCount="indefinite"
                    />
                    <circle cx={x} cy={y} r="6" fill={color} opacity="0.35" />
                    <circle cx={x} cy={y} r="3.1" fill={color} />
                    <circle cx={x - 0.9} cy={y - 1.1} r="1.2" fill={light} />
                  </g>
                </g>
              );
            })}
          </>
        ),
      };

    /* The original purple leaf: lighter on the left, stronger on the right. */
    default: {
      const pale = side === "left";
      const leaf = pale ? LEAVES.classicLeft : LEAVES.classicRight;
      return {
        leaf,
        side: pale ? "#4b2a80" : "#25085a",
        ink: pale ? "#2a1450" : "#160437",
        top: url("leaf"),
        defs: (
          <Round
            id={g("leaf")}
            colors={
              pale
                ? ["#ecd8ff", "#c096f2", "#8656cf"]
                : ["#a866f5", "#6f22cb", "#3f0e8c"]
            }
          />
        ),
        deco: (
          <>
            <LeafDetail
              leaf={leaf}
              vein={pale ? "#fff4ff" : "#dcb6ff"}
              fold={pale ? "#4a2390" : "#1c0552"}
              edge={pale ? "#6a2fae" : "#c2409f"}
              strong={1.15}
            />
            <Drops
              spots={[
                [58, 47, 2.9],
                [67, 50, 1.7],
                [180, 48, 2.5],
                [152, 52, 1.8],
              ]}
              dark="#1c0552"
            />
          </>
        ),
      };
    }
  }
}
