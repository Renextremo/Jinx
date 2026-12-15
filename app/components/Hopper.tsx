"use client";

import { usePlayer } from "../lib/player";
import Frog from "./Frog";

/*
 * Hopper
 * ------
 * The frog that hops along the top of the JINX! logo, from letter to letter
 * and back again. It wears whatever the player has put on in their profile.
 *
 * The frog is one still drawing. The feeling of a jump comes from moving,
 * squashing and stretching that drawing (see "Hopping frog" in ui.css).
 *
 * The list below says where the frog's feet land on each letter. The numbers
 * use the same grid as the logo drawing in Logo.tsx (800 wide, 330 tall), so
 * if a letter moves there, move its landing spot here.
 */
const LANDING_SPOTS = [
  { letter: "J", x: 97, y: 37 }, // the J's top bar
  { letter: "I", x: 262, y: 38 },
  { letter: "N", x: 376, y: 38 }, // the N's left stroke (its middle is a gap)
  { letter: "X", x: 556, y: 38 }, // the X's left arm
  { letter: "!", x: 749, y: 35 },
];

const LOGO_WIDTH = 800;
const LOGO_HEIGHT = 330;

/* The trip: out along the letters, then back. Eight jumps in all. */
const ROUTE = [0, 1, 2, 3, 4, 3, 2, 1];

/* How much of each turn is spent sitting. The rest is the jump. This must
   match the 72% used by "hop-arc" in ui.css.                                */
const SIT = 0.72;

/* Turns a landing spot into percentages of the logo's width and height. */
const place = (index: number) => {
  const spot = LANDING_SPOTS[index];
  const acrossPercent = (spot.x / LOGO_WIDTH) * 100;
  const downPercent = (spot.y / LOGO_HEIGHT) * 100;
  return `${acrossPercent.toFixed(2)}% ${downPercent.toFixed(2)}%`;
};

/* Writes the CSS animation for the trip. For each stop it says "be at this
   letter until it is time to jump", and the browser slides the frog across
   to the next stop in between.                                              */
function buildTravelCss() {
  const share = 100 / ROUTE.length; // percent of the trip each stop gets
  const steps = ROUTE.map((spotIndex, turn) => {
    const arrive = (turn * share).toFixed(2);
    const leave = ((turn + SIT) * share).toFixed(2);
    return `${arrive}%, ${leave}% { translate: ${place(spotIndex)}; }`;
  });
  steps.push(`100% { translate: ${place(ROUTE[0])}; }`);
  return `@keyframes hop-travel { ${steps.join(" ")} }`;
}

const TRAVEL_CSS = buildTravelCss();

export default function Hopper() {
  const player = usePlayer();

  return (
    <>
      <style>{TRAVEL_CSS}</style>
      {/* The starting spot is set here too, so the frog sits on the "J"
          when animations are switched off.                                  */}
      <span
        className="hopper"
        style={{ translate: place(ROUTE[0]) }}
        aria-hidden="true"
      >
        <span className="hopper-arc">
          <span className="hopper-squash">
            <span className="hopper-face">
              <Frog look={player.look} detail={0.4} />
            </span>
          </span>
        </span>
      </span>
    </>
  );
}
