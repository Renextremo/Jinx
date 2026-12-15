"use client";

import { useId } from "react";
import type { CSSProperties, ReactNode } from "react";
import type { Look } from "../lib/catalog";
import Frog from "./Frog";

/*
 * FrogPad
 * -------
 * The pad a frog stands on, in every design sold in the shop.
 *
 *   <FrogPad padId="pad-galaxy" side="left" className="actor-pad" />
 *
 * Every pad is the same shape: a flat oval (the top) on a thicker oval
 * (the side), drawn in a 240 x 70 box. Plain leaf pads are "flat": just
 * the top, like a real lily pad lying on the water. Each design paints that shape its own
 * way and can add things around it:
 *
 *   under   drawn first, behind everything (a UFO's tractor beam)
 *   rim     painted on the side band (gems, stripes, lights)
 *   deco    painted on the top, clipped so it never spills over the edge
 *   over    drawn last, on top of the pad (a lotus flower, crystals, drips)
 *
 * Moving parts carry the class "fp-motion" or "fp-twinkle"/"fp-glow",
 * so low power mode can switch them off (see app/extras.css).
 */

const INK = "#12051f";
const TOP = { cx: 120, cy: 32, rx: 114, ry: 26 };
const SIDE = { cx: 120, cy: 40, rx: 114, ry: 26 };

type Side = "left" | "right";
type Design = {
  side: string; // fill of the side band
  top: string; // fill of the top
  outline?: boolean; // false = no ink outline (the cloud draws its own)
  flat?: boolean; // true = just the top, no thick side (a real leaf on water)
  defs?: ReactNode;
  under?: ReactNode;
  rim?: ReactNode;
  deco?: ReactNode;
  over?: ReactNode;
  className?: string;
};

/* A point on the top oval: r = 0 (middle) to 1 (edge), angle in degrees
   (0 = right, 90 = front, 180 = left, 270 = back). */
function at(r: number, degrees: number, oval = TOP): [number, number] {
  const t = (degrees * Math.PI) / 180;
  return [
    Math.round((oval.cx + oval.rx * r * Math.cos(t)) * 10) / 10,
    Math.round((oval.cy + oval.ry * r * Math.sin(t)) * 10) / 10,
  ];
}

/* A wobbly closed shape around the middle (frosting, cheese, slime). */
function blob(r: number, wobble: number, waves: number, phase = 0) {
  const points = Array.from({ length: 72 }, (_, i) => {
    const degrees = i * 5;
    const radius =
      r + wobble * Math.sin(((degrees * waves + phase) * Math.PI) / 180);
    return at(radius, degrees);
  });
  return `M${points.map(([x, y]) => `${x} ${y}`).join("L")}Z`;
}

/* A little four-point sparkle. */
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
      className="fp-twinkle"
      style={{ animationDelay: `${delay}s` } as CSSProperties}
      d={`M${x} ${y - s}Q${x} ${y} ${x + s} ${y}Q${x} ${y} ${x} ${y + s}Q${x} ${y} ${x - s} ${y}Q${x} ${y} ${x} ${y - s}Z`}
      fill={color}
    />
  );
}

/* Spokes from the middle out to the edge, like the veins of a leaf. */
function Veins({ color, angles }: { color: string; angles: number[] }) {
  return (
    <path
      d={angles
        .map((angle) => {
          const [x, y] = at(0.92, angle);
          return `M120 32L${x} ${y}`;
        })
        .join("")}
      stroke={color}
      strokeWidth="3"
      strokeLinecap="round"
      fill="none"
    />
  );
}

