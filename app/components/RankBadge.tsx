import type { CSSProperties, ReactNode } from "react";
import { RANKS, type Rank } from "../lib/catalog";

/*
 * RankBadge
 * ---------
 * Your rank: a big number on a stage of a frog's life. It grows up a little
 * with every rank:
 *
 *   1  a tadpole, just the round head
 *   2  the tadpole grows its tail
 *   3  a little frog: legs, but no eyes yet
 *   4  the eyes pop up: a grown frog
 *   5  the frog prince, with a small crown
 *   6  the frog king, with a big crown and a royal cape
 *
 * No faces.
 *
 * Behind it, slow-turning rays of light (.rank-badge in extras.css).
 *
 * The look matches the hand-drawn art on the home screen (the lily pads and
 * the lotus): a thin ink line, one main color, and soft airbrushed shading:
 *   - a soft glow of light toward the top left,
 *   - a soft darker rim just inside the line, deeper at the bottom right,
 *   - round light bubbles as highlights.
 *
 * The number is part of the same drawing, so it always stays exactly in
 * place. Everything is on a 100 x 110 grid.
 */

const INK = "#12051f";
const LINE = 2.8; // the ink line around each part

/* The colors of one badge, all made from the rank's color. */
type Tones = { base: string; shade: string; light: string; belly: string };

/* One part of a drawing. Parts are drawn in order, back to front. */
type Part = {
  d: string;
  fill?: string; // a color of its own (the rank's color if left out)
  shade?: string; // the color of its soft rim
  line?: number; // thickness of the ink line (0: none)
  grow?: string; // class for the rank-up animation (see .rank-badge.is-growing)
};

type Drawing = {
  parts: (tones: Tones) => Part[];
  details: (tones: Tones, soft: string) => ReactNode; // bubbles, spots, lines
  number: { x: number; y: number; size: number };
};

/* A highlight bubble, like the ones on the lily pads: a soft round light. */
const Bubble = ({
  x,
  y,
  r,
  color,
}: {
  x: number;
  y: number;
  r: number;
  color: string;
}) => <circle cx={x} cy={y} r={r} fill={color} opacity="0.75" />;

/* ---- Pieces shared by the frogs --------------------------------------------- */
const FROG_BODY =
  "M50 30C78 30 94 46 94 69C94 92 74 104 50 104C26 104 6 92 6 69C6 46 22 30 50 30Z";
/* The two bulges on top where a frog's eyes sit: wide and low. */
const FROG_EYES = [
  "M13 34a17 11.5 0 1 0 34 0a17 11.5 0 1 0 -34 0Z",
  "M53 34a17 11.5 0 1 0 34 0a17 11.5 0 1 0 -34 0Z",
];
/* Front feet with three toes. The right one is the left one mirrored. */
const LEFT_FOOT =
  "M27 92C18 91 9 95 5 100C1 103 4 108 8 106C9 110 15 110 17 107C20 110 26 110 27 106C32 106 34 98 27 92Z";
const RIGHT_FOOT =
  "M73 92C82 91 91 95 95 100C99 103 96 108 92 106C91 110 85 110 83 107C80 110 74 110 73 106C68 106 66 98 73 92Z";

/* eyes: false for the little frog of rank 3, which has none yet. */
const frogParts = (tones: Tones, eyes = true): Part[] => [
  ...(eyes ? FROG_EYES.map((d): Part => ({ d, grow: "grow-eye" })) : []),
  { d: FROG_BODY },
  // The pale belly the number sits on.
  {
    d: "M50 53C70 53 81 62 81 77C81 92 67 100.5 50 100.500C33 100.5 19 92 19 77C19 62 30 53 50 53Z",
    fill: tones.belly,
    shade: tones.light,
    line: 0,
  },
];

/* The bubbles on a frog's body, mostly at the top left where the light is.
   Each one sits fully inside its shape, clear of the ink lines. */
/* crowned: the king's big crown sits right next to the bubble on the right
   eye, so that one is left out. */
const frogBubbles = (tones: Tones, crowned = false) => (
  <>
    <Bubble x={21} y={54} r={3.8} color={tones.light} />
    <Bubble x={28} y={44} r={2.1} color={tones.light} />
    <Bubble x={24} y={28} r={2.4} color={tones.light} />
    {!crowned && <Bubble x={64} y={27.5} r={2.2} color={tones.light} />}
    <Bubble x={84} y={84} r={1.6} color={tones.light} />
  </>
);

