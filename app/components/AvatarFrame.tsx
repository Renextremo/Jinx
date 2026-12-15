"use client";

import { useId } from "react";
import type { CSSProperties, ReactNode } from "react";

/*
 * AvatarFrame
 * -----------
 * The decorated ring around a profile picture. Frames are unlocked by
 * reaching a level (see FRAMES in app/lib/catalog.ts).
 *
 * The frame is drawn in a 140 x 140 box. The round picture sits in the
 * middle with a radius of 50, so everything past that is decoration that
 * sticks out around the picture: leaves, stars, flames, a crown...
 *
 * Moving parts use the classes af-spin, af-spin-back, af-flicker, af-pulse,
 * af-twinkle and af-bob (see app/extras.css). Low power mode stops them.
 */

const INK = "#12051f";
const C = 70; // the middle of the box

/* A point at distance r from the middle, at an angle in degrees
   (0 = right, 90 = bottom, 180 = left, 270 = top). */
function at(r: number, degrees: number): [number, number] {
  const t = (degrees * Math.PI) / 180;
  return [
    Math.round((C + r * Math.cos(t)) * 10) / 10,
    Math.round((C + r * Math.sin(t)) * 10) / 10,
  ];
}

/* A five-point star centred on (x, y). */
function starPath(x: number, y: number, outer: number, inner = outer * 0.45) {
  const points = Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 ? inner : outer;
    const t = ((i * 36 - 90) * Math.PI) / 180;
    return `${(x + r * Math.cos(t)).toFixed(1)} ${(y + r * Math.sin(t)).toFixed(1)}`;
  });
  return `M${points.join("L")}Z`;
}

/* A thick ring right around the picture, with an ink outline. */
function Ring({
  color,
  width = 8,
  inner,
}: {
  color: string;
  width?: number;
  inner?: string;
}) {
  return (
    <>
      <circle
        cx={C}
        cy={C}
        r={53}
        fill="none"
        stroke={INK}
        strokeWidth={width + 5}
      />
      <circle
        cx={C}
        cy={C}
        r={53}
        fill="none"
        stroke={color}
        strokeWidth={width}
      />
      {inner && (
        <circle
          cx={C}
          cy={C}
          r={50.5}
          fill="none"
          stroke={inner}
          strokeWidth="1.6"
        />
      )}
    </>
  );
}

function Sparkle({
  x,
  y,
  size,
  color = "#fff",
  delay = 0,
}: {
  x: number;
  y: number;
  size: number;
  color?: string;
  delay?: number;
}) {
  const s = size;
  return (
    <path
      className="af-twinkle"
      style={{ animationDelay: `${delay}s` } as CSSProperties}
      d={`M${x} ${y - s}Q${x} ${y} ${x + s} ${y}Q${x} ${y} ${x} ${y + s}Q${x} ${y} ${x - s} ${y}Q${x} ${y} ${x} ${y - s}Z`}
      fill={color}
    />
  );
}

/* A little crown, centred on x, sitting with its base at y. */
function Crown({
  x,
  y,
  w,
  gold,
}: {
  x: number;
  y: number;
  w: number;
  gold: string;
}) {
  const h = w * 0.62;
  const l = x - w / 2;
  return (
    <g stroke={INK} strokeWidth="2.6" strokeLinejoin="round">
      <path
        d={`M${l} ${y}L${l - w * 0.04} ${y - h}L${l + w * 0.25} ${y - h * 0.55}L${x} ${y - h * 1.12}L${l + w * 0.75} ${y - h * 0.55}L${l + w * 1.04} ${y - h}L${l + w} ${y}Z`}
        fill={gold}
      />
      <circle cx={x} cy={y - h * 1.12} r={w * 0.07} fill="#ff4d6d" />
      <circle cx={l - w * 0.04} cy={y - h} r={w * 0.055} fill="#5ad1ff" />
      <circle cx={l + w * 1.04} cy={y - h} r={w * 0.055} fill="#5ad1ff" />
      <rect x={l} y={y - h * 0.22} width={w} height={h * 0.22} fill="#e0a800" />
      <circle
        cx={x}
        cy={y - h * 0.4}
        r={w * 0.085}
        fill="#7cf08a"
        strokeWidth="2"
      />
    </g>
  );
}