/* ---- The designs ---------------------------------------------------------------- */
function design(padId: string, side: Side, uid: string): Design {
  const g = (name: string) => `${uid}-${name}`; // unique gradient ids
  const url = (name: string) => `url(#${g(name)})`;

  switch (padId) {
    /* Green with a notch cut out, like a real lily pad. */
    case "pad-meadow":
      return {
        flat: true,
        side: "#2f7a32",
        top: url("leaf"),
        defs: (
          <radialGradient id={g("leaf")} cx="45%" cy="40%" r="70%">
            <stop offset="0" stopColor="#b6ef72" />
            <stop offset="1" stopColor="#4caf50" />
          </radialGradient>
        ),
        deco: (
          <>
            <Veins color="#3d8b40" angles={[20, 55, 90, 125, 160, 200, 235]} />
            {/* The notch: a slice of water showing through. */}
            <path
              d={`M120 32L${at(1.1, 290).join(" ")}L${at(1.1, 318).join(" ")}Z`}
              fill="#3b1a78"
              stroke={INK}
              strokeWidth="3"
              strokeLinejoin="round"
            />
            {[
              [60, 46, 4],
              [176, 50, 3],
              [150, 41, 2.5],
            ].map(([x, y, r]) => (
              <g key={x}>
                <circle cx={x} cy={y} r={r} fill="#dff7ff" opacity="0.85" />
                <circle cx={x - r / 3} cy={y - r / 3} r={r / 3} fill="#fff" />
              </g>
            ))}
          </>
        ),
      };

    /* A green pad with a big pink lotus flower in bloom. */
    case "pad-lotus":
      return {
        flat: true,
        side: "#2f7a32",
        top: url("leaf"),
        defs: (
          <>
            <radialGradient id={g("leaf")} cx="45%" cy="40%" r="70%">
              <stop offset="0" stopColor="#a8e66a" />
              <stop offset="1" stopColor="#43a047" />
            </radialGradient>
            <linearGradient id={g("petal")} x1="0" y1="1" x2="0" y2="0">
              <stop offset="0" stopColor="#ff8fc8" />
              <stop offset="1" stopColor="#ffe3f1" />
            </linearGradient>
          </>
        ),
        deco: <Veins color="#388e3c" angles={[30, 70, 110, 150, 190]} />,
        over: (
          <>
            {/* The big flower, front right. */}
            <g transform="translate(206 44)">
              {[-70, -35, 0, 35, 70].map((angle) => (
                <ellipse
                  key={angle}
                  cx="0"
                  cy="-15"
                  rx="7.5"
                  ry="16"
                  transform={`rotate(${angle})`}
                  fill={url("petal")}
                  stroke={INK}
                  strokeWidth="2.5"
                />
              ))}
              {[-25, 25].map((angle) => (
                <ellipse
                  key={angle}
                  cx="0"
                  cy="-10"
                  rx="6"
                  ry="12"
                  transform={`rotate(${angle})`}
                  fill="#ff6fb5"
                  stroke={INK}
                  strokeWidth="2.5"
                />
              ))}
              <circle r="5" fill="#ffd43e" stroke={INK} strokeWidth="2.5" />
            </g>
            {/* A closed bud, front left. */}
            <g transform="translate(34 46)">
              <ellipse
                cx="0"
                cy="-9"
                rx="6"
                ry="11"
                fill={url("petal")}
                stroke={INK}
                strokeWidth="2.5"
              />
              <path
                d="M-6 -4Q0 -16 6 -4"
                fill="none"
                stroke="#ff6fb5"
                strokeWidth="2"
              />
            </g>
          </>
        ),
      };

    /* A red toadstool cap with white spots. */
    case "pad-mushroom":
      return {
        side: "#f6e7c8",
        top: url("cap"),
        defs: (
          <radialGradient id={g("cap")} cx="40%" cy="30%" r="75%">
            <stop offset="0" stopColor="#ff6b5e" />
            <stop offset="1" stopColor="#c62828" />
          </radialGradient>
        ),
        rim: (
          <path
            d={Array.from({ length: 23 }, (_, i) => {
              const x = 14 + i * 9.5;
              return `M${x} 44L${x} 66`;
            }).join("")}
            stroke="#d8c39a"
            strokeWidth="2"
          />
        ),
        deco: (
          <>
            {[
              [0.55, 200, 13],
              [0.75, 120, 11],
              [0.5, 60, 9],
              [0.82, 25, 10],
              [0.3, 150, 7],
              [0.85, 160, 8],
              [0.7, 330, 9],
              [0.65, 245, 8],
            ].map(([r, angle, size]) => {
              const [x, y] = at(r, angle);
              return (
                <ellipse
                  key={angle}
                  cx={x}
                  cy={y}
                  rx={size}
                  ry={size * 0.45}
                  fill="#fff8ec"
                  stroke={INK}
                  strokeWidth="2"
                />
              );
            })}
            <ellipse cx="80" cy="18" rx="30" ry="5" fill="#fff" opacity="0.3" />
          </>
        ),
      };

    /* A juicy watermelon slice, seeds and all. */
    case "pad-watermelon":
      return {
        side: "#2e7d32",
        top: "#c8f0b4",
        rim: (
          <path
            d={Array.from({ length: 12 }, (_, i) => {
              const x = 10 + i * 20;
              return `M${x} 42Q${x + 6} 54 ${x} 66`;
            }).join("")}
            stroke="#1b5e20"
            strokeWidth="5"
            fill="none"
          />
        ),
        defs: (
          <radialGradient id={g("flesh")} cx="50%" cy="40%" r="60%">
            <stop offset="0" stopColor="#ff7b7b" />
            <stop offset="1" stopColor="#e53935" />
          </radialGradient>
        ),
        deco: (
          <>
            <ellipse cx="120" cy="32" rx="100" ry="20.5" fill={url("flesh")} />
            {[0, 40, 80, 120, 160, 200, 240, 290, 330].flatMap((angle, i) =>
              [0.45, 0.72].map((r) => {
                const [x, y] = at(r, angle + i * 7 + r * 30);
                return (
                  <ellipse
                    key={`${angle}-${r}`}
                    cx={x}
                    cy={y}
                    rx="3"
                    ry="1.8"
                    fill="#1a1a1a"
                    transform={`rotate(${angle} ${x} ${y})`}
                  />
                );
              }),
            )}
          </>
        ),
      };

    /* A pink-frosted donut with sprinkles. */
    case "pad-donut":
      return {
        side: "#d39a5c",
        top: "#e9b77c",
        deco: (
          <>
            <path
              d={blob(0.84, 0.07, 9)}
              fill="#ff8fcb"
              stroke={INK}
              strokeWidth="2.5"
            />
            <path d={blob(0.62, 0.04, 7, 40)} fill="#ffb3dc" opacity="0.6" />
            {Array.from({ length: 26 }, (_, i) => {
              const [x, y] = at(0.25 + ((i * 37) % 55) / 100, i * 47);
              const colors = [
                "#fff",
                "#5ad1ff",
                "#ffe14d",
                "#7cf08a",
                "#b47cff",
              ];
              return (
                <rect
                  key={i}
                  x={x - 3.5}
                  y={y - 1.2}
                  width="7"
                  height="2.4"
                  rx="1.2"
                  fill={colors[i % colors.length]}
                  transform={`rotate(${(i * 67) % 180} ${x} ${y})`}
                />
              );
            })}
          </>
        ),
      };

    /* Pepperoni pizza, extra cheese. */
    case "pad-pizza":
      return {
        side: "#c47d2c",
        top: "#e6a554",
        defs: (
          <radialGradient id={g("cheese")} cx="50%" cy="40%" r="60%">
            <stop offset="0" stopColor="#ffe27a" />
            <stop offset="1" stopColor="#ffb300" />
          </radialGradient>
        ),
        deco: (
          <>
            <ellipse cx="120" cy="32" rx="103" ry="21" fill="#d84315" />
            <path d={blob(0.86, 0.05, 11)} fill={url("cheese")} />
            {[
              [0.55, 30],
              [0.7, 100],
              [0.5, 160],
              [0.75, 210],
              [0.35, 270],
              [0.72, 320],
              [0.25, 80],
            ].map(([r, angle]) => {
              const [x, y] = at(r, angle);
              return (
                <g key={angle}>
                  <ellipse
                    cx={x}
                    cy={y}
                    rx="10"
                    ry="4.6"
                    fill="#c62828"
                    stroke="#8e1b1b"
                    strokeWidth="1.5"
                  />
                  <circle cx={x - 3} cy={y - 1} r="1.1" fill="#8e1b1b" />
                  <circle cx={x + 3} cy={y + 1} r="1.1" fill="#8e1b1b" />
                </g>
              );
            })}
            {[
              [0.6, 60],
              [0.45, 190],
              [0.8, 140],
            ].map(([r, angle]) => {
              const [x, y] = at(r, angle);
              return (
                <ellipse
                  key={angle}
                  cx={x}
                  cy={y}
                  rx="5"
                  ry="2.2"
                  fill="#2e7d32"
                  transform={`rotate(-25 ${x} ${y})`}
                />
              );
            })}
          </>
        ),
      };

    /* Gooey green slime that drips over the edge. */
    case "pad-slime":
      return {
        side: "#4caf2e",
        top: url("slime"),
        defs: (
          <radialGradient id={g("slime")} cx="45%" cy="35%" r="70%">
            <stop offset="0" stopColor="#d4ff8a" />
            <stop offset="1" stopColor="#62c932" />
          </radialGradient>
        ),
        deco: (
          <>
            <ellipse
              cx="88"
              cy="20"
              rx="34"
              ry="5"
              fill="#fff"
              opacity="0.45"
            />
            {[
              [0.5, 40, 4],
              [0.7, 140, 3],
              [0.35, 200, 2.5],
              [0.8, 70, 2.5],
            ].map(([r, angle, size]) => {
              const [x, y] = at(r, angle);
              return (
                <circle
                  key={angle}
                  cx={x}
                  cy={y}
                  r={size}
                  fill="none"
                  stroke="#f4ffe0"
                  strokeWidth="1.6"
                />
              );
            })}
          </>
        ),
        over: (
          <g fill="#4caf2e" stroke={INK} strokeWidth="3">
            {[
              [42, 14],
              [96, 20],
              [150, 11],
              [196, 16],
            ].map(([x, length]) => (
              <path
                key={x}
                d={`M${x - 6} 63Q${x - 5} ${63 + length} ${x} ${66 + length}Q${x + 5} ${63 + length} ${x + 6} 63`}
              />
            ))}
          </g>
        ),
      };

    /* Ice, with cracks, snowflakes and glints. */
    case "pad-frost":
      return {
        side: "#4c9fd0",
        top: url("ice"),
        defs: (
          <linearGradient id={g("ice")} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f2fbff" />
            <stop offset="0.6" stopColor="#bfe8fb" />
            <stop offset="1" stopColor="#86cdf0" />
          </linearGradient>
        ),
        deco: (
          <>
            <path
              d="M40 40L62 34L70 44L92 40M150 50L164 40L184 44L196 34M118 54L126 46L140 49"
              stroke="#ffffff"
              strokeWidth="2.5"
              fill="none"
              strokeLinejoin="round"
            />
            <path
              d="M40 40L62 34L70 44L92 40M150 50L164 40L184 44L196 34"
              stroke="#6fb8de"
              strokeWidth="1"
              fill="none"
            />
            {[
              [36, 26],
              [204, 30],
              [104, 50],
            ].map(([x, y]) => (
              <g key={x} stroke="#fff" strokeWidth="1.6" strokeLinecap="round">
                {[0, 60, 120].map((angle) => (
                  <path
                    key={angle}
                    d={`M${x - 5} ${y}L${x + 5} ${y}`}
                    transform={`rotate(${angle} ${x} ${y})`}
                  />
                ))}
              </g>
            ))}
            <Sparkle x={168} y={50} size={5} />
            <Sparkle x={58} y={50} size={4} delay={0.8} />
          </>
        ),
      };

    /* A fluffy cloud to float on. */
    case "pad-cloud": {
      const puffs = [
        [0, 16],
        [24, 18],
        [50, 19],
        [75, 20],
        [100, 20],
        [125, 19],
        [150, 18],
        [180, 16],
        [210, 15],
        [240, 15],
        [270, 14],
        [300, 15],
        [330, 15],
      ].map(([angle, r]) => [...at(0.93, angle), r]);
      return {
        side: "#dfe3fb",
        top: "#ffffff",
        outline: false,
        className: "fp-cloud",
        under: (
          <>
            {puffs.map(([x, y, r], i) => (
              <circle
                key={`o${i}`}
                cx={x}
                cy={y + 6}
                r={r}
                fill="#dfe3fb"
                stroke={INK}
                strokeWidth="5"
              />
            ))}
            {puffs.map(([x, y, r], i) => (
              <circle
                key={`f${i}`}
                cx={x}
                cy={y + 6}
                r={r - 2.5}
                fill="#dfe3fb"
              />
            ))}
            {puffs.map(([x, y, r], i) => (
              <circle key={`t${i}`} cx={x} cy={y} r={r - 3} fill="#ffffff" />
            ))}
          </>
        ),
        deco: <ellipse cx="96" cy="22" rx="40" ry="7" fill="#f3f5ff" />,
      };
    }

    /* A geode: dark rock full of purple crystals. */
    case "pad-crystal":
      return {
        side: "#3a2b4a",
        top: "#2b1b3f",
        defs: (
          <linearGradient id={g("gem")} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#7b1fa2" />
            <stop offset="1" stopColor="#f3d1ff" />
          </linearGradient>
        ),
        deco: (
          <>
            {Array.from({ length: 16 }, (_, i) => {
              const [x, y] = at(0.35 + ((i * 29) % 55) / 100, i * 23);
              const h = 6 + (i % 4) * 2;
              return (
                <path
                  key={i}
                  d={`M${x - 5} ${y + 2}L${x - 3} ${y - h}L${x + 2} ${y - h - 3}L${x + 5} ${y + 2}Z`}
                  fill={i % 3 ? "#ab47bc" : "#e1a6f0"}
                  stroke="#4a148c"
                  strokeWidth="1"
                />
              );
            })}
            <Sparkle x={96} y={44} size={4} />
            <Sparkle x={150} y={30} size={3.5} delay={1.1} />
          </>
        ),
        over: (
          <g stroke={INK} strokeWidth="2.5" strokeLinejoin="round">
            <path d="M12 42L18 10L26 4L32 40Z" fill={url("gem")} />
            <path d="M26 46L34 22L42 44Z" fill={url("gem")} />
            <path d="M206 44L214 14L222 8L230 42Z" fill={url("gem")} />
            <path d="M196 48L202 28L210 48Z" fill={url("gem")} />
            <path
              d="M18 10L22 38M214 14L220 40"
              stroke="#fff"
              strokeWidth="1.5"
              opacity="0.7"
            />
          </g>
        ),
      };

    /* A spinning vinyl record. */
    case "pad-record":
      return {
        side: "#161616",
        top: "#202020",
        deco: (
          <>
            {[0.92, 0.84, 0.76, 0.68, 0.6, 0.52, 0.44].map((r) => (
              <ellipse
                key={r}
                cx="120"
                cy="32"
                rx={114 * r}
                ry={26 * r}
                fill="none"
                stroke="#353535"
                strokeWidth="1.4"
              />
            ))}
            {/* The light catching the grooves, going round and round. */}
            <g
              transform="translate(120 32) scale(1 0.228)"
              className="fp-motion"
            >
              <g>
                <path
                  d="M0 0L-30 -110L30 -110Z M0 0L-30 110L30 110Z"
                  fill="#fff"
                  opacity="0.13"
                />
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  from="0"
                  to="360"
                  dur="3s"
                  repeatCount="indefinite"
                />
              </g>
            </g>
            <ellipse cx="120" cy="32" rx="34" ry="7.8" fill="#e53935" />
            <ellipse
              cx="120"
              cy="32"
              rx="22"
              ry="5"
              fill="none"
              stroke="#ffcdd2"
              strokeWidth="1"
            />
            <ellipse cx="120" cy="32" rx="3" ry="1.2" fill="#111" />
          </>
        ),
      };

    /* Real gold, with jewels around the rim and a shine sweeping across. */
    case "pad-gold":
      return {
        side: url("goldSide"),
        top: url("gold"),
        defs: (
          <>
            <linearGradient id={g("gold")} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#fff6b0" />
              <stop offset="0.45" stopColor="#ffd54f" />
              <stop offset="1" stopColor="#c99a06" />
            </linearGradient>
            <linearGradient id={g("goldSide")} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#8a6100" />
              <stop offset="0.5" stopColor="#d4a017" />
              <stop offset="1" stopColor="#8a6100" />
            </linearGradient>
          </>
        ),
        rim: (
          <>
            {[15, 45, 75, 105, 135, 165].map((angle, i) => {
              const [x, y] = at(0.98, angle, SIDE);
              const colors = ["#e53935", "#1e88e5", "#43a047"];
              return (
                <g key={angle}>
                  <path
                    d={`M${x} ${y - 6}L${x + 5} ${y}L${x} ${y + 6}L${x - 5} ${y}Z`}
                    fill={colors[i % 3]}
                    stroke={INK}
                    strokeWidth="1.5"
                  />
                  <path
                    d={`M${x - 1.5} ${y - 3}L${x + 1} ${y - 1}`}
                    stroke="#fff"
                    strokeWidth="1.2"
                  />
                </g>
              );
            })}
          </>
        ),
        deco: (
          <>
            <ellipse
              cx="120"
              cy="32"
              rx="88"
              ry="19"
              fill="none"
              stroke="#b8860b"
              strokeWidth="2.5"
            />
            <ellipse
              cx="120"
              cy="32"
              rx="80"
              ry="16.5"
              fill="none"
              stroke="#fff3b0"
              strokeWidth="1"
            />
            {Array.from({ length: 18 }, (_, i) => {
              const [x, y] = at(0.84, i * 20);
              return <circle key={i} cx={x} cy={y} r="1.6" fill="#a87800" />;
            })}
            <rect
              className="fp-motion"
              x="-60"
              y="0"
              width="26"
              height="70"
              fill="#fff"
              opacity="0.45"
              transform="skewX(-25)"
            >
              <animate
                attributeName="x"
                from="-60"
                to="300"
                dur="2.8s"
                repeatCount="indefinite"
              />
            </rect>
          </>
        ),
      };

    /* Cooling lava: dark rock with glowing cracks and floating embers. */
    case "pad-lava":
      return {
        side: "#241717",
        top: "#3a2626",
        deco: (
          <>
            <path d={blob(0.5, 0.1, 5)} fill="#2c1c1c" />
            <g
              className="fp-glow"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path
                d="M20 34L48 30L60 40L92 36M120 52L132 40L160 44L182 32L216 36M70 20L96 24L112 16M150 22L170 18"
                stroke="#ff6f00"
                strokeWidth="4"
              />
              <path
                d="M20 34L48 30L60 40L92 36M120 52L132 40L160 44L182 32L216 36M70 20L96 24L112 16M150 22L170 18"
                stroke="#ffe082"
                strokeWidth="1.4"
              />
            </g>
            <ellipse
              cx="62"
              cy="46"
              rx="9"
              ry="3"
              fill="#ff8f00"
              className="fp-glow"
            />
            <ellipse
              cx="190"
              cy="48"
              rx="7"
              ry="2.5"
              fill="#ff8f00"
              className="fp-glow"
            />
          </>
        ),
        over: (
          <g className="fp-motion">
            {[
              [40, 0],
              [96, 0.7],
              [176, 1.3],
              [210, 0.4],
            ].map(([x, delay]) => (
              <circle key={x} cx={x} cy="40" r="2.2" fill="#ffb300">
                <animate
                  attributeName="cy"
                  from="44"
                  to="-18"
                  dur="2.4s"
                  begin={`${delay}s`}
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  values="0;1;0"
                  dur="2.4s"
                  begin={`${delay}s`}
                  repeatCount="indefinite"
                />
              </circle>
            ))}
          </g>
        ),
      };

    /* Concentric rainbow rings. */
    case "pad-rainbow": {
      const bands = [
        "#ff4d4d",
        "#ff9f1c",
        "#ffe14d",
        "#5ee06a",
        "#4fb5ff",
        "#9b6bff",
      ];
      return {
        side: "#ff4d4d",
        top: bands[0],
        rim: (
          <>
            {bands.map((color, i) => (
              <rect
                key={color}
                x={6 + i * 38}
                y="38"
                width="38"
                height="30"
                fill={color}
              />
            ))}
          </>
        ),
        deco: (
          <>
            {bands.map((color, i) => (
              <ellipse
                key={color}
                cx="120"
                cy="32"
                rx={114 * (1 - i * 0.14)}
                ry={26 * (1 - i * 0.14)}
                fill={color}
              />
            ))}
            <ellipse
              cx="120"
              cy="32"
              rx="18"
              ry="4"
              fill="#fff"
              opacity="0.8"
            />
            <Sparkle x={44} y={40} size={5} />
            <Sparkle x={198} y={28} size={4} delay={0.9} />
          </>
        ),
      };
    }

    /* Deep space: a nebula and twinkling stars. */
    case "pad-galaxy":
      return {
        side: "#120a2e",
        top: url("space"),
        defs: (
          <>
            <radialGradient id={g("space")} cx="50%" cy="50%" r="60%">
              <stop offset="0" stopColor="#4a1f8c" />
              <stop offset="1" stopColor="#0b0626" />
            </radialGradient>
            <filter id={g("blur")} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="6" />
            </filter>
          </>
        ),
        deco: (
          <>
            <g filter={url("blur")}>
              <ellipse
                cx="80"
                cy="36"
                rx="38"
                ry="9"
                fill="#ff4fd8"
                opacity="0.55"
              />
              <ellipse
                cx="160"
                cy="28"
                rx="40"
                ry="8"
                fill="#2de2e6"
                opacity="0.45"
              />
              <ellipse
                cx="120"
                cy="44"
                rx="30"
                ry="6"
                fill="#ffe14d"
                opacity="0.3"
              />
            </g>
            {Array.from({ length: 30 }, (_, i) => {
              const [x, y] = at(((i * 53) % 95) / 100, i * 41);
              return (
                <circle
                  key={i}
                  cx={x}
                  cy={y}
                  r={i % 5 === 0 ? 1.4 : 0.8}
                  fill="#fff"
                  className={i % 3 === 0 ? "fp-twinkle" : undefined}
                  style={
                    { animationDelay: `${(i % 7) * 0.3}s` } as CSSProperties
                  }
                />
              );
            })}
            <Sparkle x={58} y={42} size={4.5} />
            <Sparkle x={186} y={44} size={3.5} delay={1.2} color="#ffe9fb" />
          </>
        ),
      };

    /* Glowing neon rings on a synthwave grid. */
    case "pad-neon":
      return {
        side: "#0d0221",
        top: "#160538",
        defs: (
          <filter id={g("glow")} x="-20%" y="-50%" width="140%" height="200%">
            <feGaussianBlur stdDeviation="2.2" result="soft" />
            <feMerge>
              <feMergeNode in="soft" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        ),
        rim: (
          <rect
            x="0"
            y="52"
            width="240"
            height="2.5"
            fill="#ff2fd6"
            opacity="0.8"
          />
        ),
        deco: (
          <>
            {/* Grid lines, like a road racing to the horizon. */}
            <g stroke="#7a2bd6" strokeWidth="1" opacity="0.7">
              {[-80, -48, -16, 16, 48, 80].map((offset) => (
                <path
                  key={offset}
                  d={`M${120 + offset * 0.3} 6L${120 + offset * 1.6} 58`}
                />
              ))}
              {[14, 22, 32, 44].map((y) => (
                <path key={y} d={`M0 ${y}L240 ${y}`} />
              ))}
            </g>
            <g filter={url("glow")} fill="none" className="fp-glow">
              <ellipse
                cx="120"
                cy="32"
                rx="96"
                ry="21"
                stroke="#ff2fd6"
                strokeWidth="3"
              />
              <ellipse
                cx="120"
                cy="32"
                rx="66"
                ry="14"
                stroke="#2de2e6"
                strokeWidth="3"
              />
            </g>
          </>
        ),
      };

    /* A flying saucer, with blinking lights and a tractor beam. */
    case "pad-ufo":
      return {
        side: url("hull"),
        top: url("deck"),
        defs: (
          <>
            <linearGradient id={g("hull")} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#5c6577" />
              <stop offset="0.5" stopColor="#b9c2d4" />
              <stop offset="1" stopColor="#5c6577" />
            </linearGradient>
            <linearGradient id={g("deck")} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f1f4fa" />
              <stop offset="1" stopColor="#a9b3c6" />
            </linearGradient>
            <linearGradient id={g("beam")} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#8dffa0" stopOpacity="0.7" />
              <stop offset="1" stopColor="#8dffa0" stopOpacity="0" />
            </linearGradient>
          </>
        ),
        under: (
          <path
            className="fp-glow"
            d="M70 56L170 56L222 150L18 150Z"
            fill={url("beam")}
          />
        ),
        rim: (
          <>
            {[10, 30, 50, 70, 90, 110, 130, 150, 170].map((angle, i) => {
              const [x, y] = at(0.97, angle, SIDE);
              const color = i % 2 ? "#5ad1ff" : "#ffe14d";
              return (
                <circle
                  key={angle}
                  cx={x}
                  cy={y}
                  r="4"
                  fill={color}
                  stroke={INK}
                  strokeWidth="1.5"
                >
                  <animate
                    className="fp-motion"
                    attributeName="opacity"
                    values="1;0.25;1"
                    dur="1.2s"
                    begin={`${i * 0.13}s`}
                    repeatCount="indefinite"
                  />
                </circle>
              );
            })}
          </>
        ),
        deco: (
          <>
            {[0.82, 0.6].map((r) => (
              <ellipse
                key={r}
                cx="120"
                cy="32"
                rx={114 * r}
                ry={26 * r}
                fill="none"
                stroke="#8a93a6"
                strokeWidth="1.5"
              />
            ))}
            {Array.from({ length: 12 }, (_, i) => {
              const [x1, y1] = at(0.6, i * 30);
              const [x2, y2] = at(0.82, i * 30);
              return (
                <path
                  key={i}
                  d={`M${x1} ${y1}L${x2} ${y2}`}
                  stroke="#8a93a6"
                  strokeWidth="1.2"
                />
              );
            })}
            <ellipse cx="96" cy="18" rx="36" ry="5" fill="#fff" opacity="0.6" />
          </>
        ),
      };

    /* The original purple pad: lighter on the left, stronger on the right. */
    default: {
      const top = side === "left" ? "#c9a2f5" : "#6a1fc2";
      const band = side === "left" ? "#8f5fd0" : "#3c0f80";
      return {
        flat: true,
        side: band,
        top,
        deco: (
          <path
            d="M120 32L40 26M120 32L60 50M120 32L180 50M120 32L205 24"
            stroke={band}
            strokeWidth="3"
            strokeLinecap="round"
          />
        ),
      };
    }
  }
}

