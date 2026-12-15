import type { CSSProperties } from "react";
import Image from "next/image";

/*
 * Logo
 * ----
 * The JINX! title, made of the five hand-drawn letters in public/title/
 * (cut out of public/jinx-title.png by scripts/prepare-title.mjs).
 *
 * Each letter is its own picture, placed a little closer together than in
 * the drawing, and each one floats gently on its own timing, as if drifting
 * in outer space (see .logo-float in extras.css).
 *
 * The whole logo is laid out on an 800 x 330 grid, like the old logo, so
 * the hopping frog (Hopper.tsx) can still find the letters.
 */

/* Each letter's picture size, from public/title/letters.json. */
const LETTERS = [
  { name: "j", w: 173, h: 241, y: 14 },
  { name: "i", w: 135, h: 237, y: 15 },
  { name: "n", w: 162, h: 240, y: 15 },
  { name: "x", w: 178, h: 240, y: 15 },
  { name: "bang", w: 91, h: 240, y: 12 },
];

const OVERLAP = 6; // how much closer than in the drawing (in drawing pixels)
const TOTAL = LETTERS.reduce((sum, l) => sum + l.w, 0) - OVERLAP * 4;
const SCALE = 800 / TOTAL; // drawing pixels -> logo grid
const TOP = 18; // space above the letters on the 330-tall grid

/* Where each letter sits, as % of the logo box (so it scales with it). */
let x = 0;
const PLACED = LETTERS.map((letter, index) => {
  const placed = {
    ...letter,
    left: ((x * SCALE) / 800) * 100,
    top: ((TOP + letter.y * SCALE - 12 * SCALE) / 330) * 100,
    width: ((letter.w * SCALE) / 800) * 100,
    // Each letter floats on its own rhythm.
    float: 5.2 + ((index * 1.7) % 2.6),
    delay: -index * 1.3,
    path: index % 3,
  };
  x += letter.w - OVERLAP;
  return placed;
});

export default function Logo({ prefix }: { prefix?: string }) {
  // `prefix` was for the old drawn logo; kept so existing callers still work.
  void prefix;
  return (
    <span className="logo logo-letters">
      {PLACED.map((letter) => (
        <span
          key={letter.name}
          className={`logo-float path-${letter.path}`}
          style={
            {
              left: `${letter.left}%`,
              top: `${letter.top}%`,
              width: `${letter.width}%`,
              "--float": `${letter.float}s`,
              "--delay": `${letter.delay}s`,
            } as CSSProperties
          }
        >
          <Image
            src={`/title/${letter.name}.png`}
            alt=""
            width={letter.w}
            height={letter.h}
            priority
            draggable={false}
          />
        </span>
      ))}
    </span>
  );
}
