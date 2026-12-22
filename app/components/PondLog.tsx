import { makeRandom } from "../lib/seeded-random";
import { Moss, type Tuft } from "./PondRocks";

/*
 * PondLog
 * -------
 * The fallen tree on the left bank, one end in the water: bark with grooves
 * and a knot, a sawn end with rings, moss on top and shelf mushrooms on the
 * side. Part of the big drawing in PondScene.tsx (1600 x 1000). To move it,
 * change the translate() at the bottom.
 */
const n = (value: number) => String(Math.round(value * 10) / 10);

/* Long wavy lines along the bark. */
const BARK = (() => {
  const random = makeRandom(37);
  const lines = { dark: "", light: "" };
  for (let i = 0; i < 46; i++) {
    const down = random() * 2 - 1; // -1 = top, 1 = bottom
    const x = -52 + random() * 92;
    const long = 10 + random() * 22;
    const y = -4 + down * 10.5 + (x + 60) * 0.03;
    const line = `M${n(x)} ${n(y)}q${n(long * 0.25)} ${n((random() - 0.5) * 3)} ${n(long * 0.5)} ${n(down * 0.5)}t${n(long * 0.5)} ${n((random() - 0.5) * 1.6)}`;
    if (down < 0.1 && i % 3 === 0) lines.light += line;
    else lines.dark += line;
  }
  return lines;
})();

const LOG_MOSS = (() => {
  const random = makeRandom(53);
  const tufts: Tuft[] = [];
  for (let row = 0; row < 3; row++)
    for (let x = -46 + row * 5; x < 40 - row * 12; x += 5.4 + random() * 3) {
      // Not everywhere: it hangs down in a few places.
      if (row > 0 && Math.sin(x * 0.17 + 1) < row * 0.3 - 0.2) continue;
      tufts.push({
        x,
        y: -17 + (x + 46) * 0.03 + row * 4.6 + random() * 1.5,
        s: 0.23 + random() * 0.11,
        turn: (random() - 0.5) * 24,
        kind: row > 0 ? 3 + (tufts.length % 2) : tufts.length % 3,
      });
    }
  return tufts;
})();

/* Shelf mushrooms: x, y, size. */
const MUSHROOMS = [
  [36, 1, 1],
  [44, 4.5, 0.78],
  [30, 5.5, 0.66],
];

export default function PondLog() {
  return (
    <g transform="translate(318 541) rotate(7)">
      <defs>
        <linearGradient id="pond-log" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a6272" />
          <stop offset="0.3" stopColor="#5f4052" />
          <stop offset="0.7" stopColor="#38243a" />
          <stop offset="1" stopColor="#1c1124" />
        </linearGradient>
        <radialGradient id="pond-log-end">
          <stop offset="0" stopColor="#d3a37c" />
          <stop offset="0.75" stopColor="#a87a62" />
          <stop offset="1" stopColor="#76504c" />
        </radialGradient>
      </defs>
      <path d="M-58 8Q0 30 72 10L70 4H-56Z" fill="#080414" opacity="0.5" />
      {/* A broken-off branch, splintered at the end */}
      <path
        d="M3 -13Q9 -20 13 -32L16 -30L18 -34.5L20 -30.5L24 -32Q22 -20 20 -12Z"
        fill="url(#pond-log)"
        stroke="#140c1a"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M11 -16Q14 -22 15.5 -27M16 -15Q18 -21 19 -26"
        stroke="#1d111f"
        strokeWidth="0.9"
        strokeLinecap="round"
        fill="none"
      />
      {/* The trunk: a little lumpy, its far end broken */}
      <path
        d="M-60 -16.5Q-44 -19.5 -28 -18Q-8 -20.5 10 -17.5Q34 -18 60 -14L64 -11L61 -8L68 -5L64 -1L69 3L64 5L65 9Q34 12.5 8 10.5Q-16 12.5 -34 9Q-48 9 -60 6.5Z"
        fill="url(#pond-log)"
        stroke="#140c1a"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <g fill="none" strokeLinecap="round">
        <path d={BARK.dark} stroke="#170c1c" strokeWidth="1" opacity="0.7" />
        <path d={BARK.light} stroke="#b88c98" strokeWidth="0.8" opacity="0.5" />
        {/* A knot */}
        <path
          d="M-20 -1Q-14 -6 -8 -1Q-14 4 -20 -1ZM-17 -1Q-14 -3.4 -11 -1Q-14 1.6 -17 -1Z"
          stroke="#170c1c"
          strokeWidth="1.1"
          fill="#2a1a2c"
        />
      </g>
      {/* The sawn end: bark, rings and cracks */}
      <ellipse
        cx="-60"
        cy="-5"
        rx="7.4"
        ry="12"
        fill="#4a3040"
        stroke="#140c1a"
        strokeWidth="1.6"
      />
      <ellipse cx="-60.3" cy="-5" rx="5.8" ry="10" fill="url(#pond-log-end)" />
      <g fill="none" stroke="#5c3a38" strokeLinecap="round">
        {[8, 6.1, 4.2, 2.2].map((r) => (
          <ellipse
            key={r}
            cx="-60"
            cy="-4.8"
            rx={n(r * 0.58)}
            ry={r}
            strokeWidth="0.7"
            opacity="0.75"
          />
        ))}
        <path
          d="M-60 -4.5L-63.5 -10M-60 -4.5L-57 1.5M-60 -4.5L-64.5 -2"
          strokeWidth="0.9"
        />
      </g>
      {MUSHROOMS.map(([x, y, size]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${size})`}>
          <path
            d="M-5.5 1Q0 4.6 5.5 1Q0 2.6 -5.5 1Z"
            fill="#0d0714"
            opacity="0.6"
          />
          <path
            d="M-6 0.4C-5.5 -4.4 5.5 -4.4 6 0.4Q0 3.2 -6 0.4Z"
            fill="#e0a15e"
            stroke="#2a1420"
            strokeWidth="0.9"
            strokeLinejoin="round"
          />
          <path
            d="M-4.6 -0.8Q0 -3.8 4.6 -0.8"
            stroke="#ffdca6"
            strokeWidth="0.9"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M-5 0.7Q0 2.8 5 0.7"
            stroke="#fff0d2"
            strokeWidth="0.8"
            fill="none"
          />
        </g>
      ))}
      <Moss tufts={LOG_MOSS} shadow={2} />
      <path
        d="M50 11Q72 17 88 10"
        stroke="#b9a5f0"
        strokeOpacity="0.35"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
}
