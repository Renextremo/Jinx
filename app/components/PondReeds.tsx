import type { CSSProperties } from "react";
import { makeRandom } from "../lib/seeded-random";

/*
 * PondReeds
 * ---------
 * The tall reeds and cattails growing behind the big rocks in the two
 * bottom corners. Part of the big drawing in PondScene.tsx (1600 x 1000).
 *
 * Every reed is a long folded leaf: one half catches the moon, the other
 * lies in shade. Some are old and heavy and bend over at the top. The ones
 * at the back are darker and bluer, which makes the bed look deep.
 *
 * To move a cattail, change its x; h is how tall it is.
 */
const n = (value: number) => String(Math.round(value * 10) / 10);

/* ---- Reeds ------------------------------------------------------------------- */
type Reed = {
  x: number;
  y: number;
  h: number;
  lean: number;
  w: number;
  bent: boolean;
  delay: number;
};

/* A long leaf, as three curves that meet in the tip: its left edge, its
   fold and its right edge. */
export function leaf({ x, y, h, lean, w, bent }: Omit<Reed, "delay">) {
  const tip = bent
    ? `${n(x + lean * 2.3)} ${n(y - h * 0.74)}`
    : `${n(x + lean)} ${n(y - h)}`;
  const line = (side: number) => {
    const one = `${n(x + lean * 0.06 + side * w * 1.1)} ${n(y - h * 0.42)}`;
    const two = bent
      ? `${n(x + lean * 0.75 + side * w * 0.55)} ${n(y - h * 1.22 - side * w * 0.5)}`
      : `${n(x + lean * 0.42 + side * w * 0.6)} ${n(y - h * 0.76)}`;
    return { one, two };
  };
  const l = line(-1);
  const m = line(0.12);
  const r = line(1);
  const start = `M${n(x - w * 0.7)} ${n(y)}`;
  return {
    whole: `${start}C${l.one} ${l.two} ${tip}C${r.two} ${r.one} ${n(x + w * 0.7)} ${n(y)}Z`,
    shade: `M${n(x)} ${n(y)}C${m.one} ${m.two} ${tip}C${r.two} ${r.one} ${n(x + w * 0.7)} ${n(y)}Z`,
    light: `${start}C${l.one} ${l.two} ${tip}`,
  };
}

function makeReeds(
  seed: number,
  count: number,
  from: number,
  to: number,
  tall: number,
): Reed[] {
  const random = makeRandom(seed);
  return Array.from({ length: count }, (_, i) => {
    // Spread evenly, then nudged, so there are no bald spots.
    const x = from + ((i + random()) / count) * (to - from);
    const bent = random() < 0.2;
    // Near the open water they lean away from it, clear of the lily pads.
    const outward = x < 800 ? -1 : 1;
    const nearWater = x < 800 ? x > 165 : x < 1455;
    const side = random() < 0.5 || nearWater ? outward : -outward;
    return {
      x,
      y: 850,
      h: tall * (0.55 + random() * 0.45),
      lean: side * (bent ? 16 + random() * 16 : 4 + random() * 30),
      w: 3.4 + random() * 3.2,
      bent,
      delay: Number((random() * 4).toFixed(2)),
    };
  });
}
const BACK_REEDS = [
  ...makeReeds(23, 15, -14, 254, 345),
  ...makeReeds(31, 14, 1380, 1620, 355),
];
const FRONT_REEDS = [
  ...makeReeds(37, 15, -10, 246, 300),
  ...makeReeds(41, 14, 1386, 1616, 310),
];

function Reeds({ reeds, back }: { reeds: Reed[]; back?: boolean }) {
  return reeds.map((reed, index) => {
    const { whole, shade, light } = leaf(reed);
    return (
      <g
        key={index}
        className="pond-sway"
        style={
          {
            "--delay": `${reed.delay}s`,
            transformOrigin: `${n(reed.x)}px ${reed.y}px`,
          } as CSSProperties
        }
      >
        <path
          d={whole}
          fill={`url(#pond-reed-${back ? "back" : index % 3 ? "front" : "warm"})`}
          stroke="#0a211d"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <path d={shade} fill="#06201d" opacity={back ? 0.3 : 0.36} />
        {!back && (
          <path
            d={light}
            fill="none"
            stroke="#c4f0bd"
            strokeWidth="0.9"
            opacity="0.4"
          />
        )}
      </g>
    );
  });
}

