import type { CSSProperties } from "react";
import { makeRandom } from "../lib/seeded-random";
import PondPads from "./PondPads";
import PondReeds, { leaf } from "./PondReeds";
import PondRocks from "./PondRocks";
import { FarShore, NearShore } from "./PondShore";
import { FarForest, Forest, ForestShade, LeafShapes } from "./PondTrees";

/*
 * PondScene
 * ---------
 * The peaceful night pond behind the Casual and Ranked screens. The purple
 * galaxy (NightSky.tsx) still shows in the sky at the top; this drawing
 * adds everything below it:
 *
 *   back   a glow along the horizon, a moon, misty hills and trees
 *   shore  the bank all around the water (see PondShore.tsx)
 *   middle the water: the sky's colors reflected in it, the moon's soft
 *          glow, drifting mist, little splashes (ripples), lily pads and a
 *          lotus flower
 *   front  reeds and cattails that sway, mossy rocks, and grass
 *          blades along the bottom
 *   on top fireflies that drift and blink
 *
 * It is one SVG drawing on a 1600 x 1000 grid. "xMidYMax slice" keeps the
 * bottom (the pond) in view and trims the sides on narrow screens.
 *
 * It sits in app/layout.tsx on every page, hidden just below the screen.
 * On the Casual and Ranked pages CSS slides it up into view; that slide is
 * the "dive down to the pond" (see .pond-scene in extras.css).
 *
 * This is a Server Component: the trees, reeds and grass blades are placed
 * by a seeded random generator, so they look hand-placed but never change.
 */

const HORIZON = 455; // the foot of the trees, on the 1000-tall grid
const WATER_TOP = 485; // where the water starts, hidden under the far bank
const MOON_X = 1180; // where the moon sits across the sky

/* ---- Grass in front ------------------------------------ */
type Blade = {
  x: number;
  y: number;
  h: number;
  lean: number;
  w: number;
  delay: number;
  shade: number;
};
function makeBlades(
  seed: number,
  count: number,
  x0: number,
  x1: number,
  y: number,
  hMin: number,
  hMax: number,
): Blade[] {
  const random = makeRandom(seed);
  return Array.from({ length: count }, () => ({
    x: x0 + random() * (x1 - x0),
    y: y + random() * 30,
    h: hMin + random() * (hMax - hMin),
    lean: (random() - 0.5) * 60,
    w: 4 + random() * 6,
    delay: Number((random() * 4).toFixed(2)),
    shade: random(),
  }));
}
/* Grass along the whole bottom edge. */
const GRASS = makeBlades(11, 120, -20, 1620, 965, 40, 110);
/* The blades in front of the rocks are treated as close to the viewer:
   bigger, blurry, and rooted below the edge of the screen. */
const isByRocks = ({ x }: Blade) => x < 405 || x > 1200;
/* The rest grows out of the water, in clumps. All the blades of a clump
   share one waterline, where the rings and the reflection are drawn. */
type Clump = { x: number; y: number; half: number; blades: Blade[] };
function makeClumps(blades: Blade[]): Clump[] {
  const groups: Blade[][] = [];
  for (const blade of [...blades].sort((a, b) => a.x - b.x)) {
    const group = groups.at(-1);
    const near =
      group && blade.x - group[group.length - 1].x < 13 && blade.x - group[0].x < 62;
    if (near) group.push(blade);
    else groups.push([blade]);
  }
  return (
    groups
      .map((group) => {
        const y = group.reduce((sum, b) => sum + b.y, 0) / group.length - 44;
        const left = group[0].x;
        const right = group[group.length - 1].x;
        return {
          x: (left + right) / 2,
          y,
          half: (right - left) / 2 + 13,
          blades: group.map((b) => ({ ...b, y: y + (b.y - 980) * 0.2 })),
        };
      })
      // Far ones first, so nearer clumps are drawn over them.
      .sort((a, b) => a.y - b.y)
  );
}
const GRASS_CLUMPS = makeClumps(GRASS.filter((blade) => !isByRocks(blade)));
const GRASS_NEAR = GRASS.filter(isByRocks).map((blade) => ({
  ...blade,
  y: blade.y + 55,
  h: blade.h * 1.6,
  lean: blade.lean * 1.3,
  w: blade.w * 1.9,
}));

function bladePath({ x, y, h, lean, w }: Blade) {
  // A curved blade: wide at the bottom, a point at the top.
  const tipX = x + lean;
  const tipY = y - h;
  return `M${x - w} ${y}Q${x - w * 0.3 + lean * 0.35} ${y - h * 0.55} ${tipX} ${tipY}Q${x + w * 0.4 + lean * 0.35} ${y - h * 0.5} ${x + w} ${y}Z`;
}
const GRASS_SHADES = ["#0f2a22", "#14352a", "#1a4031", "#0c211b"];

