import type { CSSProperties, ReactNode } from "react";

/*
 * frame-designs.tsx
 * -----------------
 * The drawings for the frames around profile pictures, used by
 * AvatarFrame.tsx. The higher the level a frame needs (see FRAMES in
 * app/lib/catalog.ts), the more there is to see:
 *
 *   levels 1 to 4     one clean ring, dressed up a little
 *   levels 6 to 9     precious rings with jewels, stars, a moon, crystals
 *   levels 10 to 16   little scenes with parts that move
 *   levels 18 to 25   the big ones: many layers, and lots going on
 *
 * Everything is drawn in a 140 x 140 box with the round picture (radius 50)
 * in the middle. Angles are in degrees, clockwise, and 0 is the top.
 *
 * Moving parts use the af-... classes in app/extras.css. Low power mode
 * stops them. Glows are wide see-through lines, not blurs: a match shows
 * many of these at once, and blurs would make phones slow.
 */

const INK = "#12051f";
const C = 70; // the middle of the box
const RING = 54; // how far out the main ring sits

/* ---- Helpers ---------------------------------------------------------------- */

const round = (n: number) => Math.round(n * 100) / 100;

/* The point at distance r from the middle, at an angle. */
function at(r: number, angle: number): [number, number] {
  const t = ((angle - 90) * Math.PI) / 180;
  return [round(C + r * Math.cos(t)), round(C + r * Math.sin(t))];
}

const spot = (r: number, angle: number) => at(r, angle).join(" ");

/* A curved line around the middle, from one angle to another. */
function arc(r: number, from: number, to: number) {
  return `M${spot(r, from)}A${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${spot(r, to)}`;
}

/* A piece of a ring. `skew` slants its ends, like the stripes on a candy. */
function piece(r0: number, r1: number, from: number, to: number, skew = 0) {
  return `M${spot(r0, from)}L${spot(r1, from + skew)}A${r1} ${r1} 0 0 1 ${spot(r1, to + skew)}L${spot(r0, to)}A${r0} ${r0} 0 0 0 ${spot(r0, from)}Z`;
}

/* [0, 1, 2 ... n - 1] */
const list = (n: number) => Array.from({ length: n }, (_, i) => i);

const wait = (seconds: number) =>
  ({ animationDelay: `${seconds}s` }) as CSSProperties;

/* Puts a drawing on the ring. Inside it, 0 0 is the spot and up is outward. */
function On({
  angle,
  r = RING,
  turn = 0,
  size = 1,
  children,
}: {
  angle: number;
  r?: number;
  turn?: number;
  size?: number;
  children: ReactNode;
}) {
  return (
    <g
      transform={`rotate(${angle} ${C} ${C}) translate(${C} ${C - r}) rotate(${turn}) scale(${size})`}
    >
      {children}
    </g>
  );
}

/* The same drawing on the left and, mirrored, on the right. */
function BothSides({ children }: { children: ReactNode }) {
  return (
    <>
      <g>{children}</g>
      <g transform={`translate(${C * 2} 0) scale(-1 1)`}>{children}</g>
    </>
  );
}

/* Colors that blend from the top left to the bottom right. */
function Blend({ id, colors }: { id: string; colors: string[] }) {
  return (
    <linearGradient id={id} x1="0.1" y1="0" x2="0.9" y2="1">
      {colors.map((color, i) => (
        <stop key={i} offset={i / (colors.length - 1)} stopColor={color} />
      ))}
    </linearGradient>
  );
}

const GOLD = ["#fff4b0", "#ffd23f", "#d98e04", "#ffdf70"];
const SILVER = ["#ffffff", "#c6d0f2", "#7d88bd", "#e4e9ff"];

/* ---- Shared parts ------------------------------------------------------------ */

function Circle({
  r,
  color,
  width,
  opacity,
  dash,
}: {
  r: number;
  color: string;
  width: number;
  opacity?: number;
  dash?: string;
}) {
  return (
    <circle
      cx={C}
      cy={C}
      r={r}
      fill="none"
      stroke={color}
      strokeWidth={width}
      opacity={opacity}
      strokeDasharray={dash}
    />
  );
}

/* A solid ring: dark outline, a lit outer edge and a shaded inner edge. */
function Band({
  color,
  light,
  dark,
  width = 9,
  r = RING,
}: {
  color: string;
  light: string;
  dark: string;
  width?: number;
  r?: number;
}) {
  return (
    <>
      <Circle r={r} color={INK} width={width + 5.5} />
      <Circle r={r} color={color} width={width} />
      <Circle r={r - width / 2 + 1} color={dark} width={2} opacity={0.75} />
      <Circle r={r + width / 2 - 0.8} color={light} width={1.6} opacity={0.9} />
    </>
  );
}

/* The shine on the top left of a ring. */
function Shine({ r = RING, opacity = 0.75 }: { r?: number; opacity?: number }) {
  return (
    <g
      fill="none"
      stroke="#fff"
      strokeWidth="2.6"
      strokeLinecap="round"
      opacity={opacity}
    >
      <path d={arc(r, 298, 330)} />
      <path d={arc(r, 338, 340)} />
    </g>
  );
}

/* A light that runs around the ring. */
function RunningLight({
  r = RING,
  width = 3,
  color = "#fff",
}: {
  r?: number;
  width?: number;
  color?: string;
}) {
  return (
    <g
      className="af-spin"
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
    >
      <path d={arc(r, 0, 46)} opacity="0.25" />
      <path d={arc(r, 20, 46)} opacity="0.4" />
      <path d={arc(r, 36, 46)} opacity="0.9" />
    </g>
  );
}

function Sparkle({
  angle,
  r,
  size,
  color = "#fff",
  delay = 0,
}: {
  angle: number;
  r: number;
  size: number;
  color?: string;
  delay?: number;
}) {
  const [x, y] = at(r, angle);
  const s = size;
  const n = size * 0.16;
  return (
    <path
      className="af-twinkle"
      style={wait(delay)}
      d={`M${x} ${y - s}Q${x + n} ${y - n} ${x + s} ${y}Q${x + n} ${y + n} ${x} ${y + s}Q${x - n} ${y + n} ${x - s} ${y}Q${x - n} ${y - n} ${x} ${y - s}Z`}
      fill={color}
    />
  );
}

/* A five-point star folded like paper: one side of each point is darker. */
function Star({
  size,
  light = "#fff0a0",
  color = "#ffd23f",
  dark = "#e09a0c",
}: {
  size: number;
  light?: string;
  color?: string;
  dark?: string;
}) {
  const corner = (i: number) => {
    const r = i % 2 ? size * 0.47 : size;
    const t = ((i * 36 - 90) * Math.PI) / 180;
    return `${round(r * Math.cos(t))} ${round(r * Math.sin(t))}`;
  };
  return (
    <g strokeLinejoin="round">
      <path
        d={`M${list(10).map(corner).join("L")}Z`}
        fill={color}
        stroke={INK}
        strokeWidth="4.4"
      />
      <path d={`M${list(10).map(corner).join("L")}Z`} fill={color} />
      {list(5).map((i) => (
        <path
          key={i}
          d={`M0 0L${corner(i * 2)}L${corner(i * 2 + 1)}Z`}
          fill={i === 0 || i > 3 ? color : dark}
        />
      ))}
      <path d={`M0 0L${corner(0)}L${corner(9)}Z`} fill={light} />
      <path d={`M0 0L${corner(8)}L${corner(7)}Z`} fill={light} />
    </g>
  );
}