/* ---- Cattails ------------------------------------------------------------------ */
const CATTAILS = [
  { x: 60, y: 860, h: 226, lean: 20, size: 0.86, delay: 2.4 },
  { x: 120, y: 840, h: 304, lean: 14, size: 1, delay: 0.3 },
  { x: 190, y: 850, h: 256, lean: -8, size: 0.92, delay: 1.6 },
  { x: 1450, y: 830, h: 312, lean: -16, size: 1, delay: 0.9 },
  { x: 1520, y: 845, h: 244, lean: 10, size: 0.9, delay: 2.1 },
];

/* The velvet: rows of tiny seeds, following the round of the head. */
const VELVET = (() => {
  const random = makeRandom(97);
  let dark = "";
  let light = "";
  for (let row = 0; row < 19; row++)
    for (let i = -3; i <= 3; i++) {
      const x = i * 2.1 + (row % 2) * 1.05 + (random() - 0.5) * 0.7;
      if (Math.abs(x) > 6.9) continue;
      const y = -27 + row * 3 + (x * x) / 26 + (random() - 0.5);
      const dash = `M${n(x)} ${n(y)}v${n(1 + random() * 0.8)}`;
      if (x < 1.5 && random() < 0.55) light += dash;
      else dark += dash;
    }
  return { dark, light };
})();

function Cattail({ x, y, h, lean, size, delay }: (typeof CATTAILS)[number]) {
  // Where along the bent stalk the head sits, and which way it points.
  const t = 0.83;
  const bendX = x + lean * 0.3;
  const bendY = y - h * 0.5;
  const topX = x + lean;
  const topY = y - h;
  const u = 1 - t;
  const headX = u * u * x + 2 * u * t * bendX + t * t * topX;
  const headY = u * u * y + 2 * u * t * bendY + t * t * topY;
  const turn =
    (Math.atan2(
      u * (bendX - x) + t * (topX - bendX),
      -(u * (bendY - y) + t * (topY - bendY)),
    ) *
      180) /
    Math.PI;
  // Two long leaves wrap around the foot of the stalk and sway with it.
  const side = lean > 0 ? 1 : -1;
  const leaves = [
    leaf({
      x: x - side * 4,
      y,
      h: h * 0.82,
      lean: -side * 26,
      w: 5,
      bent: false,
    }),
    leaf({
      x: x + side * 4,
      y,
      h: h * 0.7,
      lean: side * 24,
      w: 4.6,
      bent: true,
    }),
  ];
  return (
    <g
      className="pond-sway is-slow"
      style={
        {
          "--delay": `${delay}s`,
          transformOrigin: `${x}px ${y}px`,
        } as CSSProperties
      }
    >
      {leaves.map(({ whole, shade, light }) => (
        <g key={whole}>
          <path
            d={whole}
            fill="url(#pond-reed-front)"
            stroke="#0a211d"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <path d={shade} fill="#06201d" opacity="0.36" />
          <path
            d={light}
            fill="none"
            stroke="#c4f0bd"
            strokeWidth="0.9"
            opacity="0.4"
          />
        </g>
      ))}
      {/* The stalk: dark, then green, then a line of light on the left */}
      {[
        ["#0a211d", 6.4, 0, 1],
        ["#3d7a50", 4.2, 0, 1],
        ["#a8dba0", 1.1, -1.1, 0.6],
      ].map(([color, width, shift, opacity]) => (
        <path
          key={color}
          d={`M${x} ${y}Q${n(bendX)} ${n(bendY)} ${n(headX)} ${n(headY)}`}
          transform={`translate(${shift} 0)`}
          stroke={String(color)}
          strokeWidth={width}
          opacity={opacity}
          fill="none"
        />
      ))}
      <use
        href="#pond-cattail"
        transform={`translate(${n(headX)} ${n(headY)}) rotate(${n(turn)}) scale(${size})`}
      />
    </g>
  );
}

