"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import LilyPad from "./LilyPad";
import { ChunkyT } from "./T";

/*
 * PlayMenu
 * --------
 * The PLAY button and what happens after you press it.
 *
 * This is a Client Component ("use client" above) because it has to remember
 * something and react to clicks, and that only works in the browser.
 *
 * The one thing it remembers is `open`:
 *   open = false  ->  the PLAY button is showing
 *   open = true   ->  the CASUAL and RANKED lily pads are showing
 *
 * Both sets are always on the page. CSS (see ".stage" in globals.css) shows
 * one and hides the other depending on `data-open`, which is what lets them
 * animate smoothly in and out.
 */

/* The sparkles that fly out when PLAY is pressed: direction, distance, size. */
const BURST_SPARKLES = [
  { angle: 0, dist: 150, size: 22, color: "#ffffff" },
  { angle: 32, dist: 120, size: 14, color: "#e4d4ff" },
  { angle: 61, dist: 170, size: 18, color: "#ffe14d" },
  { angle: 95, dist: 130, size: 12, color: "#ffffff" },
  { angle: 128, dist: 160, size: 20, color: "#c9a2f5" },
  { angle: 158, dist: 110, size: 12, color: "#ffffff" },
  { angle: 190, dist: 150, size: 16, color: "#ffe14d" },
  { angle: 222, dist: 125, size: 22, color: "#ffffff" },
  { angle: 251, dist: 175, size: 14, color: "#e4d4ff" },
  { angle: 283, dist: 135, size: 18, color: "#ffffff" },
  { angle: 312, dist: 165, size: 12, color: "#c9a2f5" },
  { angle: 340, dist: 115, size: 16, color: "#ffffff" },
];

export default function PlayMenu() {
  // `open` is state: when it changes, React redraws this component.
  const [open, setOpen] = useState(false);

  // Counts how many times PLAY was pressed. Changing it restarts the burst.
  const [burstCount, setBurstCount] = useState(0);

  // Refs let us reach the real buttons on the page, to move keyboard focus.
  const playButton = useRef<HTMLButtonElement>(null);
  const firstPad = useRef<HTMLAnchorElement>(null);
  const hasInteracted = useRef(false);

  // After the menu opens or closes, move keyboard focus to what just
  // appeared. Without this, keyboard users would be left on a hidden button.
  useEffect(() => {
    if (!hasInteracted.current) return; // do nothing when the page first loads
    if (open) {
      firstPad.current?.focus({ preventScroll: true });
    } else {
      playButton.current?.focus({ preventScroll: true });
    }
  }, [open]);

  function showModes() {
    hasInteracted.current = true;
    setBurstCount((count) => count + 1);
    setOpen(true);
  }

  function showPlay() {
    hasInteracted.current = true;
    setOpen(false);
  }

  return (
    <div
      className="stage"
      data-open={open}
      onKeyDown={(event) => {
        // Pressing Escape goes back, like closing a menu.
        if (event.key === "Escape" && open) showPlay();
      }}
    >
      {/* ---- PLAY ---- */}
      {/* `inert` makes a hidden part unclickable and skips it for keyboards. */}
      <div className="stage-play" inert={open}>
        <button
          ref={playButton}
          type="button"
          className="push push-xl push-idle"
          onClick={showModes}
        >
          <span className="push-cap">
            <ChunkyT k="home.play" />
          </span>
        </button>
      </div>

      {/* ---- Sparkle burst (only drawn after the first press) ---- */}
      {burstCount > 0 && (
        <span key={burstCount} className="burst" aria-hidden="true">
          {BURST_SPARKLES.map((sparkle) => (
            <i
              key={sparkle.angle}
              style={
                {
                  "--angle": `${sparkle.angle}deg`,
                  "--dist": `${sparkle.dist}px`,
                  "--size": `${sparkle.size}px`,
                  "--color": sparkle.color,
                } as CSSProperties
              }
            />
          ))}
        </span>
      )}

      {/* ---- CASUAL / RANKED ---- */}
      <div className="stage-modes" inert={!open}>
        <div className="flex items-start justify-center gap-[clamp(0.75rem,4vw,2.5rem)]">
          <LilyPad
            ref={firstPad}
            href="/casual"
            label="home.casual"
            note="home.casualNote"
            tone="green"
            tilt={-4}
            delay={0}
            className="pop"
            style={
              {
                "--pop-delay": "0.12s",
                "--from-rot": "-14deg",
              } as CSSProperties
            }
          />
          <LilyPad
            href="/ranked"
            label="home.ranked"
            note="home.rankedNote"
            tone="red"
            tilt={4}
            delay={0.9}
            className="pop"
            style={
              { "--pop-delay": "0.24s", "--from-rot": "14deg" } as CSSProperties
            }
          />
        </div>

        <button
          type="button"
          className="push push-sm pop"
          style={{ "--pop-delay": "0.4s" } as CSSProperties}
          onClick={showPlay}
        >
          <span className="push-cap">
            <ChunkyT k="home.back" />
          </span>
        </button>
      </div>
    </div>
  );
}