/* A cut jewel. Give it three tones of one color. */
function Gem({
  size,
  tones: [light, color, dark],
  setting,
}: {
  size: number;
  tones: [string, string, string];
  setting?: string;
}) {
  const corners = (r: number) =>
    list(8).map((i) => {
      const t = ((i * 45 + 22.5) * Math.PI) / 180;
      return [round(r * Math.cos(t)), round(r * Math.sin(t))];
    });
  const outer = corners(size);
  const inner = corners(size * 0.55);
  // One tone per cut side, lit from the top left.
  const sides = [dark, dark, color, color, light, light, color, dark];
  return (
    <g strokeLinejoin="round">
      <circle r={size + (setting ? 3.6 : 1.8)} fill={INK} />
      {setting && <circle r={size + 2} fill={setting} />}
      {setting && <circle r={size + 0.6} fill={INK} opacity="0.55" />}
      {outer.map((from, i) => {
        const j = (i + 1) % 8;
        return (
          <path
            key={i}
            d={`M${from}L${outer[j]}L${inner[j]}L${inner[i]}Z`}
            fill={sides[i]}
          />
        );
      })}
      <path d={`M${inner.join("L")}Z`} fill={color} />
      <path
        d={`M${inner[3]}L${inner[4]}L${inner[5]}L${inner[6]}Z`}
        fill={light}
        opacity="0.8"
      />
      <circle cx={-size * 0.35} cy={-size * 0.4} r={size * 0.17} fill="#fff" />
    </g>
  );
}

const RUBY: [string, string, string] = ["#ff9aa8", "#ee2f4f", "#950f35"];
const SAPPHIRE: [string, string, string] = ["#a5dcff", "#2f8df0", "#1545a0"];
const EMERALD: [string, string, string] = ["#a9f7b8", "#25b45a", "#0b6a3a"];
const AMETHYST: [string, string, string] = ["#ecc4ff", "#a640f0", "#5a149c"];

/* A crown standing on 0 0. */
function Crown({
  gold,
  velvet = ["#b23ce8", "#5f1496"],
}: {
  gold: string;
  velvet?: [string, string];
}) {
  const outline = "M-18 -3L-22 -19L-11.5 -11L0 -25L11.5 -11L22 -19L18 -3Z";
  return (
    <g strokeLinejoin="round">
      <path
        d="M-15 -5C-15 -18 15 -18 15 -5Z"
        fill={velvet[1]}
        stroke={INK}
        strokeWidth="4"
      />
      <path d="M-13 -5C-12 -16 2 -17 3 -5Z" fill={velvet[0]} />
      <path d={outline} fill={gold} stroke={INK} strokeWidth="4.6" />
      <path d={outline} fill={gold} />
      {/* The shaded side of each point. */}
      <path d="M0 -25L11.5 -11L5 -5L0 -5Z" fill="#b86e00" opacity="0.55" />
      <path d="M22 -19L18 -3L12 -5L11.5 -11Z" fill="#b86e00" opacity="0.55" />
      <path d="M-22 -19L-11.5 -11L-13 -5Z" fill="#b86e00" opacity="0.3" />
      <path
        d="M-1.2 -20L-9 -10"
        stroke="#fffbe0"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* The band at the bottom. */}
      <path
        d="M-19 -7Q0 -2.5 19 -7L18 2Q0 6.5 -18 2Z"
        fill={gold}
        stroke={INK}
        strokeWidth="2.2"
      />
      <path
        d="M-16.5 -4.7Q0 -0.4 16.5 -4.7"
        fill="none"
        stroke="#fffbe0"
        strokeWidth="1.2"
        opacity="0.9"
      />
      <g transform="translate(0 0.8)">
        <Gem size={3.4} tones={EMERALD} />
      </g>
      {[-10.5, 10.5].map((x) => (
        <circle
          key={x}
          cx={x}
          cy="-0.5"
          r="2"
          fill="#ff5c7a"
          stroke={INK}
          strokeWidth="1.2"
        />
      ))}
      {/* Pearls on the points. */}
      {[
        [-22, -20, 2.6],
        [0, -26.5, 3.4],
        [22, -20, 2.6],
      ].map(([x, y, r]) => (
        <g key={x}>
          <circle
            cx={x}
            cy={y}
            r={r}
            fill="#fff"
            stroke={INK}
            strokeWidth="2"
          />
          <circle
            cx={x + r * 0.25}
            cy={y + r * 0.3}
            r={r * 0.55}
            fill="#c9b6e8"
          />
          <circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.35} fill="#fff" />
        </g>
      ))}
    </g>
  );
}

/* A leaf growing up from 0 0. */
function Leaf({
  light,
  color,
  vein,
}: {
  light: string;
  color: string;
  vein: string;
}) {
  return (
    <g>
      <path
        d="M0 1C-9 -3 -8 -12 0 -18C8 -12 9 -3 0 1Z"
        fill={color}
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M0 -0.5C-7 -4 -6.3 -11.5 0 -16.3Z" fill={light} />
      <path
        d="M0 0L0 -14M0 -4L-3.8 -7.2M0 -4L3.8 -7.2M0 -8L-3 -10.8M0 -8L3 -10.8"
        fill="none"
        stroke={vein}
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.8"
      />
    </g>
  );
}

/* A puffy cloud: dark outline, shaded body, lit tops. */
function Cloud({
  light,
  color,
  dark,
}: {
  light: string;
  color: string;
  dark: string;
}) {
  const puffs = [
    [-15, 2, 6.5],
    [-6.5, -3, 9],
    [5, -4.5, 9.5],
    [14.5, 1.5, 7],
    [0, 4, 7],
  ];
  return (
    <g>
      {puffs.map(([x, y, r]) => (
        <circle key={x} cx={x} cy={y} r={r + 2.3} fill={INK} />
      ))}
      {puffs.map(([x, y, r]) => (
        <circle key={x} cx={x} cy={y} r={r} fill={dark} />
      ))}
      {puffs.slice(0, 4).map(([x, y, r]) => (
        <circle key={x} cx={x - 0.4} cy={y - 1.6} r={r - 1.5} fill={color} />
      ))}
      {puffs.slice(0, 4).map(([x, y, r]) => (
        <circle key={x} cx={x - 1.4} cy={y - 3} r={r * 0.52} fill={light} />
      ))}
    </g>
  );
}

/* A see-through bubble. */
function Bubble({ r }: { r: number }) {
  return (
    <g fill="none" strokeLinecap="round">
      <circle r={r + 1.2} stroke={INK} strokeWidth="1.6" opacity="0.6" />
      <circle
        r={r}
        fill="#8fdcff"
        fillOpacity="0.32"
        stroke="#e6faff"
        strokeWidth="1.6"
      />
      <path
        d={`M${r * 0.62} ${r * 0.1}A${r * 0.62} ${r * 0.62} 0 0 1 ${r * 0.1} ${r * 0.62}`}
        stroke="#ff9fe0"
        strokeWidth={r * 0.2}
        opacity="0.85"
      />
      <path
        d={`M${-r * 0.6} ${-r * 0.1}A${r * 0.62} ${r * 0.62} 0 0 1 ${-r * 0.1} ${-r * 0.6}`}
        stroke="#fff"
        strokeWidth={r * 0.26}
      />
    </g>
  );
}

/* A pointed crystal growing up from 0 0. */
function Crystal({ w, h, fill }: { w: number; h: number; fill: string }) {
  const neck = -h * 0.66;
  return (
    <g strokeLinejoin="round">
      <path
        d={`M${-w} 3L${-w} ${neck}L0 ${-h}L${w} ${neck}L${w} 3Z`}
        fill={fill}
        stroke={INK}
        strokeWidth="2.4"
      />
      <path
        d={`M${w * 0.25} 3L${w * 0.25} ${neck + 1.5}L0 ${-h}L${w} ${neck}L${w} 3Z`}
        fill="#3f9fdc"
        opacity="0.75"
      />
      <path
        d={`M${-w} ${neck}L0 ${-h}L${w * 0.25} ${neck + 1.5}Z`}
        fill="#fff"
      />
      <path
        d={`M${-w * 0.5} ${neck + 4}L${-w * 0.5} -2`}
        stroke="#fff"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </g>
  );
}

/* One curling tongue of fire. */
const FLAME =
  "M-8 3C-10 -5 -3 -8 -4.5 -19C0 -17 2 -13 2.5 -10C4 -11.5 4.5 -13 4.5 -15C8.5 -10 10 -3 8 3Z";

/* ---- The frames, in the order they unlock ---------------------------------------- */

