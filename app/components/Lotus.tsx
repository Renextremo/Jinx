import { n } from "../lib/leaf-shape";

/*
 * Lotus
 * -----
 * A pink lotus in bloom, about 90 wide, its foot at 0,0. Put <LotusDefs>
 * (its colors) with the same id inside the same drawing.
 */
/* ---- The lotus ----------------------------------------------------------------
   Rows of petals from back to front: tall ones behind, the cup in front, and
   a few that have fallen open to the sides.                                   */
function petal(length: number, width: number, tip = 0) {
  const w = width / 2;
  return `M0 0C${n(-w * 0.9)} ${n(-length * 0.16)} ${n(-w * 1.25)} ${n(-length * 0.58)} ${n(tip)} ${n(-length)}C${n(w * 1.25)} ${n(-length * 0.58)} ${n(w * 0.9)} ${n(-length * 0.16)} 0 0Z`;
}
type Petal = { angle: number; length: number; width: number };
const row = (angles: number[], length: number, width: number, droop = 0) =>
  angles.map((angle): Petal => ({
    angle,
    length: length * (1 - droop * Math.abs(angle / 90) ** 2),
    width,
  }));
const BACK = row([-58, 58, -35, 35, -12, 12], 47, 19, 0.2);
const MIDDLE = row([-70, 70, -46, 46, -23, 23, 0], 42, 20, 0.15);
const OPEN = row([-88, 88], 37, 15);
const CUP = row([-52, 52, -27, 27, 0], 29, 19, 0.1);

function Petals({ petals, fill }: { petals: Petal[]; fill: string }) {
  return petals.map(({ angle, length, width }) => (
    <g key={angle} transform={`rotate(${angle})`}>
      <path
        d={petal(length, width)}
        fill={`url(#${fill})`}
        stroke="#8c2f68"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      {/* A fold down the middle */}
      <path
        d={`M0 ${n(-length * 0.2)}Q${n(width * 0.06)} ${n(-length * 0.55)} 0 ${n(-length * 0.86)}`}
        fill="none"
        stroke="#c65a94"
        strokeWidth="0.8"
        strokeLinecap="round"
        opacity="0.18"
      />
    </g>
  ));
}

export default function Lotus({ id }: { id: string }) {
  return (
    <g>
      {/* Its glow, and its shadow on the leaf */}
      <ellipse cy="-16" rx="66" ry="46" fill={`url(#${id}-lotus-glow)`} />
      <ellipse cx="2" cy="3" rx="36" ry="8" fill="#08261f" opacity="0.5" />
      <Petals petals={BACK} fill={`${id}-petal-back`} />
      <Petals petals={MIDDLE} fill={`${id}-petal-middle`} />
      {/* The golden heart */}
      <ellipse cy="-19" rx="11" ry="6" fill="#f2a63a" />
      {[-11, -7, -3.5, 0, 3.5, 7, 11].map((sx, index) => (
        <g key={sx}>
          <path
            d={`M${sx * 0.6} -16L${sx} ${-26 - (index % 2) * 3}`}
            stroke="#ffd768"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <circle cx={sx} cy={-26.5 - (index % 2) * 3} r="1.5" fill="#fff0a8" />
        </g>
      ))}
      <Petals petals={OPEN} fill={`${id}-petal-middle`} />
      <Petals petals={CUP} fill={`${id}-petal-front`} />
    </g>
  );
}

export function LotusDefs({ id }: { id: string }) {
  return (
    <>
      <radialGradient id={`${id}-lotus-glow`}>
        <stop offset="0" stopColor="#ff9fd6" stopOpacity="0.5" />
        <stop offset="0.5" stopColor="#ff8fd0" stopOpacity="0.16" />
        <stop offset="1" stopColor="#ff8fd0" stopOpacity="0" />
      </radialGradient>
      {/* Petals: pale at the foot, pink at the tip; the back row darker */}
      {[
        ["back", "#f0a3cc", "#c74f93"],
        ["middle", "#ffd3e8", "#e970ad"],
        ["front", "#fff3f9", "#f79ac8"],
      ].map(([name, foot, tip]) => (
        <linearGradient
          key={name}
          id={`${id}-petal-${name}`}
          x1="0"
          y1="1"
          x2="0"
          y2="0"
        >
          <stop offset="0.1" stopColor={foot} />
          <stop offset="1" stopColor={tip} />
        </linearGradient>
      ))}
    </>
  );
}