/* The head, drawn once around 0,0 and reused: a velvet cigar with a thin
   golden spike on top. */
function CattailHead() {
  const body =
    "M0 -32C6 -32 8.4 -28 8.7 -21C9.2 -8 9.2 10 8.5 21C8 28.5 5.4 31.5 0 31.5C-5.4 31.5 -8 28.5 -8.5 21C-9.2 10 -9.2 -8 -8.7 -21C-8.4 -28 -6 -32 0 -32Z";
  return (
    <g id="pond-cattail">
      {/* The spike: a bare bit of stalk, then the golden part */}
      <path d="M0 -30V-40" stroke="#0a211d" strokeWidth="4.4" />
      <path d="M0 -30V-40" stroke="#6b8f52" strokeWidth="2.4" />
      <path
        d="M-2.3 -38C-3 -48 -1.6 -60 0.4 -68C1.8 -60 3 -48 2.3 -38Q0 -36.4 -2.3 -38Z"
        fill="url(#pond-cattail-spike)"
        stroke="#2b1a10"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M-1 -42l1.8 -1.2M-1.2 -46l2 -1.2M-1 -50l1.8 -1.2M-0.8 -54l1.6 -1.1M-0.4 -58l1.2 -1"
        stroke="#6d4a24"
        strokeWidth="0.7"
        opacity="0.7"
      />
      {/* The velvet head */}
      <path
        d={body}
        fill="url(#pond-cattail-body)"
        stroke="#1f0f09"
        strokeWidth="1.8"
      />
      <path d={VELVET.dark} stroke="#2a130a" strokeWidth="0.8" opacity="0.5" />
      <path d={VELVET.light} stroke="#e2ad77" strokeWidth="0.8" opacity="0.5" />
      {/* Darker towards the bottom, and moonlight down the left side */}
      <path d={body} fill="url(#pond-cattail-foot)" />
      <path
        d="M-5.4 -23C-6.2 -10 -6.2 6 -5.6 17"
        stroke="#ffdcb0"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
        opacity="0.32"
      />
      <path
        d="M-3 31.6Q0 34.6 3 31.6"
        fill="#5d8a52"
        stroke="#0a211d"
        strokeWidth="1"
      />
    </g>
  );
}

/* ---- All of it ------------------------------------------------------------------- */
export default function PondReeds() {
  return (
    <g>
      <defs>
        {/* Reeds: deep green at the foot, paler and warmer at the tip */}
        {[
          ["back", "#1f5049", "#15403a", "#0d2b2a"],
          ["front", "#79b374", "#2f7552", "#14403a"],
          ["warm", "#b3bd72", "#4a8450", "#1a4a3a"],
        ].map(([name, tip, middle, foot]) => (
          <linearGradient
            key={name}
            id={`pond-reed-${name}`}
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop offset="0" stopColor={tip} />
            <stop offset="0.32" stopColor={middle} />
            <stop offset="0.8" stopColor={foot} />
          </linearGradient>
        ))}
        <linearGradient id="pond-cattail-body" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5a3120" />
          <stop offset="0.28" stopColor="#a5683d" />
          <stop offset="0.55" stopColor="#7a4527" />
          <stop offset="1" stopColor="#351a10" />
        </linearGradient>
        <linearGradient id="pond-cattail-foot" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.45" stopColor="#1c0b14" stopOpacity="0" />
          <stop offset="1" stopColor="#1c0b14" stopOpacity="0.5" />
        </linearGradient>
        <linearGradient id="pond-cattail-spike" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#e3bd74" />
          <stop offset="1" stopColor="#95672f" />
        </linearGradient>
        <CattailHead />
      </defs>
      <Reeds reeds={BACK_REEDS} back />
      <Reeds reeds={FRONT_REEDS} />
      {CATTAILS.map((tail) => (
        <Cattail key={tail.x} {...tail} />
      ))}
    </g>
  );
}