function design(frameId: string, uid: string): ReactNode {
  const g = (name: string) => `${uid}-${name}`;
  const url = (name: string) => `url(#${g(name)})`;

  switch (frameId) {
    /* Green leaves all the way round, and a lotus at the bottom. */
    case "frame-lily":
      return (
        <>
          <Ring color="#3f9a4a" inner="#a8e66a" />
          {Array.from({ length: 12 }, (_, i) => {
            const angle = i * 30 + 15;
            const [x, y] = at(59, angle);
            return (
              <g
                key={i}
                transform={`translate(${x} ${y}) rotate(${angle + 90})`}
              >
                <ellipse
                  rx="10"
                  ry="6"
                  fill={i % 2 ? "#4caf50" : "#7ccf4f"}
                  stroke={INK}
                  strokeWidth="2.4"
                />
                <path d="M-8 0L8 0" stroke="#2f7a32" strokeWidth="1.4" />
              </g>
            );
          })}
          <g transform="translate(70 126)">
            {[-60, -30, 0, 30, 60].map((angle) => (
              <ellipse
                key={angle}
                cx="0"
                cy="-8"
                rx="4.5"
                ry="9"
                transform={`rotate(${angle})`}
                fill="#ff9fd0"
                stroke={INK}
                strokeWidth="2"
              />
            ))}
            <circle r="3.5" fill="#ffd43e" stroke={INK} strokeWidth="1.8" />
          </g>
        </>
      );

    /* A golden ring wearing yellow stars. */
    case "frame-stars":
      return (
        <>
          <Ring color="#ffd43e" inner="#fff3a8" />
          {Array.from({ length: 8 }, (_, i) => {
            const [x, y] = at(58, i * 45 - 90);
            const big = i % 2 === 0;
            return (
              <path
                key={i}
                className={big ? undefined : "af-twinkle"}
                style={{ animationDelay: `${i * 0.25}s` } as CSSProperties}
                d={starPath(x, y, big ? 10 : 6.5)}
                fill={big ? "#ffe14d" : "#fff7c2"}
                stroke={INK}
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
            );
          })}
        </>
      );

    /* Soap bubbles drifting around. */
    case "frame-bubbles":
      return (
        <>
          <Ring color="#58c3ee" inner="#d9f4ff" />
          {[
            [20, 9, 0],
            [70, 6, 0.4],
            [115, 11, 0.8],
            [160, 7, 1.2],
            [205, 10, 0.2],
            [250, 6, 0.6],
            [295, 9, 1],
            [335, 7, 1.4],
          ].map(([angle, r, delay]) => {
            const [x, y] = at(57 + r / 2, angle);
            return (
              <g
                key={angle}
                className="af-bob"
                style={{ animationDelay: `${delay}s` } as CSSProperties}
              >
                <circle
                  cx={x}
                  cy={y}
                  r={r}
                  fill="#bfeaff55"
                  stroke="#ffffff"
                  strokeWidth="2"
                />
                <circle
                  cx={x}
                  cy={y}
                  r={r}
                  fill="none"
                  stroke={INK}
                  strokeWidth="1"
                  opacity="0.5"
                />
                <circle
                  cx={x - r * 0.35}
                  cy={y - r * 0.35}
                  r={r * 0.25}
                  fill="#fff"
                />
              </g>
            );
          })}
        </>
      );

    /* A bright ring in four candy colors, with a shine on top. */
    case "frame-candy": {
      const colors = ["#ff6fb5", "#ffd43e", "#5ad1ff", "#7cf08a"];
      const length = 2 * Math.PI * 53;
      return (
        <>
          <circle
            cx={C}
            cy={C}
            r={53}
            fill="none"
            stroke={INK}
            strokeWidth="14"
          />
          {colors.map((color, i) => (
            <circle
              key={color}
              cx={C}
              cy={C}
              r="53"
              fill="none"
              stroke={color}
              strokeWidth="9"
              strokeDasharray={`${length / 4 - 3} ${length}`}
              strokeDashoffset={-(length / 4) * i - 1.5}
              transform={`rotate(-45 ${C} ${C})`}
            />
          ))}
          {/* Little ink notches between the colors, like candy pieces. */}
          {[0, 90, 180, 270].map((angle) => {
            const [x1, y1] = at(48, angle - 45);
            const [x2, y2] = at(58, angle - 45);
            return (
              <path
                key={angle}
                d={`M${x1} ${y1}L${x2} ${y2}`}
                stroke={INK}
                strokeWidth="3"
                strokeLinecap="round"
              />
            );
          })}
          <path
            d="M40 27A40 40 0 0 1 62 18.5"
            fill="none"
            stroke="#fff"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.8"
          />
        </>
      );
    }

    /* Little toadstools growing around the edge. */
    case "frame-mushroom":
      return (
        <>
          <Ring color="#7a5a3a" inner="#b98b5e" />
          {[0, 50, 100, 140, 180, 230, 290].map((angle, i) => {
            const [x, y] = at(58, angle);
            const size = i % 2 ? 0.8 : 1.05;
            return (
              <g
                key={angle}
                transform={`translate(${x} ${y}) rotate(${angle + 90}) scale(${size})`}
              >
                <rect
                  x="-2.6"
                  y="-1"
                  width="5.2"
                  height="8"
                  rx="2"
                  fill="#fff4dc"
                  stroke={INK}
                  strokeWidth="1.8"
                />
                <path
                  d="M-9 0A9 8 0 0 1 9 0Z"
                  fill="#e53935"
                  stroke={INK}
                  strokeWidth="2"
                />
                <circle cx="-3.5" cy="-3.5" r="1.4" fill="#fff" />
                <circle cx="3" cy="-4.5" r="1.1" fill="#fff" />
              </g>
            );
          })}
        </>
      );

    /* A crescent moon and twinkling stars. */
    case "frame-moon":
      return (
        <>
          <Ring color="#27307d" inner="#c9d2ff" />
          <g stroke={INK} strokeWidth="2.6">
            <path
              d="M104 4A22 22 0 1 0 132 36A17 17 0 1 1 104 4Z"
              fill="#fff3b0"
            />
          </g>
          <Sparkle x={18} y={22} size={6} color="#fff3b0" />
          <Sparkle x={14} y={100} size={4.5} delay={0.7} />
          <Sparkle x={120} y={118} size={5} delay={1.3} color="#fff3b0" />
          <Sparkle x={66} y={8} size={3.5} delay={0.4} />
        </>
      );

    /* Flames licking all around. */
    case "frame-flames":
      return (
        <>
          <g className="af-flicker">
            {Array.from({ length: 16 }, (_, i) => {
              const angle = i * 22.5;
              const long = i % 2 ? 13 : 18;
              const [x1, y1] = at(54, angle - 9);
              const [x2, y2] = at(54, angle + 9);
              const [tx, ty] = at(54 + long, angle + 5);
              return (
                <path
                  key={i}
                  d={`M${x1} ${y1}Q${tx} ${ty} ${tx} ${ty}Q${tx} ${ty} ${x2} ${y2}Z`}
                  fill="#ff6f00"
                  stroke={INK}
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
              );
            })}
            {Array.from({ length: 16 }, (_, i) => {
              const angle = i * 22.5;
              const [x1, y1] = at(55, angle - 5);
              const [x2, y2] = at(55, angle + 5);
              const [tx, ty] = at(55 + (i % 2 ? 7 : 10), angle + 3);
              return (
                <path
                  key={`in${i}`}
                  d={`M${x1} ${y1}L${tx} ${ty}L${x2} ${y2}Z`}
                  fill="#ffd43e"
                />
              );
            })}
          </g>
          <Ring color="#c62828" inner="#ff8a65" />
        </>
      );

    /* Ice shards and a frosty shine. */
    case "frame-ice":
      return (
        <>
          <defs>
            <linearGradient id={g("ice")} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="1" stopColor="#7cc8f0" />
            </linearGradient>
          </defs>
          {Array.from({ length: 12 }, (_, i) => {
            const angle = i * 30 + 10;
            const long = [16, 10, 13][i % 3];
            const [x1, y1] = at(53, angle - 6);
            const [x2, y2] = at(53, angle + 6);
            const [tx, ty] = at(53 + long, angle);
            return (
              <path
                key={i}
                d={`M${x1} ${y1}L${tx} ${ty}L${x2} ${y2}Z`}
                fill={url("ice")}
                stroke={INK}
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
            );
          })}
          <Ring color={url("ice")} inner="#ffffff" />
          <Sparkle x={30} y={22} size={5} />
          <Sparkle x={118} y={104} size={4} delay={0.9} />
        </>
      );

    /* A royal gold ring with jewels, and a crown on top. */
    case "frame-crown":
      return (
        <>
          <defs>
            <linearGradient id={g("gold")} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#fff3a0" />
              <stop offset="0.5" stopColor="#ffd54f" />
              <stop offset="1" stopColor="#c99a06" />
            </linearGradient>
          </defs>
          <Ring color={url("gold")} width={9} inner="#fff6c9" />
          {[45, 135, 225, 315].map((angle, i) => {
            const [x, y] = at(53, angle);
            return (
              <circle
                key={angle}
                cx={x}
                cy={y}
                r="4.5"
                fill={["#e53935", "#1e88e5", "#43a047", "#ab47bc"][i]}
                stroke={INK}
                strokeWidth="2"
              />
            );
          })}
          <Crown x={70} y={20} w={34} gold={url("gold")} />
        </>
      );

    /* Glowing runes circling slowly. */
    case "frame-runes":
      return (
        <>
          <Ring color="#3b1a78" inner="#c084fc" />
          <circle
            cx={C}
            cy={C}
            r="62"
            fill="none"
            stroke="#c084fc"
            strokeWidth="1.2"
            opacity="0.6"
          />
          <g
            className="af-spin-slow"
            stroke="#e9d5ff"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          >
            {Array.from({ length: 10 }, (_, i) => {
              const angle = i * 36;
              const [x, y] = at(62, angle);
              const glyphs = [
                "M-3 -4L-3 4M-3 0L3 -4M-3 0L3 4",
                "M-3 4L0 -4L3 4M-2 1L2 1",
                "M0 -4L0 4M-3 -2L3 2",
                "M-3 -4L3 -4L-3 4L3 4",
                "M-3 4L-3 -4L3 0L-3 0",
              ];
              return (
                <path
                  key={i}
                  d={glyphs[i % glyphs.length]}
                  transform={`translate(${x} ${y}) rotate(${angle + 90})`}
                />
              );
            })}
          </g>
          <circle
            cx={C}
            cy={C}
            r="62"
            fill="none"
            stroke="#c084fc"
            strokeWidth="5"
            opacity="0.18"
            className="af-pulse"
          />
        </>
      );

    /* Two glowing neon rings. */
    case "frame-neon":
      return (
        <>
          <defs>
            <filter id={g("glow")} x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="2.4" result="soft" />
              <feMerge>
                <feMergeNode in="soft" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <circle
            cx={C}
            cy={C}
            r="53"
            fill="none"
            stroke={INK}
            strokeWidth="11"
          />
          <g filter={url("glow")} fill="none" className="af-pulse">
            <circle cx={C} cy={C} r="53" stroke="#ff2fd6" strokeWidth="4" />
            <circle cx={C} cy={C} r="62" stroke="#2de2e6" strokeWidth="3" />
          </g>
          {[30, 150, 270].map((angle) => {
            const [x, y] = at(62, angle);
            return (
              <circle
                key={angle}
                cx={x}
                cy={y}
                r="3"
                fill="#fff"
                filter={url("glow")}
              />
            );
          })}
        </>
      );

    /* A spinning rainbow. */
    case "frame-rainbow": {
      const colors = [
        "#ff4d4d",
        "#ff9f1c",
        "#ffe14d",
        "#5ee06a",
        "#4fb5ff",
        "#9b6bff",
      ];
      const length = 2 * Math.PI * 56;
      return (
        <>
          <circle
            cx={C}
            cy={C}
            r="56"
            fill="none"
            stroke={INK}
            strokeWidth="16"
          />
          <g className="af-spin">
            {colors.map((color, i) => (
              <circle
                key={color}
                cx={C}
                cy={C}
                r="56"
                fill="none"
                stroke={color}
                strokeWidth="11"
                strokeDasharray={`${length / colors.length + 0.5} ${length}`}
                strokeDashoffset={-(length / colors.length) * i}
              />
            ))}
          </g>
          <Sparkle x={124} y={22} size={6} />
          <Sparkle x={16} y={118} size={5} delay={0.8} />
        </>
      );
    }

    /* Planets in orbit. */
    case "frame-galaxy":
      return (
        <>
          <Ring color="#1a0f45" inner="#7b5cff" />
          <circle
            cx={C}
            cy={C}
            r="63"
            fill="none"
            stroke="#7b5cff"
            strokeWidth="1"
            strokeDasharray="2 4"
          />
          <g className="af-spin">
            {[
              [0, 6, "#ff9f1c"],
              [130, 4.5, "#5ad1ff"],
              [235, 5, "#f573b8"],
            ].map(([angle, r, color]) => {
              const [x, y] = at(63, angle as number);
              return (
                <circle
                  key={angle}
                  cx={x}
                  cy={y}
                  r={r}
                  fill={color as string}
                  stroke={INK}
                  strokeWidth="1.8"
                />
              );
            })}
          </g>
          {/* A ringed planet sitting at the top left. */}
          <g transform="translate(20 20)">
            <circle r="9" fill="#ffd43e" stroke={INK} strokeWidth="2.2" />
            <ellipse
              rx="15"
              ry="4"
              fill="none"
              stroke={INK}
              strokeWidth="4"
              transform="rotate(-20)"
            />
            <ellipse
              rx="15"
              ry="4"
              fill="none"
              stroke="#ffb3dc"
              strokeWidth="2"
              transform="rotate(-20)"
            />
          </g>
          <Sparkle x={124} y={30} size={4} />
          <Sparkle x={112} y={124} size={3.5} delay={1} />
          <Sparkle x={10} y={86} size={3} delay={0.5} />
        </>
      );

    /* Storm clouds and crackling lightning. */
    case "frame-storm":
      return (
        <>
          <Ring color="#3d4670" inner="#9aa8ff" />
          {[
            [24, 40, -20],
            [116, 40, 20],
            [96, 120, 160],
            [40, 118, 200],
          ].map(([x, y, rot], i) => (
            <path
              key={i}
              className="af-flash"
              style={{ animationDelay: `${i * 0.35}s` } as CSSProperties}
              d="M2 -16L-6 1L0 1L-4 16L8 -3L1 -3L6 -16Z"
              transform={`translate(${x} ${y}) rotate(${rot})`}
              fill="#ffe14d"
              stroke={INK}
              strokeWidth="2"
              strokeLinejoin="round"
            />
          ))}
          <g fill="#b9c2d4" stroke={INK} strokeWidth="2.4">
            <path d="M42 22a9 9 0 0 1 16-6a11 11 0 0 1 21 2a8 8 0 0 1 4 14H46a8 8 0 0 1-4-10Z" />
          </g>
        </>
      );

    /* The finest frame of all: gold, laurels, a crown and sparkles. */
    case "frame-grand":
      return (
        <>
          <defs>
            <linearGradient id={g("gold")} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#fff6b0" />
              <stop offset="0.45" stopColor="#ffd54f" />
              <stop offset="1" stopColor="#b8860b" />
            </linearGradient>
            <radialGradient id={g("halo")}>
              {/* Clear over the picture, glowing just outside it. */}
              <stop offset="0.7" stopColor="#ffe14d" stopOpacity="0" />
              <stop offset="0.8" stopColor="#ffe14d" stopOpacity="0.6" />
              <stop offset="1" stopColor="#ffe14d" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle
            cx={C}
            cy={C}
            r="70"
            fill={url("halo")}
            className="af-pulse"
          />
          {/* Laurel leaves climbing both sides. */}
          {[-1, 1].map((side) =>
            Array.from({ length: 7 }, (_, i) => {
              const angle = 90 + side * (25 + i * 17);
              const [x, y] = at(60, angle);
              return (
                <ellipse
                  key={`${side}${i}`}
                  cx={x}
                  cy={y}
                  rx="8"
                  ry="4"
                  transform={`rotate(${angle + 90 + side * 35} ${x} ${y})`}
                  fill={i % 2 ? "#ffe14d" : "#f5b700"}
                  stroke={INK}
                  strokeWidth="2"
                />
              );
            }),
          )}
          <Ring color={url("gold")} width={9} inner="#fff6c9" />
          {[200, 340, 90].map((angle, i) => {
            const [x, y] = at(53, angle);
            return (
              <circle
                key={angle}
                cx={x}
                cy={y}
                r="4"
                fill={["#e53935", "#1e88e5", "#ab47bc"][i]}
                stroke={INK}
                strokeWidth="1.8"
              />
            );
          })}
          <Crown x={70} y={19} w={38} gold={url("gold")} />
          <Sparkle x={18} y={30} size={6} color="#fff6b0" />
          <Sparkle x={124} y={34} size={5} delay={0.6} />
          <Sparkle x={128} y={104} size={4} delay={1.2} color="#fff6b0" />
          <Sparkle x={12} y={100} size={4} delay={0.3} />
        </>
      );

    /* The plain ring everyone starts with. */
    default:
      return <Ring color="#8b3fd9" inner="#d9b8ff" />;
  }
}

export default function AvatarFrame({ frameId }: { frameId?: string }) {
  // Gradient ids must be unique on the page.
  const uid = `af${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg
      className="avatar-frame"
      viewBox="0 0 140 140"
      overflow="visible"
      aria-hidden="true"
    >
      {design(frameId ?? "frame-simple", uid)}
    </svg>
  );
}