export function design(frameId: string, uid: string): ReactNode {
  const id = (name: string) => `${uid}-${name}`;
  const url = (name: string) => `url(#${uid}-${name})`;

  switch (frameId) {
    /* Level 2. A twisted candy cane in four flavors. */
    case "frame-candy": {
      const flavors = ["#ff5fae", "#ffc928", "#3fc3ff", "#5fdc78"];
      return (
        <>
          <Circle r={RING} color={INK} width={15.5} />
          <Circle r={RING} color="#fff6ee" width={10} />
          {list(16).map((i) => (
            <path
              key={i}
              d={piece(49, 59, i * 22.5, i * 22.5 + 12, 13)}
              fill={flavors[i % 4]}
            />
          ))}
          <Circle r={50.4} color="#5a1670" width={2.8} opacity={0.28} />
          <Circle r={56.6} color="#fff" width={1.8} opacity={0.5} />
          <Shine r={55.8} opacity={0.95} />
        </>
      );
    }

    /* Level 3. A wreath of leaves with buds and a lotus. */
    case "frame-lily":
      return (
        <>
          <defs>
            <Blend id={id("vine")} colors={["#8fd65a", "#3f9a4a", "#256b3c"]} />
          </defs>
          {list(20).map((i) => (
            <On
              key={i}
              angle={i * 18 + 9}
              r={i % 2 ? 57 : 58.5}
              turn={i % 2 ? 40 : -24}
              size={i % 2 ? 0.8 : 0.92}
            >
              <Leaf
                light={i % 2 ? "#b5ea6c" : "#7fd069"}
                color={i % 2 ? "#6dbb45" : "#379a4f"}
                vein="#1f6134"
              />
            </On>
          ))}
          <Band
            color={url("vine")}
            light="#d0f78c"
            dark="#174d2d"
            width={6.5}
          />
          <Shine r={55} opacity={0.6} />
          {[72, 288].map((angle) => (
            <On key={angle} angle={angle} r={55}>
              <path
                d="M0 2C-6 -1 -4.5 -9 0 -12C4.5 -9 6 -1 0 2Z"
                fill="#ff8ec8"
                stroke={INK}
                strokeWidth="2.2"
              />
              <path d="M0 1C-4 -1 -3 -8 0 -10.5Z" fill="#ffd0e8" />
              <path
                d="M-4.5 -2.5Q0 5 4.5 -2.5L3 3L-3 3Z"
                fill="#4caf50"
                stroke={INK}
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </On>
          ))}
          {/* The lotus. */}
          <g
            transform="translate(70 128)"
            stroke={INK}
            strokeWidth="2"
            strokeLinejoin="round"
          >
            {[-82, 82, -56, 56, -28, 28, 0].map((turn) => (
              <g key={turn} transform={`rotate(${turn})`}>
                <path
                  d="M0 2C-7 -4 -5.5 -13 0 -18C5.5 -13 7 -4 0 2Z"
                  fill={Math.abs(turn) > 50 ? "#f06cb4" : "#ff9fd2"}
                />
                <path
                  d="M0 0C-4 -4 -3.5 -11 0 -15.5Z"
                  fill="#ffdcef"
                  stroke="none"
                />
              </g>
            ))}
            {[-34, 34].map((turn) => (
              <path
                key={turn}
                transform={`rotate(${turn})`}
                d="M0 3C-5 -1 -4 -8 0 -11.5C4 -8 5 -1 0 3Z"
                fill="#ffc4e3"
              />
            ))}
            <ellipse cy="0.5" rx="4.6" ry="3.6" fill="#ffd43e" />
            <path
              d="M-2 0.5L-2 0.6M0 -0.8L0 -0.7M2 0.5L2 0.6"
              strokeWidth="1.3"
              strokeLinecap="round"
              stroke="#b56a00"
            />
          </g>
        </>
      );

    /* Level 4. Toadstools, moss and grass on a ring of bark. */
    case "frame-mushroom":
      return (
        <>
          <defs>
            <Blend id={id("bark")} colors={["#b98255", "#85552f", "#553017"]} />
          </defs>
          {/* Grass behind the ring. */}
          {[18, 64, 112, 157, 203, 248, 300, 338].map((angle) => (
            <On key={angle} angle={angle} r={57}>
              <path
                d="M-5 3Q-5 -5 -9 -9Q-2 -6 -1 0Q-1 -8 1 -13Q4 -6 3 0Q4 -5 8 -7Q6 -2 5 3Z"
                fill="#58b04a"
                stroke={INK}
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
            </On>
          ))}
          <Band color={url("bark")} light="#dba676" dark="#371b0b" />
          {/* Lines in the wood. */}
          <g
            fill="none"
            stroke="#41210f"
            strokeWidth="1.3"
            strokeLinecap="round"
            opacity="0.75"
          >
            {list(9).map((i) => (
              <path
                key={i}
                d={arc(
                  i % 2 ? 52.6 : 55.4,
                  i * 40 + 6,
                  i * 40 + 24 + (i % 3) * 5,
                )}
              />
            ))}
          </g>
          {/* Moss along the edge. */}
          {[84, 180, 272].map((angle) => (
            <On key={angle} angle={angle} r={58}>
              <path
                d="M-13 0Q-11 -5 -7 -3.5Q-4 -7 0 -4.5Q4 -7 7 -3.5Q11 -5 13 0Q9 5 5 2Q2 6 -2 2.5Q-7 6 -13 0Z"
                fill="#6cc04f"
                stroke={INK}
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M-9 -1.5Q-6 -3 -4 -1.5M0 -2Q3 -4 5 -2"
                fill="none"
                stroke="#b6ee80"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </On>
          ))}
          {[
            [38, 1, 8],
            [132, 0.82, -8],
            [160, 0.6, 10],
            [226, 1, 6],
            [252, 0.62, -8],
            [318, 1.15, -6],
            [346, 0.66, 8],
          ].map(([angle, size, turn]) => (
            <On key={angle} angle={angle} r={56} size={size} turn={turn}>
              <path
                d="M-3 4Q-2.5 -3 -2.5 -6L2.5 -6Q2.5 -3 3.5 4Z"
                fill="#fff1d6"
                stroke={INK}
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path d="M1 -5L1.8 3" stroke="#d6b98d" strokeWidth="1.5" />
              <path
                d="M-10 -6C-10 -19 10 -19 10 -6Q0 -2.5 -10 -6Z"
                fill="#e2342f"
                stroke={INK}
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <path
                d="M3 -15C9 -14 9.5 -8 9 -6.3L3 -4.8Q7 -9 3 -15Z"
                fill="#a3172a"
              />
              <path
                d="M-7 -5.5Q0 -3.6 7 -5.5"
                fill="none"
                stroke="#ffd9b8"
                strokeWidth="1.4"
              />
              <circle cx="-4.5" cy="-10" r="2" fill="#fff" />
              <circle cx="1.8" cy="-12.3" r="1.7" fill="#fff" />
              <circle cx="4.8" cy="-8.2" r="1.3" fill="#fff" />
            </On>
          ))}
        </>
      );

    /* Level 6. Beaded gold, four big jewels and a crown. */
    case "frame-crown":
      return (
        <>
          <defs>
            <Blend id={id("gold")} colors={GOLD} />
          </defs>
          <Circle r={60} color={INK} width={6} />
          <Circle r={60} color="#ffcf3a" width={3} />
          <Band color={url("gold")} light="#fffbe0" dark="#8a5200" width={8} />
          {/* Beads on the outside. */}
          {list(40).map((i) => {
            const [x, y] = at(60.5, i * 9);
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="2.3"
                fill={i > 27 || i < 5 ? "#fff0a0" : "#f2b41c"}
                stroke="#7a4600"
                strokeWidth="0.9"
              />
            );
          })}
          <Circle r={RING} color="#8a5200" width={1} opacity={0.5} />
          <Shine r={55.5} opacity={0.9} />
          {(
            [
              [90, RUBY],
              [180, SAPPHIRE],
              [270, EMERALD],
            ] as const
          ).map(([angle, tones]) => (
            <On key={angle} angle={angle} r={55.5} turn={-angle}>
              <Gem size={5.6} tones={tones} setting={url("gold")} />
            </On>
          ))}
          {[45, 135, 225, 315].map((angle) => (
            <On key={angle} angle={angle} r={55}>
              <path
                d="M0 -5L3.4 0L0 5L-3.4 0Z"
                fill="#c03cf0"
                stroke={INK}
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path d="M0 -4L0 4L-2.6 0Z" fill="#f0bcff" />
            </On>
          ))}
          <g transform="translate(70 17) scale(0.88)">
            <Crown gold={url("gold")} velvet={["#f04a6a", "#9c1238"]} />
          </g>
        </>
      );

    /* Level 7. Night-blue enamel with constellations and folded gold stars. */
    case "frame-stars":
      return (
        <>
          <defs>
            <Blend id={id("gold")} colors={GOLD} />
            <Blend
              id={id("night")}
              colors={["#5b3fd6", "#2b1b86", "#170c50"]}
            />
          </defs>
          <Circle r={55} color={INK} width={17} />
          <Circle r={55} color={url("gold")} width={12} />
          <Circle r={55} color="#7a4600" width={8.6} />
          <Circle r={55} color={url("night")} width={7.4} />
          {/* Constellations on the enamel. */}
          {list(4).map((i) => (
            <g key={i} transform={`rotate(${i * 90} 70 70)`}>
              <path
                d={`M${spot(53.5, 24)}L${spot(57, 34)}L${spot(53.5, 45)}L${spot(57, 55)}L${spot(54, 66)}`}
                fill="none"
                stroke="#b9a8ff"
                strokeWidth="0.8"
              />
              {[
                [53.5, 24],
                [57, 34],
                [53.5, 45],
                [57, 55],
                [54, 66],
              ].map(([r, angle], j) => {
                const [x, y] = at(r, angle);
                return (
                  <circle
                    key={j}
                    cx={x}
                    cy={y}
                    r={j === 2 ? 1.5 : 1}
                    fill="#fff7c2"
                  />
                );
              })}
            </g>
          ))}
          <path
            d={arc(60.2, 296, 338)}
            fill="none"
            stroke="#fffbe0"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {[45, 135, 225, 315].map((angle) => (
            <On key={angle} angle={angle} r={61} turn={-angle}>
              <Star size={6} light="#fff" color="#ffeca0" dark="#e8bc50" />
            </On>
          ))}
          {[90, 180, 270].map((angle) => (
            <On key={angle} angle={angle} r={58} turn={-angle}>
              <Star size={10.5} />
            </On>
          ))}
          <On angle={0} r={59}>
            <Star size={14} />
          </On>
          <Sparkle angle={24} r={69} size={4.5} color="#fff3b0" />
          <Sparkle angle={112} r={69} size={3.6} delay={0.6} />
          <Sparkle angle={204} r={69} size={4} color="#fff3b0" delay={1.1} />
          <Sparkle angle={292} r={70} size={4.5} delay={0.3} />
        </>
      );

    /* Level 8. Silver and midnight, the phases of the moon, and a crescent. */
    case "frame-moon": {
      // How much of each little moon is lit, from new to full and back.
      const phase = (lit: number) => {
        const bulge = round(3.5 * Math.abs(1 - lit * 2));
        return `M0 -3.5A3.5 3.5 0 0 1 0 3.5A${bulge} 3.5 0 0 ${lit > 0.5 ? 1 : 0} 0 -3.5Z`;
      };
      return (
        <>
          <defs>
            <Blend id={id("silver")} colors={SILVER} />
            <Blend
              id={id("night")}
              colors={["#4656c4", "#232c7c", "#0f1448"]}
            />
            <Blend id={id("moon")} colors={["#fffdf0", "#ffe9a0", "#e0aa4c"]} />
          </defs>
          <Circle r={55} color={INK} width={17.5} />
          <Circle r={55} color={url("silver")} width={12.5} />
          <Circle r={55} color="#39427e" width={10} />
          <Circle r={55} color={url("night")} width={9} />
          {/* Tiny stars on the ring. */}
          {list(24).map((i) => {
            const [x, y] = at(i % 2 ? 57 : 53, i * 15 + 8);
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r={i % 3 ? 0.6 : 0.9}
                fill="#dfe5ff"
              />
            );
          })}
          {[0.12, 0.3, 0.5, 0.75, 1, 0.75, 0.5, 0.3, 0.12].map((lit, i) => (
            <On key={i} angle={84 + i * 27} r={55} turn={-(84 + i * 27)}>
              <circle
                r="4.3"
                fill="#0a0d33"
                stroke="#8f9be0"
                strokeWidth="0.7"
              />
              <g transform={i > 4 ? "scale(-1 1)" : undefined}>
                <path d={phase(lit)} fill="#fff1bd" />
              </g>
            </On>
          ))}
          <path
            d={arc(60.5, 296, 345)}
            fill="none"
            stroke="#fff"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          {/* The crescent, with craters and a star on a chain. */}
          <g transform="translate(108 27)">
            <circle r="25" fill="#ffe9a0" opacity="0.1" />
            <circle r="20.5" fill="#ffe9a0" opacity="0.14" />
            <path
              d="M0 -18A18 18 0 1 0 18 4A14 14 0 1 1 0 -18Z"
              fill={url("moon")}
              stroke={INK}
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <path
              d="M-5 -15A15.5 15.5 0 0 0 -13 9"
              fill="none"
              stroke="#fff"
              strokeWidth="1.8"
              strokeLinecap="round"
              opacity="0.9"
            />
            <g fill="#d99e48" opacity="0.75">
              <circle cx="-9" cy="4" r="2.1" />
              <circle cx="-3" cy="12" r="2.6" />
              <circle cx="5" cy="13.5" r="1.5" />
              <circle cx="-10" cy="-4" r="1.2" />
            </g>
            <path
              d="M3 -15L7 -7"
              stroke="#e4e9ff"
              strokeWidth="1.2"
              strokeDasharray="1.5 1.2"
            />
            <g transform="translate(8 -3) rotate(8)">
              <Star size={5.6} light="#fff" color="#ffe9a0" dark="#e0aa4c" />
            </g>
          </g>
          <Sparkle angle={318} r={70} size={5.5} color="#fff3b0" />
          <Sparkle angle={262} r={70} size={4} delay={0.7} />
          <Sparkle angle={140} r={70} size={4.5} delay={1.3} color="#dfe5ff" />
          <Sparkle angle={352} r={69} size={3.5} delay={0.4} />
        </>
      );
    }

    /* Level 9. Clusters of cut crystal, snowflakes and frost. */
    case "frame-ice":
      return (
        <>
          <defs>
            <Blend
              id={id("ice")}
              colors={["#ffffff", "#b4ecff", "#5fb9ee", "#d8f6ff"]}
            />
          </defs>
          {[20, 75, 128, 180, 232, 285, 340].map((angle, i) => {
            const size = [1.05, 0.85, 1, 1.1, 1, 0.85, 1.05][i];
            return (
              <On key={angle} angle={angle} r={57.5} size={size}>
                {[
                  [-32, 3.4, 14],
                  [32, 3.4, 12],
                  [0, 4.6, 21],
                ].map(([turn, w, h]) => (
                  <g key={turn} transform={`rotate(${turn})`}>
                    <Crystal w={w} h={h} fill={url("ice")} />
                  </g>
                ))}
              </On>
            );
          })}
          <Band color={url("ice")} light="#ffffff" dark="#2c7db8" />
          {/* Cracks in the ice. */}
          <g
            fill="none"
            stroke="#3f9fdc"
            strokeWidth="1.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.9"
          >
            {[42, 98, 152, 206, 262].map((angle) => (
              <path
                key={angle}
                d={`M${spot(58, angle)}L${spot(55, angle + 3)}L${spot(53, angle + 1)}L${spot(51, angle + 5)}M${spot(55, angle + 3)}L${spot(55.5, angle + 8)}`}
              />
            ))}
          </g>
          <Shine opacity={1} />
          {[
            [48, 1],
            [105, 0.75],
            [257, 0.75],
            [312, 1],
          ].map(([angle, size]) => (
            <On key={angle} angle={angle} r={62} size={size}>
              {[INK, "#fff"].map((color) => (
                <g
                  key={color}
                  fill="none"
                  stroke={color}
                  strokeWidth={color === INK ? 4.4 : 1.7}
                  strokeLinecap="round"
                >
                  {[0, 60, 120, 180, 240, 300].map((turn) => (
                    <path
                      key={turn}
                      transform={`rotate(${turn})`}
                      d="M0 0L0 -7.5M-2.2 -6.2L0 -4.2L2.2 -6.2"
                    />
                  ))}
                </g>
              ))}
            </On>
          ))}
          <Sparkle angle={2} r={68} size={4.5} />
          <Sparkle angle={156} r={70} size={4} delay={0.9} />
          <Sparkle angle={204} r={70} size={3.6} delay={0.4} />
        </>
      );

    /* Level 10. Under the sea: waves, coral, a starfish, rising bubbles. */
    case "frame-bubbles":
      return (
        <>
          <defs>
            <Blend
              id={id("sea")}
              colors={["#9df0ff", "#37b6ec", "#1666b8", "#1c86d1"]}
            />
          </defs>
          {/* Coral and seaweed growing behind the ring. */}
          <On angle={146} r={57}>
            {[INK, "#ff6f91"].map((color) => (
              <path
                key={color}
                d="M0 3L0 -8M0 -3L-7 -9L-7 -14M0 -8L-2 -16M0 -6L6 -11L6 -17M6 -11L10 -13"
                fill="none"
                stroke={color}
                strokeWidth={color === INK ? 8 : 4}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ))}
            <path
              d="M-7.5 -10L-7.5 -13.5M-1 -9L-2.6 -15M5.5 -12L5.5 -16"
              stroke="#ffc1cc"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </On>
          <On angle={214} r={57}>
            {[INK, "#36c08a"].map((color) => (
              <path
                key={color}
                d="M-5 3Q-9 -4 -5 -9T-6 -18M1 3Q4 -4 0 -9T3 -21M7 3Q11 -3 8 -8T10 -14"
                fill="none"
                stroke={color}
                strokeWidth={color === INK ? 7 : 3.4}
                strokeLinecap="round"
              />
            ))}
            <path
              d="M1.5 1Q3.5 -4 0 -9"
              fill="none"
              stroke="#a6f5cf"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </On>
          <Band color={url("sea")} light="#e6fcff" dark="#0b3c7a" width={10} />
          {/* Waves around the ring. */}
          {list(18).map((i) => (
            <On key={i} angle={i * 20} r={54}>
              <path
                d="M-8.5 1.5Q-4 -4 0 0.5Q3 3 5 0Q4 -2.5 2 -1.5"
                fill="none"
                stroke="#d9faff"
                strokeWidth="1.5"
                strokeLinecap="round"
                opacity="0.85"
              />
            </On>
          ))}
          <Shine r={56.5} opacity={0.9} />
          {/* A starfish and a shell. */}
          <g transform="translate(86 125) rotate(14)">
            <path
              d="M0 -10Q2 -4 3.5 -3.4Q8 -4 10 -3Q6 1 5.6 2.5Q6 7 6.2 9Q2 6 0 5.6Q-2 6 -6.2 9Q-6 7 -5.6 2.5Q-6 1 -10 -3Q-8 -4 -3.5 -3.4Q-2 -4 0 -10Z"
              fill="#ffa53c"
              stroke={INK}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <g fill="#ffe0a3">
              {list(5).map((i) => (
                <circle key={i} cy="-5" r="1" transform={`rotate(${i * 72})`} />
              ))}
              <circle r="1.5" />
            </g>
          </g>
          <g transform="translate(56 126) rotate(-12)">
            <path
              d="M0 6L-9 -1C-9 -11 9 -11 9 -1Z"
              fill="#ffc2e0"
              stroke={INK}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path
              d="M0 5L-5.5 -5.5M0 5L-2 -7.5M0 5L2 -7.5M0 5L5.5 -5.5"
              stroke="#d667a4"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            <path
              d="M-6.5 -3Q-5 -7 -1 -7.3"
              fill="none"
              stroke="#fff"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </g>
          {[
            [32, 8, 0],
            [56, 4.5, 0.5],
            [82, 6.5, 1.1],
            [110, 4, 1.7],
            [250, 4.5, 0.8],
            [276, 7, 0.3],
            [302, 4, 1.4],
            [326, 9, 0.9],
            [352, 5, 1.9],
          ].map(([angle, r, delay]) => {
            const [x, y] = at(59 + r / 3, angle);
            return (
              <g key={angle} className="af-bob" style={wait(-delay)}>
                <g transform={`translate(${x} ${y})`}>
                  <Bubble r={r} />
                </g>
              </g>
            );
          })}
        </>
      );

    /* Level 12. Three layers of fire around a ring of cracked lava. */
    case "frame-flames": {
      const tongues = list(14).map((i) => ({
        angle: i * (360 / 14),
        size: [1.02, 0.78, 0.92, 0.72][i % 4],
      }));
      const layer = (color: string, scale: number, outline = false) =>
        tongues.map(({ angle, size }) => (
          <On key={`${color}${angle}`} angle={angle} r={56} size={size}>
            <path
              d={FLAME}
              transform={`scale(${scale})`}
              fill={color}
              stroke={outline ? INK : undefined}
              strokeWidth={outline ? 5 : undefined}
              strokeLinejoin="round"
            />
          </On>
        ));
      return (
        <>
          <defs>
            <Blend id={id("lava")} colors={["#8a2416", "#4a0d12", "#2b060e"]} />
          </defs>
          <Circle r={64} color="#ff5a1f" width={14} opacity={0.16} />
          {/* Small flames between the big ones. */}
          <g className="af-flicker" style={wait(-0.3)}>
            {tongues.map(({ angle }, i) => (
              <On key={i} angle={angle + 13} r={56} size={0.66}>
                <path
                  d={FLAME}
                  fill="#c81e1e"
                  stroke={INK}
                  strokeWidth="5"
                  strokeLinejoin="round"
                />
                <path d={FLAME} fill="#c81e1e" />
                <path d={FLAME} transform="scale(0.6)" fill="#ff6a1a" />
              </On>
            ))}
          </g>
          <g className="af-flicker">
            {layer(INK, 1, true)}
            {layer("#ee3a17", 1)}
            {layer("#ff8a1c", 0.74)}
            {layer("#ffd83d", 0.48)}
            {layer("#fffbd0", 0.24)}
          </g>
          <Band color={url("lava")} light="#ff7a3c" dark="#16030a" />
          {/* Glowing cracks. */}
          {["#ff5a1f", "#ffe066"].map((color, n) => (
            <g
              key={color}
              className={n ? "af-pulse" : undefined}
              fill="none"
              stroke={color}
              strokeWidth={n ? 1.1 : 3}
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={n ? 1 : 0.75}
            >
              {list(9).map((i) => {
                const a = i * 40;
                return (
                  <path
                    key={i}
                    d={`M${spot(52, a)}L${spot(55.5, a + 6)}L${spot(52.5, a + 13)}L${spot(55.5, a + 20)}L${spot(53, a + 27)}M${spot(55.5, a + 6)}L${spot(57.5, a + 3)}M${spot(55.5, a + 20)}L${spot(57.5, a + 23)}`}
                  />
                );
              })}
            </g>
          ))}
          {/* Embers floating up. */}
          {[
            [18, 72],
            [64, 73],
            [118, 70],
            [244, 71],
            [296, 73],
            [342, 72],
          ].map(([angle, r], i) => {
            const [x, y] = at(r, angle);
            return (
              <g key={angle} className="af-rise" style={wait(-i * 0.45)}>
                <circle cx={x} cy={y} r="3" fill="#ff6a1a" opacity="0.35" />
                <circle cx={x} cy={y} r={i % 2 ? 1.2 : 1.7} fill="#ffe066" />
              </g>
            );
          })}
        </>
      );
    }

    /* Level 14. A magic circle: turning runes and floating crystals. */
    case "frame-runes": {
      const glyphs = [
        "M-2.5 -4L-2.5 4M-2.5 -4L2.5 -1L-2.5 1",
        "M-2.5 4L0 -4L2.5 4M-1.5 1L1.5 1",
        "M0 -4L0 4M-3 -1.5L0 -4L3 -1.5",
        "M-2.5 -4L2.5 -4L-2.5 4L2.5 4",
        "M0 -4L3 0L0 4L-3 0Z",
        "M-2.5 -4L2.5 4M2.5 -4L-2.5 4",
        "M-2.5 4L-2.5 -4L2.5 0L2.5 4",
        "M0 4L0 -4M-3 -4L0 0L3 -4",
      ];
      return (
        <>
          <defs>
            <Blend
              id={id("stone")}
              colors={["#8a5cf0", "#4a2399", "#260c5c"]}
            />
          </defs>
          <Circle r={64} color="#a855f7" width={18} opacity={0.14} />
          {/* The turning wheel of runes. */}
          <Circle r={63} color={INK} width={13.5} />
          <Circle r={63} color="#2a0f5e" width={10.5} />
          <Circle r={68} color="#d8a8ff" width={1.3} />
          <g
            className="af-spin-slow"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {list(16).map((i) => (
              <On key={i} angle={i * 22.5} r={63} size={0.86}>
                <path
                  d={glyphs[i % 8]}
                  stroke="#b45cff"
                  strokeWidth="4"
                  opacity="0.5"
                />
                <path d={glyphs[i % 8]} stroke="#f3e2ff" strokeWidth="1.6" />
              </On>
            ))}
            {list(16).map((i) => {
              const [x, y] = at(63, i * 22.5 + 11.25);
              return (
                <circle
                  key={i}
                  cx={x}
                  cy={y}
                  r="0.9"
                  fill="#ffd86b"
                  stroke="none"
                />
              );
            })}
          </g>
          <Band color={url("stone")} light="#e2c2ff" dark="#14043a" width={7} />
          {/* A star pattern pressed into the stone. */}
          {list(24).map((i) => (
            <On key={i} angle={i * 15} r={53.5}>
              <path
                d="M-4 1.8L0 -1.8L4 1.8"
                fill="none"
                stroke="#d8a8ff"
                strokeWidth="1"
                opacity="0.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </On>
          ))}
          <Circle r={58.5} color="#f0d4ff" width={1.4} opacity={0.9} />
          {/* Floating crystals at the four corners. */}
          {[0, 90, 180, 270].map((angle, i) => (
            <On key={angle} angle={angle} r={62}>
              <g className="af-pulse" style={wait(i * 0.45)}>
                <path d="M0 -15L9 0L0 13L-9 0Z" fill="#c45cff" opacity="0.35" />
              </g>
              <path
                d="M0 -12L6 -1L0 10L-6 -1Z"
                fill="#a640f0"
                stroke={INK}
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              <path d="M0 -12L0 10L-6 -1Z" fill="#dc9aff" />
              <path d="M0 -12L2 -1L-6 -1Z" fill="#fbeaff" />
              <path d="M2 -1L6 -1L0 10Z" fill="#6a1bb5" />
            </On>
          ))}
          <Sparkle angle={45} r={73} size={4.5} color="#f0d4ff" />
          <Sparkle angle={135} r={73} size={3.6} delay={0.8} color="#ffd86b" />
          <Sparkle angle={225} r={73} size={4.5} delay={0.4} color="#f0d4ff" />
          <Sparkle angle={315} r={73} size={3.6} delay={1.2} color="#ffd86b" />
        </>
      );
    }

    /* Level 16. Real neon tubes: a hot core, a glow, and metal clips. */
    case "frame-neon": {
      const tube = (d: string, color: string, core: string, width = 3.4) => (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={d} stroke={color} strokeWidth={width * 3.6} opacity="0.13" />
          <path d={d} stroke={color} strokeWidth={width * 2.1} opacity="0.28" />
          <path d={d} stroke={color} strokeWidth={width} />
          <path d={d} stroke={core} strokeWidth={width * 0.4} />
        </g>
      );
      return (
        <>
          {/* The dark board the tubes sit on. */}
          <Circle r={58.5} color={INK} width={25} />
          <Circle r={58.5} color="#1d0a45" width={20.5} />
          <Circle r={68.5} color="#5a35b8" width={1.2} />
          <Circle r={58.5} color="#3a1c80" width={1} dash="1.5 4.5" />
          {/* The pink ring, in three tubes. */}
          <g className="af-pulse">
            {[6, 126, 246].map((from) => (
              <g key={from}>
                {tube(arc(53, from, from + 108), "#ff2fc8", "#ffe3f8", 3.8)}
              </g>
            ))}
          </g>
          {[0, 120, 240].map((angle) => (
            <On key={angle} angle={angle} r={53}>
              <rect
                x="-4.2"
                y="-3.6"
                width="8.4"
                height="7.2"
                rx="2"
                fill="#8a93c4"
                stroke={INK}
                strokeWidth="1.8"
              />
              <path
                d="M-2.4 -1.6L2.4 -1.6"
                stroke="#f0f3ff"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
            </On>
          ))}
          {/* The outside: blue tubes turning, with shapes between them. */}
          <g className="af-spin-slow">
            {list(4).map((i) => (
              <g key={i} transform={`rotate(${i * 90} 70 70)`}>
                {tube(arc(64, 17, 73), "#19dcf0", "#e4feff", 3)}
                <On angle={0} r={64}>
                  {i % 2
                    ? tube("M0 -6L5.5 3.5L-5.5 3.5Z", "#b6ff2e", "#faffe0", 2.2)
                    : tube(
                        "M1.5 -7L-4 1L3.5 -0.5L-1.5 6.5",
                        "#ffe22e",
                        "#fffde0",
                        2.2,
                      )}
                </On>
              </g>
            ))}
          </g>
          <Sparkle angle={52} r={72} size={4.5} color="#c8fbff" />
          <Sparkle angle={172} r={73} size={4} color="#ffc8f0" delay={0.7} />
          <Sparkle angle={292} r={72} size={4.5} color="#fdffc8" delay={1.2} />
        </>
      );
    }

    /* Level 18. A turning rainbow between gold rims, clouds, a wishing star. */
    case "frame-rainbow":
      return (
        <>
          <defs>
            <Blend id={id("gold")} colors={GOLD} />
          </defs>
          <Circle r={65} color="#fff" width={10} opacity={0.1} />
          <Circle r={56} color={INK} width={20} />
          <Circle r={56} color={url("gold")} width={15.5} />
          <Circle r={56} color="#6b3c00" width={11.6} />
          <g className="af-spin">
            {list(48).map((i) => (
              <path
                key={i}
                d={piece(50.9, 61.1, i * 7.5, i * 7.5 + 8.1, 9)}
                fill={`hsl(${i * 7.5} 96% 62%)`}
              />
            ))}
            {/* Little lights riding along. */}
            {list(8).map((i) => {
              const [x, y] = at(56, i * 45);
              return (
                <g key={i} fill="#fff">
                  <circle cx={x} cy={y} r="3" opacity="0.35" />
                  <circle cx={x} cy={y} r="1.5" />
                </g>
              );
            })}
          </g>
          <Circle r={59.2} color="#fff" width={2.2} opacity={0.38} />
          <Circle r={52} color="#3a0a5e" width={2.2} opacity={0.3} />
          <path
            d={arc(63, 294, 342)}
            fill="none"
            stroke="#fffbe0"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* The wishing star. */}
          <On angle={0} r={63}>
            <circle r="17" fill="#ffe66b" opacity="0.16" />
            <Star size={13} />
          </On>
          <g className="af-bob">
            <g transform="translate(29 117) scale(0.95)">
              <Cloud light="#ffffff" color="#e6ecff" dark="#a9b4ea" />
            </g>
          </g>
          <g className="af-bob" style={wait(-1.2)}>
            <g transform="translate(112 118) scale(0.85)">
              <Cloud light="#ffffff" color="#ffe6f6" dark="#dca6d8" />
            </g>
          </g>
          <Sparkle angle={296} r={72} size={6} />
          <Sparkle angle={262} r={71} size={4} delay={0.8} color="#ffe0f4" />
          <Sparkle angle={82} r={72} size={5} delay={0.4} color="#d8f5ff" />
          <Sparkle angle={178} r={72} size={4.5} delay={1.2} color="#fff3b0" />
        </>
      );

    /* Level 20. A nebula, a sun, planets on two orbits, and a comet. */
    case "frame-galaxy":
      return (
        <>
          <defs>
            <Blend
              id={id("space")}
              colors={["#8b3ff0", "#2a1b9a", "#0c1150", "#c02f9a"]}
            />
            <radialGradient id={id("sun")} cx="0.35" cy="0.35">
              <stop offset="0" stopColor="#fffbd0" />
              <stop offset="0.5" stopColor="#ffc928" />
              <stop offset="1" stopColor="#f2660c" />
            </radialGradient>
            <radialGradient id={id("blue")} cx="0.3" cy="0.3">
              <stop offset="0" stopColor="#b8f4ff" />
              <stop offset="0.5" stopColor="#2f9bf0" />
              <stop offset="1" stopColor="#123a94" />
            </radialGradient>
            <radialGradient id={id("rose")} cx="0.3" cy="0.3">
              <stop offset="0" stopColor="#ffe0f2" />
              <stop offset="0.5" stopColor="#f25fae" />
              <stop offset="1" stopColor="#7d1a70" />
            </radialGradient>
          </defs>
          <Circle r={64} color="#7b5cff" width={18} opacity={0.14} />
          <Circle r={55} color={INK} width={17.5} />
          <Circle r={55} color={url("space")} width={12.5} />
          {/* Clouds of gas and stars inside the ring. */}
          <g className="af-spin-slow" fill="none" strokeLinecap="round">
            {list(3).map((i) => (
              <g key={i} transform={`rotate(${i * 120} 70 70)`}>
                <path
                  d={arc(56.5, 0, 70)}
                  stroke="#ff7ad9"
                  strokeWidth="5"
                  opacity="0.35"
                />
                <path
                  d={arc(55, 14, 58)}
                  stroke="#ffc4f0"
                  strokeWidth="2.4"
                  opacity="0.6"
                />
                <path
                  d={arc(53.5, 66, 112)}
                  stroke="#4fd8ff"
                  strokeWidth="4"
                  opacity="0.35"
                />
                <path
                  d={arc(54.5, 76, 102)}
                  stroke="#d2f6ff"
                  strokeWidth="1.5"
                  opacity="0.6"
                />
              </g>
            ))}
            {list(30).map((i) => {
              const [x, y] = at(50.5 + ((i * 7) % 10), i * 12 + ((i * 5) % 7));
              return (
                <circle
                  key={i}
                  cx={x}
                  cy={y}
                  r={i % 4 ? 0.6 : 1.1}
                  fill="#fff"
                />
              );
            })}
          </g>
          <Circle r={60.8} color="#c9b6ff" width={1.2} />
          <Circle r={49.5} color="#6d4fe0" width={1.2} />
          {/* The two orbits. */}
          <Circle r={65} color="#b9a8ff" width={0.9} opacity={0.75} />
          <Circle
            r={72}
            color="#b9a8ff"
            width={0.9}
            opacity={0.55}
            dash="1.5 3.5"
          />
          <g className="af-spin-slow af-back">
            {/* The comet. */}
            <path
              d={`M${spot(69, 200)}A69 69 0 0 1 ${spot(72, 250)}L${spot(72, 250)}A75 75 0 0 0 ${spot(75, 200)}Z`}
              fill="#8fe9ff"
              opacity="0.35"
            />
            <path
              d={`M${spot(70.5, 200)}A70 70 0 0 1 ${spot(72, 228)}A73 73 0 0 0 ${spot(73.5, 200)}Z`}
              fill="#e4fbff"
              opacity="0.85"
            />
            <On angle={200} r={72}>
              <circle r="4.2" fill="#8fe9ff" stroke={INK} strokeWidth="1.6" />
              <circle cx="-0.8" cy="-0.8" r="2" fill="#fff" />
            </On>
            {/* A small moon with craters. */}
            <On angle={50} r={72}>
              <circle r="4" fill="#cdd3ea" stroke={INK} strokeWidth="1.8" />
              <circle cx="1.3" cy="1" r="1.2" fill="#8a92b8" />
              <circle cx="-1.5" cy="-0.8" r="0.8" fill="#8a92b8" />
            </On>
          </g>
          <g className="af-spin">
            {/* The blue world. */}
            <On angle={80} r={65}>
              <circle
                r="6.5"
                fill={url("blue")}
                stroke={INK}
                strokeWidth="2.2"
              />
              <path
                d="M-4 -2Q-1 -5 1 -2Q0 1 -3 1ZM1 2Q4 0 4.5 2Q3 5 1 4Z"
                fill="#6be08a"
              />
              <circle cx="-2.5" cy="-3" r="1.1" fill="#fff" />
            </On>
            {/* The world with a ring. */}
            <On angle={215} r={65}>
              <g transform="rotate(-24)">
                <path
                  d="M-12.5 0A12.5 4 0 0 1 12.5 0"
                  fill="none"
                  stroke={INK}
                  strokeWidth="5"
                />
                <path
                  d="M-12.5 0A12.5 4 0 0 1 12.5 0"
                  fill="none"
                  stroke="#ffdc8a"
                  strokeWidth="2.4"
                />
                <circle
                  r="7.5"
                  fill={url("rose")}
                  stroke={INK}
                  strokeWidth="2.2"
                />
                <path
                  d="M-6 -2.5Q0 -0.5 6 -2.5M-5.5 3.5Q0 5.5 5.5 3.5"
                  fill="none"
                  stroke="#ffd0ea"
                  strokeWidth="1.2"
                  opacity="0.8"
                />
                <path
                  d="M-12.5 0A12.5 4 0 0 0 12.5 0"
                  fill="none"
                  stroke={INK}
                  strokeWidth="5"
                />
                <path
                  d="M-12.5 0A12.5 4 0 0 0 12.5 0"
                  fill="none"
                  stroke="#ffdc8a"
                  strokeWidth="2.4"
                />
              </g>
            </On>
          </g>
          {/* The sun at the top. */}
          <g transform="translate(70 11)">
            <g className="af-pulse">
              <circle r="19" fill="#ffb628" opacity="0.2" />
              <circle r="15" fill="#ffd84a" opacity="0.3" />
            </g>
            {list(12).map((i) => (
              <path
                key={i}
                transform={`rotate(${i * 30})`}
                d={i % 2 ? "M-2.4 -9L0 -14L2.4 -9Z" : "M-2.8 -9L0 -17L2.8 -9Z"}
                fill="#ffb01f"
                stroke={INK}
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            ))}
            <circle r="10" fill={url("sun")} stroke={INK} strokeWidth="2.2" />
            <path
              d="M-6 -3Q-4 -6.5 -0.5 -7"
              fill="none"
              stroke="#fff"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </g>
          <Sparkle angle={36} r={76} size={5} />
          <Sparkle angle={128} r={77} size={4.5} delay={1} color="#ffc4f0" />
          <Sparkle angle={236} r={77} size={5} delay={0.5} color="#c8f4ff" />
          <Sparkle angle={322} r={76} size={4} delay={1.4} />
        </>
      );

    /* Level 22. Riveted steel inside a thunderstorm. */
    case "frame-storm": {
      // Lightning that jumps along the ring.
      const bolt = (from: number, to: number, r = 64) => {
        const steps = 9;
        const jump = [0, 5, -3, 4, -5, 3, -2, 5, -4, 0];
        return `M${list(steps + 1)
          .map((i) => spot(r + jump[i], from + ((to - from) * i) / steps))
          .join("L")}`;
      };
      return (
        <>
          <defs>
            <Blend
              id={id("steel")}
              colors={["#c3cdf5", "#68749f", "#2c3560", "#8592c9"]}
            />
            <Blend id={id("bolt")} colors={["#fffde0", "#ffe22e", "#ffa51f"]} />
          </defs>
          <Circle r={63} color="#5f8bff" width={16} opacity={0.1} />
          <Band
            color={url("steel")}
            light="#f0f3ff"
            dark="#141a3a"
            width={11}
          />
          <Circle r={54} color="#141a3a" width={4.6} />
          {/* Power running through the groove. */}
          <Circle r={54} color="#3f7dff" width={2.6} opacity={0.8} />
          <RunningLight r={54} width={2.8} color="#c8f2ff" />
          {list(12).map((i) => (
            <On key={i} angle={i * 30 + 15} r={54}>
              <rect
                x="-3.2"
                y="-5"
                width="6.4"
                height="10"
                rx="1.8"
                fill="#7d89b8"
                stroke={INK}
                strokeWidth="1.6"
              />
              <circle r="1.5" fill="#e4e9ff" />
            </On>
          ))}
          {/* Electricity around the outside. */}
          {[
            [28, 88],
            [98, 150],
            [210, 262],
            [272, 332],
          ].map(([from, to], i) => (
            <g
              key={from}
              className="af-flash"
              style={wait(i * -0.37)}
              fill="none"
              strokeLinejoin="round"
              strokeLinecap="round"
            >
              <path
                d={bolt(from, to)}
                stroke="#4f9bff"
                strokeWidth="7"
                opacity="0.3"
              />
              <path
                d={bolt(from, to)}
                stroke="#7fd0ff"
                strokeWidth="3.4"
                opacity="0.75"
              />
              <path d={bolt(from, to)} stroke="#fff" strokeWidth="1.5" />
            </g>
          ))}
          {/* Rain under the top clouds. */}
          <BothSides>
            <g
              className="af-rain"
              stroke="#9fd4ff"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <path d="M12 34L9 42M20 31L17 39M5 30L2 38" />
            </g>
          </BothSides>
          {/* Bolts from the clouds. */}
          <BothSides>
            <g className="af-flash">
              <g transform="translate(13 50) rotate(14)">
                <path
                  d="M3 -17L-8 2L-1.5 2L-5 18L9 -4L2 -4L8 -17Z"
                  fill="#ffe22e"
                  opacity="0.3"
                  stroke="#ffe22e"
                  strokeWidth="7"
                  strokeLinejoin="round"
                />
                <path
                  d="M3 -17L-8 2L-1.5 2L-5 18L9 -4L2 -4L8 -17Z"
                  fill={url("bolt")}
                  stroke={INK}
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
              </g>
            </g>
          </BothSides>
          <g transform="translate(70 128)">
            <path
              d="M2 -14L-9 2L-2 2L-5 15L10 -3L2.5 -3L8 -14Z"
              fill={url("bolt")}
              stroke={INK}
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            <path
              d="M3 -11L-4 0"
              stroke="#fff"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </g>
          <g transform="translate(24 25) scale(0.9)">
            <Cloud light="#8d9acb" color="#5e6a9c" dark="#333c69" />
          </g>
          <g transform="translate(116 25) scale(-0.9 0.9)">
            <Cloud light="#8d9acb" color="#5e6a9c" dark="#333c69" />
          </g>
          <g transform="translate(70 12) scale(1.15)">
            <Cloud light="#c9d3f7" color="#8e9bcd" dark="#4b5688" />
          </g>
          <Sparkle angle={120} r={74} size={4.5} color="#c8f2ff" delay={0.4} />
          <Sparkle angle={240} r={74} size={4.5} color="#c8f2ff" delay={1.1} />
        </>
      );
    }

    /* Level 25. The finest of all: golden wings, royal enamel, a great jewel,
       rays of light and a jewelled crown. */
    case "frame-grand":
      return (
        <>
          <defs>
            <Blend id={id("gold")} colors={GOLD} />
            <Blend
              id={id("royal")}
              colors={["#c266ff", "#6a1fc2", "#33087a", "#8f35e6"]}
            />
            <radialGradient id={id("halo")}>
              {/* Clear over the picture, glowing just outside it. */}
              <stop offset="0.6" stopColor="#ffe14d" stopOpacity="0" />
              <stop offset="0.72" stopColor="#ffe14d" stopOpacity="0.5" />
              <stop offset="1" stopColor="#ffb31f" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* Rays of light turning behind everything. */}
          <g className="af-spin-slow">
            {list(20).map((i) => (
              <path
                key={i}
                d={`M${spot(54, i * 18 - 4)}L${spot(i % 2 ? 78 : 86, i * 18)}L${spot(54, i * 18 + 4)}Z`}
                fill="#ffe14d"
                opacity={i % 2 ? 0.22 : 0.34}
              />
            ))}
          </g>
          <circle
            cx={C}
            cy={C}
            r="82"
            fill={url("halo")}
            className="af-pulse"
          />
          {/* Golden wings: long feathers, then short ones over them. */}
          <BothSides>
            {list(6).map((i) => (
              <On
                key={i}
                angle={236 + i * 12}
                r={56}
                turn={52 - i * 5}
                size={0.82 + i * 0.07}
              >
                <path
                  d="M-4.5 3C-9 -9 -5 -20 3 -27C8 -18 8 -7 4.5 3Z"
                  fill={url("gold")}
                  stroke={INK}
                  strokeWidth="2.6"
                  strokeLinejoin="round"
                />
                <path
                  d="M2.5 -22C5.5 -15 5 -6 2.5 1L0 1C1 -8 2 -14 2.5 -22Z"
                  fill="#c67a00"
                  opacity="0.6"
                />
                <path
                  d="M0 0C-1 -9 0 -16 2.5 -22"
                  fill="none"
                  stroke="#fffbe0"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </On>
            ))}
            {list(6).map((i) => (
              <On
                key={i}
                angle={231 + i * 12}
                r={57}
                turn={46 - i * 5}
                size={0.62}
              >
                <path
                  d="M-5 3C-8 -6 -4 -14 2 -18C7 -12 8 -4 5 3Z"
                  fill="#fff0a8"
                  stroke={INK}
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <path d="M2 -14C5 -9 5 -3 3 2L0 2Z" fill="#f2b41c" />
              </On>
            ))}
          </BothSides>
          {/* Two gold rims with purple enamel between them. */}
          <Circle r={55} color={INK} width={19} />
          <Circle r={55} color={url("gold")} width={14} />
          <Circle r={55} color="#6b3c00" width={9.6} />
          <Circle r={55} color={url("royal")} width={8.2} />
          {list(44).map((i) => {
            const [x, y] = at(61, (i * 360) / 44);
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="1.5"
                fill={i % 2 ? "#fffbe0" : "#f2b41c"}
                stroke="#7a4600"
                strokeWidth="0.6"
              />
            );
          })}
          {/* Jewels around the ring. */}
          {(
            [
              [52, SAPPHIRE],
              [90, RUBY],
              [128, EMERALD],
              [232, EMERALD],
              [270, RUBY],
              [308, SAPPHIRE],
            ] as const
          ).map(([angle, tones]) => (
            <On
              key={angle}
              angle={angle}
              r={55}
              turn={-angle}
              size={angle % 90 ? 0.8 : 1}
            >
              <Gem size={4.8} tones={tones} setting={url("gold")} />
            </On>
          ))}
          {/* The great jewel, held by golden scrolls. */}
          <g transform="translate(70 127)">
            <g transform="translate(-70 0)">
              <BothSides>
                <g fill="none" strokeLinecap="round">
                  {[INK, "#ffcf3a", "#fff6c4"].map((color, i) => (
                    <path
                      key={color}
                      d="M60 2C50 8 40 4 41 -3C42 -8 49 -7 48 -2"
                      stroke={color}
                      strokeWidth={[7.5, 4, 1.1][i]}
                    />
                  ))}
                </g>
              </BothSides>
            </g>
            <Gem size={9.5} tones={AMETHYST} setting={url("gold")} />
          </g>
          <g transform="translate(70 15) scale(1.08)">
            <Crown gold={url("gold")} />
          </g>
          <Sparkle angle={28} r={78} size={7} color="#fffbe0" />
          <Sparkle angle={332} r={78} size={6} delay={0.6} />
          <Sparkle angle={112} r={77} size={5} delay={1.2} color="#fff6b0" />
          <Sparkle angle={248} r={77} size={5.5} delay={0.3} color="#fff6b0" />
          <Sparkle angle={154} r={76} size={4.5} delay={0.9} color="#f0c8ff" />
          <Sparkle angle={206} r={76} size={4.5} delay={1.5} color="#f0c8ff" />
        </>
      );

    /* Level 1. The plain, polished ring everyone starts with. */
    default:
      return (
        <>
          <defs>
            <Blend id={id("ring")} colors={["#c084fc", "#8b3fd9", "#5f1fb0"]} />
          </defs>
          <Band color={url("ring")} light="#e6c8ff" dark="#3b0f78" />
          <Shine />
        </>
      );
  }
}