export const DEFAULT_PAD = "pad-classic";

export default function FrogPad({
  padId,
  side = "right",
  className = "",
}: {
  padId?: string;
  side?: Side;
  className?: string;
}) {
  // Gradient ids must be unique on the page, and two frogs can stand on
  // the same design, so each pad makes its own.
  const uid = `pad${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const look = design(padId ?? DEFAULT_PAD, side, uid);
  const stroke = look.outline === false ? undefined : INK;

  return (
    <svg
      className={`${className} ${look.className ?? ""}`}
      viewBox="0 0 240 70"
      overflow="visible"
      aria-hidden="true"
    >
      <defs>
        {look.defs}
        <clipPath id={`${uid}-top`}>
          <ellipse {...TOP} />
        </clipPath>
        <clipPath id={`${uid}-side`}>
          <ellipse {...SIDE} />
        </clipPath>
      </defs>

      {look.under}
      {/* The thick side under the top. Flat pads (leaves floating on the
          water) don't have one. */}
      {!look.flat && (
        <>
          <ellipse {...SIDE} fill={look.side} stroke={stroke} strokeWidth="5" />
          {look.rim && <g clipPath={`url(#${uid}-side)`}>{look.rim}</g>}
          {look.rim && stroke && (
            <ellipse {...SIDE} fill="none" stroke={stroke} strokeWidth="5" />
          )}
        </>
      )}
      <ellipse {...TOP} fill={look.top} stroke={stroke} strokeWidth="5" />
      {look.deco && <g clipPath={`url(#${uid}-top)`}>{look.deco}</g>}
      {stroke && (
        <ellipse {...TOP} fill="none" stroke={stroke} strokeWidth="5" />
      )}
      {look.over}
    </svg>
  );
}

/*
 * FrogOnPad
 * ---------
 * A frog standing on its lily pad, for the shop and the profile page.
 *
 *   <FrogOnPad look={save.look} className="w-40" />
 */
export function FrogOnPad({
  look,
  detail = 0.5,
  className = "",
}: {
  look: Look;
  detail?: number;
  className?: string;
}) {
  return (
    <span className={`frog-on-pad ${className}`}>
      <FrogPad padId={look.pad} className="frog-on-pad-pad" />
      <span className="frog-on-pad-frog">
        <Frog look={look} detail={detail} className="w-full" />
      </span>
    </span>
  );
}
