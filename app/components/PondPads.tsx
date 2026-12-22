import type { CSSProperties } from "react";
import { makeLeaf, n } from "../lib/leaf-shape";
import Lotus, { LotusDefs } from "./Lotus";

/*
 * PondPads
 * --------
 * The green lily pads lying on the pond behind the game, two of them with a
 * lotus in bloom. Part of the big drawing in PondScene.tsx (1600 x 1000).
 *
 * No two leaves are the same: each gets its own slightly wavy edge, its own
 * cleft (the cut that lily pads have), veins, folds and drops of water.
 * To move one, change its x and y. `cleft` is where the cut points, in
 * degrees: 0 = right, 90 = towards you, 180 = left, 270 = away.
 */
type Pad = {
  x: number;
  y: number;
  r: number;
  cleft: number;
  tint: 0 | 1 | 2;
  flower: boolean;
  delay: number;
};
const PADS: Pad[] = [
  { x: 330, y: 700, r: 70, cleft: 24, tint: 0, flower: true, delay: 0 },
  { x: 430, y: 760, r: 46, cleft: 152, tint: 1, flower: false, delay: 1.4 },
  { x: 250, y: 780, r: 38, cleft: 318, tint: 2, flower: false, delay: 2.2 },
  { x: 1180, y: 538, r: 58, cleft: 38, tint: 1, flower: false, delay: 0.7 },
  { x: 1290, y: 740, r: 76, cleft: 160, tint: 0, flower: true, delay: 1.9 },
  { x: 1090, y: 770, r: 34, cleft: 332, tint: 2, flower: false, delay: 2.8 },
  { x: 640, y: 560, r: 30, cleft: 205, tint: 0, flower: false, delay: 1.1 },
  { x: 980, y: 585, r: 26, cleft: 20, tint: 1, flower: false, delay: 0.4 },
];
const FLAT = 0.37; // how flat a round leaf looks from this low

/* Middle of the leaf, main green, and the deep green near the edge. */
const TINTS = [
  ["#8fd07c", "#3f9a5f", "#1c5f48"],
  ["#78c98c", "#2f8c66", "#17544b"],
  ["#a3cf74", "#52964f", "#265b3c"],
];

/* A sliver of light: thick in the middle, thinning to nothing at the ends. */
const sliver = (half: number, deep: number, thick: number) =>
  `M${n(-half)} 0A${n(half)} ${n(deep)} 0 0 0 ${n(half)} 0A${n(half)} ${n(deep + thick)} 0 0 1 ${n(-half)} 0Z`;

