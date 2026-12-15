import type { CSSProperties, ReactNode } from "react";
import { RANKS, type Rank } from "../lib/catalog";

/*
 * RankBadge
 * ---------
 * Your rank: a big number inside a frame shaped like a stage of a frog's
 * life. The frame "grows up" as you climb:
 *
 *   1  a frog egg          4  a froglet (still a stub of tail)
 *   2  a tadpole           5  a frog
 *   3  a tadpole with legs 6  a frog with a crown
 *
 * Behind it, slow-turning rays of light (.rank-badge in extras.css).
 *
 * The number is part of the same drawing, so it always stays exactly in
 * place on the frame.
 *
 * How a frame is drawn: its shapes are drawn twice. First all of them in
 * dark ink with a thick edge (that makes one clean outline around the whole
 * silhouette), then again on top in the rank's color. Small details (bubbles,
 * crown) come last. Everything is on a 100 x 110 grid.
 */

const INK = "#12051f";

type Frame = {
  shapes: ReactNode; // the silhouette (no colors: those are added below)
  details?: ReactNode; // little extras: jelly bubbles, the crown
  number: { x: number; y: number; size: number }; // where the number goes
};

/* A frog's body seen from the front, with two eye bumps on top. */
const FROG_BODY = (
  <>
    <circle cx="27" cy="30" r="15" />
    <circle cx="73" cy="30" r="15" />
    <path d="M50 26C80 26 94 46 93 68 92 92 72 104 50 104 28 104 8 92 7 68 6 46 20 26 50 26Z" />
  </>
);

const FRAMES: Frame[] = [
  // 1. Frog egg: a round bubble of jelly with the egg inside.
  {
    shapes: <circle cx="50" cy="56" r="44" />,
    details: (
      <>
        <circle cx="50" cy="56" r="30" fill={INK} opacity="0.3" />
        {/* Little bubbles in the jelly */}
        <circle cx="24" cy="38" r="5" fill="#ffffff66" />
        <circle cx="80" cy="74" r="3.5" fill="#ffffff55" />
      </>
    ),
    number: { x: 50, y: 56, size: 46 },
  },
  // 2. Tadpole: a round head and a wiggly tail.
  {
    shapes: (
      <>
        <path d="M62 66C76 70 76 84 86 90 92 94 97 99 95 106 86 100 72 98 66 88 62 80 56 76 54 72Z" />
        <circle cx="42" cy="48" r="36" />
      </>
    ),
    number: { x: 42, y: 48, size: 40 },
  },
  // 3. Tadpole with back legs growing.
  {
    shapes: (
      <>
        <path d="M64 66C78 70 78 84 88 90 94 94 98 99 96 106 87 100 74 98 68 88 64 80 58 76 56 72Z" />
        {/* Back legs */}
        <path d="M22 70L10 88 4 90 4 96 16 95 32 78Z" />
        <path d="M58 76L60 96 54 100 58 105 68 100 70 80Z" />
        <circle cx="42" cy="46" r="34" />
      </>
    ),
    number: { x: 42, y: 46, size: 40 },
  },
  // 4. Froglet: nearly a frog, with a little stub of tail left.
  {
    shapes: (
      <>
        <path d="M44 98L50 109 56 98Z" />
        {FROG_BODY}
      </>
    ),
    number: { x: 50, y: 66, size: 42 },
  },
  // 5. Frog: a grown frog with front feet.
  {
    shapes: (
      <>
        <ellipse cx="18" cy="100" rx="14" ry="7" />
        <ellipse cx="82" cy="100" rx="14" ry="7" />
        {FROG_BODY}
      </>
    ),
    number: { x: 50, y: 66, size: 42 },
  },
  // 6. The top: a frog wearing a crown.
  {
    shapes: (
      <>
        <ellipse cx="18" cy="100" rx="14" ry="7" />
        <ellipse cx="82" cy="100" rx="14" ry="7" />
        {FROG_BODY}
      </>
    ),
    details: (
      <>
        {/* The crown, between the two head bumps */}
        <path
          d="M36 26L33 6 42 15 50 2 58 15 67 6 64 26Z"
          fill="#ffe14d"
          stroke={INK}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <circle cx="50" cy="19" r="3" fill="#f573b8" stroke={INK} strokeWidth="2" />
      </>
    ),
    number: { x: 50, y: 66, size: 42 },
  },
];

export default function RankBadge({ rank }: { rank: Rank }) {
  const index = Math.max(0, RANKS.indexOf(rank));
  const frame = FRAMES[index] ?? FRAMES[0];
  const id = `rank-${rank.id}`; // keeps each badge's color fade separate
  return (
    <div
      className="rank-badge"
      style={{ "--rank": rank.color } as CSSProperties}
      aria-hidden="true"
    >
      <div className="rank-badge-rays" />
      <svg viewBox="0 0 100 110" overflow="visible">
        <defs>
          {/* Light at the top, deeper at the bottom. */}
          <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0"
              stopColor={`color-mix(in srgb, ${rank.color} 60%, #fff)`}
            />
            <stop offset="0.55" stopColor={rank.color} />
            <stop
              offset="1"
              stopColor={`color-mix(in srgb, ${rank.color} 60%, ${INK})`}
            />
          </linearGradient>
        </defs>

        {/* 1. The ink outline around the whole shape */}
        <g fill={INK} stroke={INK} strokeWidth="7" strokeLinejoin="round">
          {frame.shapes}
        </g>
        {/* 2. The shape in the rank's color */}
        <g fill={`url(#${id}-fill)`}>{frame.shapes}</g>
        {/* 3. Little extras: jelly bubbles, the crown */}
        {frame.details}

        {/* The rank number, big and chunky with an ink edge. */}
        <text
          className="rank-badge-number"
          x={frame.number.x}
          y={frame.number.y}
          fontSize={frame.number.size}
        >
          {index + 1}
        </text>
      </svg>
    </div>
  );
}