const DRAWINGS: Drawing[] = [
  // Rank 1. Tadpole: just a round head, no tail yet.
  {
    parts: (tones) => [
      {
        d: "M50 13C74 13 88 28 88 48C88 68 72 82 50 82C28 82 12 68 12 48C12 28 26 13 50 13Z",
      },
      {
        d: "M50 40C64 40 72 48 72 59C72 71 62 78.5 50 78.5C38 78.5 28 71 28 59C28 48 36 40 50 40Z",
        fill: tones.belly,
        shade: tones.light,
        line: 0,
      },
    ],
    details: (tones) => (
      <>
        <Bubble x={22} y={40} r={4.5} color={tones.light} />
        <Bubble x={31} y={28} r={2.4} color={tones.light} />
        <Bubble x={20} y={53} r={1.8} color={tones.light} />
        <Bubble x={78} y={36} r={1.6} color={tones.light} />
      </>
    ),
    number: { x: 50, y: 60, size: 36 },
  },
  // Rank 2. Tadpole: the head grows a wiggly tail with a fin.
  {
    parts: (tones) => [
      {
        d: "M56 66C70 60 76 72 82 77C88 82 93 78 99 77C100 89 93 99 82 99C72 99 67 90 60 87C55 85 51 83 48 81Z",
        grow: "grow-tail",
      },
      {
        d: "M42 13C66 13 80 28 80 48C80 68 64 82 42 82C20 82 4 68 4 48C4 28 18 13 42 13Z",
      },
      {
        d: "M42 40C56 40 64 48 64 59C64 71 54 78.5 42 78.5C30 78.5 20 71 20 59C20 48 28 40 42 40Z",
        fill: tones.belly,
        shade: tones.light,
        line: 0,
      },
    ],
    details: (tones, soft) => (
      <>
        {/* a soft fold line along the tail, like the veins on the pads */}
        <path
          d="M70 79C75 86 83 90 93 87"
          fill="none"
          stroke={tones.shade}
          strokeWidth="2.6"
          strokeLinecap="round"
          filter={soft}
        />
        <Bubble x={14} y={40} r={4.5} color={tones.light} />
        <Bubble x={23} y={28} r={2.4} color={tones.light} />
        <Bubble x={12} y={53} r={1.8} color={tones.light} />
        <Bubble x={70} y={36} r={1.6} color={tones.light} />
      </>
    ),
    number: { x: 42, y: 60, size: 36 },
  },
  // Rank 3. A little frog: it grew legs, but no eyes yet.
  {
    parts: (tones) => [
      ...frogParts(tones, false),
      { d: LEFT_FOOT, grow: "grow-foot" },
      { d: RIGHT_FOOT, grow: "grow-foot" },
    ],
    details: (tones) => (
      <>
        <Bubble x={21} y={54} r={3.8} color={tones.light} />
        <Bubble x={28} y={44} r={2.1} color={tones.light} />
        <Bubble x={84} y={84} r={1.6} color={tones.light} />
      </>
    ),
    number: { x: 50, y: 77, size: 38 },
  },
  // Rank 4. Frog: the eyes pop up, all grown up, with spots.
  {
    parts: (tones) => [
      ...frogParts(tones),
      { d: LEFT_FOOT },
      { d: RIGHT_FOOT },
    ],
    details: (tones, soft) => (
      <>
        {/* soft darker spots */}
        <g fill={tones.shade} filter={soft} opacity="0.9">
          <circle cx="86" cy="58" r="3.4" />
          <circle cx="80.5" cy="49" r="2.3" />
          <circle cx="12.5" cy="72" r="2.9" />
        </g>
        {frogBubbles(tones)}
      </>
    ),
    number: { x: 50, y: 77, size: 38 },
  },
  // Rank 5. The frog prince: a small gold crown between his eyes.
  {
    parts: (tones) => [
      ...frogParts(tones),
      { d: LEFT_FOOT },
      { d: RIGHT_FOOT },
      {
        d: "M39 33L36 15L44 22L50 10L56 22L64 15L61 33C55 35 45 35 39 33Z",
        fill: "#ffb624",
        shade: "#c46a06",
        grow: "grow-crown",
      },
    ],
    details: (tones) => (
      <>
        {frogBubbles(tones)}
        <g className="grow-crown">
          <path
            d="M50 22.5L53.5 27L50 31.5L46.5 27Z"
            fill="#e8334f"
            stroke={INK}
            strokeWidth="1.6"
          />
        </g>
      </>
    ),
    number: { x: 50, y: 77, size: 38 },
  },
  // Rank 6. The top: the frog king, with a big crown and a royal cape.
  {
    parts: (tones) => [
      // The royal cape behind him
      {
        d: "M20 44C6 58 -6 84 -8 106C2 110 12 106 20 108L80 108C88 106 98 110 108 106C106 84 94 58 80 44Z",
        fill: "#a32546",
        shade: "#5e0d2a",
        grow: "grow-cape",
      },
      ...frogParts(tones),
      { d: LEFT_FOOT },
      { d: RIGHT_FOOT },
      // The crown: red velvet inside, gold points in front
      {
        d: "M32 12L68 12L66 27L34 27Z",
        fill: "#c22a4d",
        shade: "#7a1434",
        grow: "grow-crown",
      },
      {
        d: "M32 31L27 5L39 15L50 -3L61 15L73 5L68 31C58 34.5 42 34.5 32 31Z",
        fill: "#ffb624",
        shade: "#c46a06",
        grow: "grow-crown",
      },
    ],
    details: (tones) => (
      <>
        {frogBubbles(tones, true)}
        {/* The jewels, and the pearls on the points */}
        <g className="grow-crown">
          <g stroke={INK} strokeWidth="1.8">
            <path d="M50 17.5L54.5 23L50 28.5L45.5 23Z" fill="#e8334f" />
            <circle cx="38" cy="24" r="2.8" fill="#49b7ff" />
            <circle cx="62" cy="24" r="2.8" fill="#49b7ff" />
            <circle cx="27" cy="5" r="3.6" fill="#fff6d0" />
            <circle cx="50" cy="-3" r="4.2" fill="#fff6d0" />
            <circle cx="73" cy="5" r="3.6" fill="#fff6d0" />
          </g>
        </g>
      </>
    ),
    number: { x: 50, y: 77, size: 38 },
  },
];

