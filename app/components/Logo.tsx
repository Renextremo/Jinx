import type { CSSProperties } from "react";
import Image from "next/image";

/*
 * Logo
 * ----
 * The JINX! title, made of the five hand-drawn letters in public/title/
 * (cut out of public/jinx-title.png by scripts/prepare-title.mjs).
 *
 * Each letter is its own picture, placed a little closer together than in
 * the drawing. The letters hold still next to each other: the title bobs up
 * and down as one piece (see .logo-wrap in globals.css).
 *
 * The whole logo is laid out on an 800 x 330 grid, like the old logo, so
 * the hopping frog (Hopper.tsx) can still find the letters.
 */

/* Each letter's size in the drawing, from public/title/letters.json. The
   pictures themselves are saved 4 times bigger, so they stay sharp. */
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
const PLACED = LETTERS.map((letter) => {
  const placed = {
    ...letter,
    left: ((x * SCALE) / 800) * 100,
    top: ((TOP + letter.y * SCALE - 12 * SCALE) / 330) * 100,
    width: ((letter.w * SCALE) / 800) * 100,
  };
  x += letter.w - OVERLAP;
  return placed;
});

export default function Logo({ prefix }: { prefix?: string }) {
  // Only the small logo in the top bar passes a `prefix`.
  const small = prefix !== undefined;
  // How wide a picture the browser should load (see .logo-wrap in globals.css
  // and .topbar-logo in extras.css for the logo's size). The big logo asks for
  // 1.5x its size on screen, to stay crisp while it moves.
  const sizes = (percent: number) =>
    small
      ? `${Math.ceil(1.36 * percent)}px`
      : `(max-width: 978px) ${Math.ceil(1.38 * percent)}vw, ${Math.ceil(13.5 * percent)}px`;
  return (
    <span className="logo logo-letters">
      {PLACED.map((letter) => (
        <span
          key={letter.name}
          className="logo-piece"
          style={
            {
              left: `${letter.left}%`,
              top: `${letter.top}%`,
              width: `${letter.width}%`,
            } as CSSProperties
          }
        >
          <Image
            src={`/title/${letter.name}-4x.png`}
            alt=""
            width={letter.w}
            height={letter.h}
            sizes={sizes(letter.width)}
            priority
            draggable={false}
          />
        </span>
      ))}
    </span>
  );
}