function LilyPad({ pad }: { pad: Pad }) {
  const { x, y, r, tint, flower, delay } = pad;
  const ry = r * FLAT;
  const thick = r * 0.055;
  const { outline, veins, forks, folds, drops } = makeLeaf({
    r,
    flat: FLAT,
    cleft: pad.cleft,
    seed: Math.round(x),
  });
  const id = `pond-leaf-${x}`;
  return (
    <g className="pond-bob" style={{ "--delay": `${delay}s` } as CSSProperties}>
      <g transform={`translate(${x} ${y})`}>
        <clipPath id={id}>
          <path d={outline} />
        </clipPath>
        {/* The water around it: darker close to the leaf, then a soft ring */}
        <ellipse
          cy={thick * 1.6}
          rx={r * 1.2}
          ry={ry * 1.32}
          fill="url(#pond-leaf-shade)"
        />
        <path
          d={sliver(r * 1.13, ry * 1.22, 1.3)}
          transform={`translate(0 ${n(thick * 1.6)})`}
          fill="#b9a5f0"
          opacity="0.3"
        />
        {/* Its edge, going down into the water */}
        <path
          d={outline}
          transform={`translate(0 ${n(thick)})`}
          fill="#0e2f2c"
          stroke="#0a1c22"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d={sliver(r * 1.015, ry * 1.02, 2)}
          transform={`translate(0 ${n(thick * 1.35)})`}
          fill="#d9ccff"
          opacity="0.6"
        />
        {/* The leaf */}
        <path d={outline} fill={`url(#pond-leaf-${"abc"[tint]})`} />
        <g clipPath={`url(#${id})`}>
          <path d={folds} fill="#0b3a33" opacity="0.2" />
          {/* Plum-colored towards the edge, like real ones */}
          <path
            d={outline}
            fill="none"
            stroke="#5d2f57"
            strokeWidth={r * 0.17}
            opacity="0.2"
          />
          <path
            d={outline}
            fill="none"
            stroke="#5d2f57"
            strokeWidth={r * 0.08}
            opacity="0.3"
          />
          <path d={veins} fill="#c9f0a8" opacity="0.22" />
          <path
            d={forks}
            fill="none"
            stroke="#c9f0a8"
            strokeWidth={r > 40 ? 0.9 : 0.7}
            strokeLinecap="round"
            opacity="0.16"
          />
          {/* Moonlight lying over the back of the leaf */}
          <ellipse
            cx={-r * 0.22}
            cy={-ry * 0.42}
            rx={r * 0.8}
            ry={ry * 0.62}
            fill="url(#pond-leaf-light)"
          />
        </g>
        <path
          d={outline}
          fill="none"
          stroke="#0c2a26"
          strokeWidth={r > 40 ? 2.2 : 1.7}
          strokeLinejoin="round"
        />
        {/* The far rim catches the moon */}
        <path
          d={outline}
          transform={`translate(0 ${r > 40 ? 1.5 : 1.1}) scale(0.982)`}
          fill="none"
          stroke="url(#pond-leaf-rim)"
          strokeWidth={r > 40 ? 1.5 : 1.1}
          strokeLinejoin="round"
        />
        {drops.map((drop, index) => (
          <g
            key={index}
            transform={`translate(${n(drop.x)} ${n(drop.y)}) scale(${n(drop.s)})`}
          >
            <ellipse
              cx="0.25"
              cy="0.35"
              rx="1.25"
              ry="0.75"
              fill="#0b3a33"
              opacity="0.5"
            />
            <ellipse rx="1.1" ry="0.72" fill="#bdf0d2" opacity="0.55" />
            <ellipse cx="-0.35" cy="-0.25" rx="0.38" ry="0.22" fill="#fff" />
          </g>
        ))}
        {flower && (
          <g transform={`translate(0 ${n(r * 0.05)}) scale(${n(r / 70)})`}>
            <Lotus id="pond" />
          </g>
        )}
      </g>
    </g>
  );
}

/* ---- All of them --------------------------------------------------------------- */
export default function PondPads() {
  return (
    <g>
      <defs>
        {TINTS.map(([light, main, deep], index) => (
          <radialGradient
            key={main}
            id={`pond-leaf-${"abc"[index]}`}
            cx="0.44"
            cy="0.4"
            r="0.62"
          >
            <stop offset="0" stopColor={light} />
            <stop offset="0.38" stopColor={main} />
            <stop offset="1" stopColor={deep} />
          </radialGradient>
        ))}
        <radialGradient id="pond-leaf-shade">
          <stop offset="0.72" stopColor="#05020f" stopOpacity="0.72" />
          <stop offset="1" stopColor="#05020f" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="pond-leaf-light">
          <stop offset="0" stopColor="#e6f4ff" stopOpacity="0.34" />
          <stop offset="1" stopColor="#cfd8ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pond-leaf-rim" x1="0.35" y1="0" x2="0.5" y2="1">
          <stop offset="0" stopColor="#dcffd9" stopOpacity="0.85" />
          <stop offset="0.5" stopColor="#b5f0bd" stopOpacity="0.25" />
          <stop offset="1" stopColor="#b5f0bd" stopOpacity="0.12" />
        </linearGradient>
        <LotusDefs id="pond" />
      </defs>
      {PADS.map((pad) => (
        <LilyPad key={pad.x} pad={pad} />
      ))}
    </g>
  );
}