/* One clump of grass standing in the water, with its reflection. Every leaf
   is folded like the reeds, and a thinner one grows beside it. */
function GrassClump({ x, y, half, blades }: Clump) {
  const leaves = blades.flatMap((blade, index) => {
    const side = blade.lean > 0 ? 1 : -1;
    const thin = leaf({
      x: blade.x + side * (3 + blade.w * 0.5),
      y: blade.y,
      h: blade.h * (0.5 + blade.shade * 0.3),
      lean: blade.lean * 0.6 + side * 12,
      w: 2.2 + blade.w * 0.14,
      bent: index % 4 === 0,
    });
    const main = leaf({ ...blade, w: blade.w * 0.62, bent: blade.shade > 0.9 });
    return [thin, main];
  });
  const join = (part: "whole" | "shade" | "light") =>
    leaves.map((one) => one[part]).join("");
  // All leaves of one clump sway together, as one drawing.
  const drawn = (
    <g
      className="pond-sway is-grass"
      style={
        {
          "--delay": `${blades[0].delay}s`,
          transformOrigin: `${x.toFixed(1)}px ${y.toFixed(1)}px`,
        } as CSSProperties
      }
    >
      <path
        d={join("whole")}
        fill="url(#pond-grass)"
        stroke="#081d19"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
      <path d={join("shade")} fill="#06201d" opacity="0.36" />
      <path
        d={join("light")}
        fill="none"
        stroke="#a9dba3"
        strokeWidth="0.8"
        opacity="0.32"
      />
    </g>
  );
  const id = `pond-clump-${Math.round(x)}`;
  const line = y - 9; // the surface of the water
  return (
    <g>
      {/* The reflection: the same blades upside down, shorter and faint */}
      <g
        transform={`translate(0 ${line * 1.55}) scale(1 -0.55)`}
        opacity="0.4"
      >
        <use href={`#${id}`} />
      </g>
      <g id={id}>{drawn}</g>
      {/* Where the water meets the stems. Only wide clumps get a ring. */}
      <g fill="none" stroke="#b9a5f0">
        <path
          d={`M${x - half} ${line}Q${x} ${line + 9} ${x + half} ${line}`}
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.28"
        />
        {half > 30 && (
          <ellipse cx={x} cy={line + 1} rx={half + 14} ry="10" opacity="0.1" />
        )}
      </g>
    </g>
  );
}

/* ---- Fireflies ---------------------------------------------------------------
   Little glowing lights, placed as % of the screen. Each drifts along its
   own path and blinks on its own timing.                                    */
// One generator for the whole list (generators with neighbouring seeds
// start out with nearly the same numbers, which lined the fireflies up).
const fireflyRandom = makeRandom(101);
const FIREFLIES = Array.from({ length: 16 }, (_, index) => {
  const random = fireflyRandom;
  return {
    left: 4 + random() * 92,
    top: 46 + random() * 46,
    size: 4 + random() * 4,
    delay: Number((random() * 6).toFixed(2)),
    drift: Number((7 + random() * 7).toFixed(2)),
    blink: Number((2.2 + random() * 2.6).toFixed(2)),
    path: index % 3,
  };
});

/* ---- Wind on the water ------------------------------------------------------
   When a breeze crosses a pond, patches of the water turn a little brighter
   where the wind ruffles them, and those patches slide slowly along. Each
   one here is a big, very blurry, faint oval that drifts across and fades. */
const WIND = [
  { y: HORIZON + 50, rx: 260, ry: 10, peak: 0.1, duration: 22, delay: 0 },
  { y: HORIZON + 120, rx: 320, ry: 14, peak: 0.08, duration: 26, delay: -9 },
  { y: HORIZON + 210, rx: 380, ry: 18, peak: 0.07, duration: 24, delay: -17 },
  { y: HORIZON + 300, rx: 420, ry: 22, peak: 0.06, duration: 28, delay: -4 },
  { y: HORIZON + 400, rx: 460, ry: 26, peak: 0.05, duration: 30, delay: -21 },
  { y: HORIZON + 170, rx: 280, ry: 12, peak: 0.06, duration: 20, delay: -12 },
];

/* ---- Ripples spreading out now and then ----------------------------------- */
const RIPPLES = [
  { x: 800, y: 660, delay: 4 },
  { x: 810, y: 830, delay: 16 },
];

/* x, y from the middle of the moon, and their size. */
const MOON_CRATERS = [
  [-16, -20, 5],
  [24, 8, 5.5],
  [-18, 20, 4],
  [14, -30, 3.6],
  [2, 34, 4.4],
  [-36, 4, 3.4],
  [36, -16, 3],
  [4, 8, 2.4],
];