/* growing: play the rank-up animation (see RankResult.tsx).
     "color"  the badge just pops
     "stage"  it pops and the part this rank adds grows in (the tail, the
              legs, the eyes, the small crown, the cape and big crown) */
export default function RankBadge({
  rank,
  growing,
}: {
  rank: Rank;
  growing?: "color" | "stage";
}) {
  const index = Math.max(0, RANKS.indexOf(rank));
  // A new drawing for every rank
  const drawing = DRAWINGS[index] ?? DRAWINGS[0];
  const mix = (amount: number, other: string) =>
    `color-mix(in srgb, ${rank.color} ${amount}%, ${other})`;
  const tones: Tones = {
    base: rank.color,
    shade: mix(62, "#3a0f63"),
    light: mix(45, "#fff"),
    belly: mix(34, "#fff"),
  };
  const id = `rank-${rank.id}`;
  const soft = `url(#${id}-soft)`;
  return (
    <div
      className={
        `rank-badge stage-${index}` +
        (growing ? ` is-growing is-grow-${growing}` : "")
      }
      style={{ "--rank": rank.color } as CSSProperties}
      aria-hidden="true"
    >
      <div className="rank-badge-rays" />
      <svg viewBox="0 0 100 110" overflow="visible">
        <defs>
          {/* Airbrush: soft edges for the rims, spots and fold lines */}
          <filter
            id={`${id}-soft`}
            x="-50%"
            y="-50%"
            width="200%"
            height="200%"
          >
            <feGaussianBlur stdDeviation="1.1" />
          </filter>
          <filter id={`${id}-rim`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2.6" />
          </filter>
          {/* Light from the top left, fading out by the middle */}
          <linearGradient id={`${id}-light`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0.4" />
            <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>

        {drawing.parts(tones).map((part, i) => {
          const clip = `${id}-${i}`; // keeps the shading inside the line
          const line = part.line ?? LINE;
          return (
            <g key={i} className={part.grow}>
              <clipPath id={clip}>
                <path d={part.d} />
              </clipPath>
              <path d={part.d} fill={part.fill ?? tones.base} />
              <g clipPath={`url(#${clip})`}>
                <path d={part.d} fill={`url(#${id}-light)`} />
                {/* The soft darker rim inside the line, pushed toward the
                    bottom right so that side is darker. */}
                <path
                  d={part.d}
                  fill="none"
                  stroke={part.shade ?? tones.shade}
                  strokeWidth="9"
                  transform="translate(1.6 2.2)"
                  filter={`url(#${id}-rim)`}
                />
              </g>
              {!!line && (
                <path
                  d={part.d}
                  fill="none"
                  stroke={INK}
                  strokeWidth={line}
                  strokeLinejoin="round"
                />
              )}
            </g>
          );
        })}
        {drawing.details(tones, soft)}

        {/* The rank number, big and chunky with an ink edge. */}
        <text
          className="rank-badge-number"
          x={drawing.number.x}
          y={drawing.number.y}
          fontSize={drawing.number.size}
        >
          {index + 1}
        </text>
      </svg>
    </div>
  );
}
