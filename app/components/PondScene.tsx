import type { CSSProperties } from "react";

/*
 * PondScene
 * ---------
 * The peaceful night pond behind the Casual and Ranked screens. The purple
 * galaxy (NightSky.tsx) still shows in the sky at the top; this drawing
 * adds everything below it:
 *
 *   back   a glow along the horizon, a moon, misty hills and trees
 *   middle the water: the sky's colors reflected in it, the moon's soft
 *          glow, drifting mist, little splashes (ripples), lily pads and a
 *          lotus flower
 *   front  grassy banks, reeds and cattails that sway, and grass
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

/* Same number recipe as NightSky.tsx: same seed in, same numbers out. */
function makeRandom(seed: number) {
  let value = seed;
  // Skip the first few numbers: small seeds start out too alike.
  for (let i = 0; i < 5; i++) value = (value * 16807) % 2147483647;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

const HORIZON = 455; // where the water meets the trees, on the 1000-tall grid
const MOON_X = 1180; // where the moon sits across the sky

/* ---- Trees along the far shore -------------------------------------------- */
type Tree = { x: number; h: number; w: number; kind: "pine" | "round" };
function makeTrees(): Tree[] {
  const random = makeRandom(7);
  const trees: Tree[] = [];
  let x = -40;
  while (x < 1660) {
    // Fewer, smaller trees in the middle, so the moon's reflection is clear.
    const middle = Math.abs(x - 800) < 330;
    const h = (middle ? 40 : 70) + random() * (middle ? 45 : 120);
    trees.push({
      x,
      h,
      w: h * (0.32 + random() * 0.18),
      kind: random() < 0.68 ? "pine" : "round",
    });
    x += 14 + random() * (middle ? 46 : 30);
  }
  return trees;
}
const TREES = makeTrees();

function treePath({ x, h, w, kind }: Tree) {
  const base = HORIZON + 4;
  if (kind === "round") {
    const r = w * 0.75;
    return `M${x - 3} ${base}V${base - h * 0.45}a${r} ${r * 1.15} 0 1 1 6 0V${base}Z`;
  }
  // A pine: three stacked triangles.
  const layer = (top: number, half: number, bottom: number) =>
    `M${x} ${top}L${x + half} ${bottom}L${x - half} ${bottom}Z`;
  return [
    layer(base - h, w * 0.32, base - h * 0.55),
    layer(base - h * 0.75, w * 0.42, base - h * 0.25),
    layer(base - h * 0.5, w * 0.5, base),
  ].join("");
}

/* ---- Reeds, cattails and grass in front ------------------------------------ */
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
/* Grass along the whole bottom edge, and thick reed beds at both sides. */
const GRASS = makeBlades(11, 120, -20, 1620, 965, 40, 110);
const REEDS_LEFT = makeBlades(23, 26, -10, 260, 830, 160, 330);
const REEDS_RIGHT = makeBlades(31, 22, 1360, 1620, 820, 170, 340);

function bladePath({ x, y, h, lean, w }: Blade) {
  // A curved blade: wide at the bottom, a point at the top.
  const tipX = x + lean;
  const tipY = y - h;
  return `M${x - w} ${y}Q${x - w * 0.3 + lean * 0.35} ${y - h * 0.55} ${tipX} ${tipY}Q${x + w * 0.4 + lean * 0.35} ${y - h * 0.5} ${x + w} ${y}Z`;
}
const GRASS_SHADES = ["#0f2a22", "#14352a", "#1a4031", "#0c211b"];
const REED_SHADES = ["#13332a", "#183d31", "#1f4a39", "#102a23"];

/* Cattails: a stalk with a brown velvet head. */
const CATTAILS = [
  { x: 120, y: 840, h: 300, lean: 14, delay: 0.3 },
  { x: 190, y: 850, h: 250, lean: -8, delay: 1.6 },
  { x: 60, y: 860, h: 220, lean: 20, delay: 2.4 },
  { x: 1450, y: 830, h: 310, lean: -16, delay: 0.9 },
  { x: 1520, y: 845, h: 240, lean: 10, delay: 2.1 },
];

/* ---- Lily pads floating on the water ------------------------------------- */
const PADS = [
  { x: 330, y: 700, r: 70, tilt: -8, flower: true, delay: 0 },
  { x: 430, y: 760, r: 46, tilt: 12, flower: false, delay: 1.4 },
  { x: 250, y: 780, r: 38, tilt: 4, flower: false, delay: 2.2 },
  { x: 1180, y: 690, r: 58, tilt: 10, flower: false, delay: 0.7 },
  { x: 1290, y: 740, r: 76, tilt: -6, flower: true, delay: 1.9 },
  { x: 1090, y: 770, r: 34, tilt: -14, flower: false, delay: 2.8 },
  { x: 640, y: 560, r: 30, tilt: 6, flower: false, delay: 1.1 },
  { x: 980, y: 585, r: 26, tilt: -4, flower: false, delay: 0.4 },
];

/* A lily pad seen from the side: a flat ellipse with a wedge cut out. */
function LilyPad({ x, y, r, tilt, flower, delay }: (typeof PADS)[number]) {
  const ry = r * 0.36;
  return (
    <g className="pond-bob" style={{ "--delay": `${delay}s` } as CSSProperties}>
      <g transform={`translate(${x} ${y}) rotate(${tilt * 0.3})`}>
        {/* Shadow on the water */}
        <ellipse
          cx="4"
          cy={ry * 0.5}
          rx={r * 1.02}
          ry={ry * 0.9}
          fill="#05020c"
          opacity="0.45"
        />
        {/* The pad, with its notch */}
        <path
          d={`M0 0L${r * 0.978} ${-ry * 0.208}A${r} ${ry} 0 1 0 ${r * 0.978} ${ry * 0.208}Z`}
          fill="url(#pond-pad)"
          stroke="#0c2416"
          strokeWidth="3"
        />
        {/* Veins */}
        <path
          d={`M0 0L${-r * 0.7} ${-ry * 0.5}M0 0L${-r * 0.8} ${ry * 0.35}M0 0L${-r * 0.1} ${ry * 0.9}M0 0L${r * 0.45} ${ry * 0.75}`}
          stroke="#7fd48e"
          strokeOpacity="0.35"
          strokeWidth="2"
        />
        {/* A soft glow where the light falls, on the top left */}
        <ellipse
          cx={-r * 0.35}
          cy={-ry * 0.3}
          rx={r * 0.5}
          ry={ry * 0.45}
          fill="url(#pond-pad-light)"
        />
        {flower && <Lotus r={r} />}
      </g>
    </g>
  );
}

/* A pink lotus flower sitting on a pad, softly glowing. */
function Lotus({ r }: { r: number }) {
  const s = r / 70;
  return (
    <g transform={`translate(${-r * 0.2} ${-r * 0.12}) scale(${s})`}>
      <ellipse cx="0" cy="-8" rx="46" ry="30" fill="#ff9fd0" opacity="0.18" />
      {[-34, -17, 17, 34].map((angle) => (
        <path
          key={angle}
          d="M0 0C-9 -14 -7 -32 0 -42C7 -32 9 -14 0 0Z"
          transform={`rotate(${angle})`}
          fill="url(#pond-petal)"
          stroke="#7a1f52"
          strokeWidth="2"
        />
      ))}
      <path
        d="M0 0C-11 -16 -8 -38 0 -50C8 -38 11 -16 0 0Z"
        fill="url(#pond-petal)"
        stroke="#7a1f52"
        strokeWidth="2"
      />
      <ellipse cx="0" cy="-6" rx="7" ry="4" fill="#ffe14d" />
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
  { x: 560, y: 660, delay: 0 },
  { x: 900, y: 720, delay: 2.6 },
  { x: 760, y: 840, delay: 5.1 },
  { x: 1040, y: 610, delay: 3.8 },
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
          <linearGradient id="pond-trees" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1a0d36" />
            <stop offset="1" stopColor="#120828" />
          </linearGradient>
          {/* Grassy banks, lit a little from the sky */}
          <linearGradient id="pond-bank" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#24563f" />
            <stop offset="0.25" stopColor="#173a2c" />
            <stop offset="1" stopColor="#081610" />
          </linearGradient>
          {/* Lily pads: lit from the top left, darker towards the bottom
              right, so they look like soft rounded leaves. */}
          <radialGradient id="pond-pad" cx="0.32" cy="0.25" r="0.85">
            <stop offset="0" stopColor="#5cbb76" />
            <stop offset="0.55" stopColor="#2f8048" />
            <stop offset="1" stopColor="#174a2f" />
          </radialGradient>
          <radialGradient id="pond-pad-light">
            <stop offset="0" stopColor="#d8ffe0" stopOpacity="0.28" />
            <stop offset="1" stopColor="#d8ffe0" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="pond-petal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffe3f1" />
            <stop offset="1" stopColor="#f472b6" />
          </linearGradient>

          {/* Only the water: reflections and lights stay below the trees */}
          <clipPath id="pond-water-clip">
            <rect x="0" y={HORIZON} width="1600" height={1000 - HORIZON} />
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
            id="pond-blur-reflect"
            x="-5%"
            y="-20%"
            width="110%"
            height="140%"
          >
            <feGaussianBlur stdDeviation="2.5 6" />
          </filter>
        </defs>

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
        <circle cx={MOON_X - 16} cy="138" r="9" fill="#cdb8f0" opacity="0.5" />
        <circle cx={MOON_X + 18} cy="166" r="6" fill="#cdb8f0" opacity="0.45" />
        <circle cx={MOON_X + 10} cy="128" r="4" fill="#cdb8f0" opacity="0.4" />

        <path
          d={`M0 ${HORIZON - 40}C180 ${HORIZON - 120} 320 ${HORIZON - 70} 470 ${HORIZON - 95}S760 ${HORIZON - 40} 900 ${HORIZON - 70}S1240 ${HORIZON - 130} 1400 ${HORIZON - 80}S1560 ${HORIZON - 60} 1600 ${HORIZON - 75}V${HORIZON + 5}H0Z`}
          fill="url(#pond-hills)"
          opacity="0.9"
        />
        <g fill="url(#pond-trees)">
          {TREES.map((tree, index) => (
            <path key={index} d={treePath(tree)} />
          ))}
        </g>

        {/* ---- Water ---- */}
        <rect
          x="0"
          y={HORIZON}
          width="1600"
          height={1000 - HORIZON}
          fill="url(#pond-water)"
        />
        <g clipPath="url(#pond-water-clip)">
          {/* The trees, upside down and blurry: their reflection */}
          <g
            transform={`translate(0 ${HORIZON * 2 + 8}) scale(1 -1)`}
            fill="#0d0620"
            opacity="0.55"
            filter="url(#pond-blur-reflect)"
          >
            {TREES.map((tree, index) => (
              <path key={index} d={treePath(tree)} />
            ))}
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
            cy={HORIZON + 4}
            rx="260"
            ry="320"
            fill="url(#pond-moon-water)"
          />
        </g>
        {/* Mist drifting low over the water */}
        <g className="pond-mist" filter="url(#pond-blur-soft)" fill="#cbb5ff">
          <ellipse cx="400" cy={HORIZON + 10} rx="380" ry="22" opacity="0.18" />
          <ellipse
            cx="1100"
            cy={HORIZON + 22}
            rx="420"
            ry="26"
            opacity="0.14"
          />
          <ellipse cx="760" cy={HORIZON + 46} rx="300" ry="16" opacity="0.1" />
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
        {PADS.map((pad, index) => (
          <LilyPad key={index} {...pad} />
        ))}

        {/* ---- Front: banks, reeds, grass ---- */}
        {/* Left bank */}
        <path
          d="M-20 760C60 735 150 742 230 770C300 795 340 840 360 900C372 940 380 970 380 1010H-20Z"
          fill="url(#pond-bank)"
        />
        <path
          d="M-20 760C60 735 150 742 230 770C300 795 340 840 360 900"
          stroke="#5fae86"
          strokeOpacity="0.3"
          strokeWidth="4"
          fill="none"
        />
        {/* Right bank */}
        <path
          d="M1620 740C1540 718 1450 726 1380 752C1300 782 1255 830 1236 890C1224 932 1220 968 1222 1010H1620Z"
          fill="url(#pond-bank)"
        />
        <path
          d="M1620 740C1540 718 1450 726 1380 752C1300 782 1255 830 1236 890"
          stroke="#5fae86"
          strokeOpacity="0.3"
          strokeWidth="4"
          fill="none"
        />
        {/* Reeds and cattails, swaying */}
        {[...REEDS_LEFT, ...REEDS_RIGHT].map((blade, index) => (
          <path
            key={`reed-${index}`}
            className="pond-sway"
            d={bladePath(blade)}
            fill={REED_SHADES[Math.floor(blade.shade * REED_SHADES.length)]}
            style={
              {
                "--delay": `${blade.delay}s`,
                transformOrigin: `${blade.x}px ${blade.y}px`,
              } as CSSProperties
            }
          />
        ))}
        {CATTAILS.map((tail, index) => (
          <g
            key={`tail-${index}`}
            className="pond-sway is-slow"
            style={
              {
                "--delay": `${tail.delay}s`,
                transformOrigin: `${tail.x}px ${tail.y}px`,
              } as CSSProperties
            }
          >
            <path
              d={`M${tail.x} ${tail.y}Q${tail.x + tail.lean * 0.4} ${tail.y - tail.h * 0.5} ${tail.x + tail.lean} ${tail.y - tail.h}`}
              stroke="#1f4a39"
              strokeWidth="5"
              fill="none"
              strokeLinecap="round"
            />
            <rect
              x={tail.x + tail.lean * 0.9 - 9}
              y={tail.y - tail.h * 0.92}
              width="18"
              height="58"
              rx="9"
              fill="#6b3f22"
              stroke="#2b160a"
              strokeWidth="3"
              transform={`rotate(${tail.lean * 0.12} ${tail.x + tail.lean * 0.9} ${tail.y - tail.h * 0.8})`}
            />
            <rect
              x={tail.x + tail.lean * 0.9 - 5}
              y={tail.y - tail.h * 0.9}
              width="4"
              height="40"
              rx="2"
              fill="#b07a4a"
              opacity="0.6"
              transform={`rotate(${tail.lean * 0.12} ${tail.x + tail.lean * 0.9} ${tail.y - tail.h * 0.8})`}
            />
          </g>
        ))}
        {/* Grass along the bottom */}
        {GRASS.map((blade, index) => (
          <path
            key={`grass-${index}`}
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