export default function PondScene() {
  return (
    <div className="pond-scene" aria-hidden="true">
      <svg
        className="pond-art"
        viewBox="0 0 1600 1000"
        preserveAspectRatio="xMidYMax slice"
      >
        <defs>
          {/* Glow of the night sky low over the trees */}
          <linearGradient id="pond-horizon-glow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7c3aed" stopOpacity="0" />
            <stop offset="0.75" stopColor="#8b4fd8" stopOpacity="0.35" />
            <stop offset="1" stopColor="#c08bff" stopOpacity="0.45" />
          </linearGradient>
          {/* The water: the sky's glow near the trees, deep and dark close up */}
          <linearGradient id="pond-water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4a2a86" />
            <stop offset="0.12" stopColor="#2c1a5c" />
            <stop offset="0.45" stopColor="#1a1040" />
            <stop offset="1" stopColor="#0b0720" />
          </linearGradient>
          {/* A soft light patch on the water under the moon */}
          <radialGradient id="pond-moon-water" cx="0.5" cy="0" r="0.6">
            <stop offset="0" stopColor="#e9dcff" stopOpacity="0.35" />
            <stop offset="1" stopColor="#e9dcff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="pond-moon-glow">
            <stop offset="0" stopColor="#fff6d8" stopOpacity="0.45" />
            <stop offset="0.25" stopColor="#d9c4ff" stopOpacity="0.12" />
            <stop offset="0.55" stopColor="#d9c4ff" stopOpacity="0.03" />
            <stop offset="1" stopColor="#d9c4ff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="pond-moon" cx="0.4" cy="0.35">
            <stop offset="0" stopColor="#fffbea" />
            <stop offset="0.7" stopColor="#f1e6ff" />
            <stop offset="1" stopColor="#cdb8f0" />
          </radialGradient>
          <linearGradient id="pond-hills" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3a2170" />
            <stop offset="1" stopColor="#24124a" />
          </linearGradient>
          {/* Grass in the water */}
          <linearGradient
            id="pond-grass"
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="840"
            x2="0"
            y2="945"
          >
            <stop offset="0" stopColor="#4c8f5f" />
            <stop offset="0.45" stopColor="#28634a" />
            <stop offset="1" stopColor="#0e2c27" />
          </linearGradient>
          {/* Only the water: reflections and lights stay below the trees */}
          <clipPath id="pond-water-clip">
            <rect x="0" y={WATER_TOP} width="1600" height={1000 - WATER_TOP} />
          </clipPath>
          <filter
            id="pond-blur-wind"
            x="-30%"
            y="-300%"
            width="160%"
            height="700%"
          >
            <feGaussianBlur stdDeviation="28 7" />
          </filter>
          <filter
            id="pond-blur-soft"
            x="-20%"
            y="-50%"
            width="140%"
            height="200%"
          >
            <feGaussianBlur stdDeviation="8" />
          </filter>
          <filter
            id="pond-blur-near"
            colorInterpolationFilters="sRGB"
            filterUnits="userSpaceOnUse"
            x="-60"
            y="780"
            width="1720"
            height="300"
          >
            <feGaussianBlur stdDeviation="2.6" />
          </filter>
          <filter
            id="pond-blur-reflect"
            x="-5%"
            y="-20%"
            width="110%"
            height="140%"
          >
            <feGaussianBlur stdDeviation="2.5 6" />
          </filter>
        </defs>

        <LeafShapes />

        {/* ---- Back: glow, moon, hills, trees ---- */}
        <rect
          x="0"
          y="230"
          width="1600"
          height={HORIZON - 225}
          fill="url(#pond-horizon-glow)"
        />
        <circle cx={MOON_X} cy="150" r="150" fill="url(#pond-moon-glow)" />
        <circle cx={MOON_X} cy="150" r="52" fill="url(#pond-moon)" />
        {/* Its grey seas, and craters with a bright lower lip */}
        <g transform={`translate(${MOON_X} 150)`}>
          <g fill="#b9a3e6" opacity="0.42">
            <path d="M-30 -22Q-20 -36 -6 -32Q4 -30 2 -20Q10 -16 4 -8Q-4 -2 -12 -7Q-22 -2 -28 -8Q-36 -13 -30 -22Z" />
            <path d="M10 -2Q20 -10 30 -4Q40 2 34 14Q32 24 22 22Q14 26 10 16Q2 8 10 -2Z" />
            <path d="M-24 12Q-14 6 -8 14Q-2 22 -10 28Q-20 34 -26 26Q-32 18 -24 12Z" />
          </g>
          {MOON_CRATERS.map(([x, y, r]) => (
            <g key={x}>
              <circle cx={x} cy={y} r={r} fill="#a58dd8" opacity="0.5" />
              <path
                d={`M${x - r} ${y + 0.6}A${r} ${r} 0 0 0 ${x + r} ${y + 0.6}`}
                fill="none"
                stroke="#fffdf2"
                strokeWidth="1.1"
                opacity="0.8"
              />
            </g>
          ))}
        </g>

        <path
          d={`M0 ${HORIZON - 40}C180 ${HORIZON - 120} 320 ${HORIZON - 70} 470 ${HORIZON - 95}S760 ${HORIZON - 40} 900 ${HORIZON - 70}S1240 ${HORIZON - 130} 1400 ${HORIZON - 80}S1560 ${HORIZON - 60} 1600 ${HORIZON - 75}V${HORIZON + 5}H0Z`}
          fill="url(#pond-hills)"
          opacity="0.9"
        />
        <FarForest />
        <Forest />

        {/* ---- Water ---- */}
        <rect
          x="0"
          y={WATER_TOP}
          width="1600"
          height={1000 - WATER_TOP}
          fill="url(#pond-water)"
        />
        <g clipPath="url(#pond-water-clip)">
          {/* The trees, upside down and blurry: their reflection */}
          <g
            transform={`translate(0 ${HORIZON * 2 + 78}) scale(1 -1)`}
            fill="#0d0620"
            opacity="0.55"
            filter="url(#pond-blur-reflect)"
          >
            <ForestShade />
          </g>
          {/* Wind ruffling the water: soft bright patches drifting across */}
          <g className="pond-wind" filter="url(#pond-blur-wind)" fill="#d9c8ff">
            {WIND.map((gust, index) => (
              <ellipse
                key={index}
                cx="800"
                cy={gust.y}
                rx={gust.rx}
                ry={gust.ry}
                style={
                  {
                    "--peak": gust.peak,
                    "--duration": `${gust.duration}s`,
                    "--delay": `${gust.delay}s`,
                  } as CSSProperties
                }
              />
            ))}
          </g>
          {/* Light on the water under the moon, gently flickering */}
          <ellipse
            className="pond-moon-light"
            cx={MOON_X}
            cy={WATER_TOP + 10}
            rx="260"
            ry="320"
            fill="url(#pond-moon-water)"
          />
        </g>
        <FarShore />
        {/* Mist drifting low over the water */}
        <g className="pond-mist" filter="url(#pond-blur-soft)" fill="#cbb5ff">
          <ellipse cx="400" cy={HORIZON + 48} rx="380" ry="22" opacity="0.18" />
          <ellipse
            cx="1100"
            cy={HORIZON + 58}
            rx="420"
            ry="26"
            opacity="0.14"
          />
          <ellipse cx="760" cy={HORIZON + 84} rx="300" ry="16" opacity="0.1" />
        </g>
        {/* Ripples */}
        {RIPPLES.map((ripple, index) => (
          <ellipse
            key={index}
            className="pond-ripple"
            cx={ripple.x}
            cy={ripple.y}
            rx="60"
            ry="16"
            style={{ "--delay": `${ripple.delay}s` } as CSSProperties}
          />
        ))}
        {/* Lily pads */}
        <PondPads />

        {/* ---- Front: reeds, rocks, grass ---- */}
        <PondReeds />
        {/* Mossy rocks, in front of the reeds so the reeds grow from behind */}
        <PondRocks />
        {/* Grass growing out of the water */}
        {GRASS_CLUMPS.map((clump) => (
          <GrassClump key={clump.x} {...clump} />
        ))}
        <NearShore />
        {/* Close-up grass in front of the rocks, out of focus */}
        <g filter="url(#pond-blur-near)">
          {GRASS_NEAR.map((blade, index) => (
            <path
              key={`near-${index}`}
              className="pond-sway is-grass"
              d={bladePath(blade)}
              fill={GRASS_SHADES[Math.floor(blade.shade * GRASS_SHADES.length)]}
              style={
                {
                  "--delay": `${blade.delay}s`,
                  transformOrigin: `${blade.x}px ${blade.y}px`,
                } as CSSProperties
              }
            />
          ))}
        </g>
      </svg>

      {/* Fireflies */}
      <div className="pond-fireflies">
        {FIREFLIES.map((fly, index) => (
          <span
            key={index}
            className={`pond-firefly path-${fly.path}`}
            style={
              {
                left: `${fly.left}%`,
                top: `${fly.top}%`,
                "--size": `${fly.size}px`,
                "--delay": `${fly.delay}s`,
                "--drift": `${fly.drift}s`,
                "--blink": `${fly.blink}s`,
              } as CSSProperties
            }
          />
        ))}
      </div>

      {/* Darker corners, so the middle of the screen draws the eye */}
      <div className="pond-vignette" />
    </div>
  );
}
