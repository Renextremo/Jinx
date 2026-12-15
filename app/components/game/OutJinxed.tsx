"use client";

import { useEffect, useState } from "react";
import { playSound } from "../../lib/sound";
import { DoorIcon, EyeIcon } from "../Icons";
import T, { ChunkyT } from "../T";

/*
 * OutJinxed
 * ---------
 * Shown over your game the moment the other team Jinxes first and knocks
 * you out:
 *
 *   1. the screen behind dims
 *   2. a huge red "OUT-JINXED" slams down, with "The other team jinxed
 *      first" in small letters under it
 *   3. three seconds later, two buttons appear: SPECTATE (watch the rest of
 *      the tournament) and LEAVE
 */
const BUTTONS_AFTER_MS = 3000;

export default function OutJinxed({
  onSpectate,
  onLeave,
}: {
  onSpectate: () => void;
  onLeave: () => void;
}) {
  const [showButtons, setShowButtons] = useState(false);

  useEffect(() => {
    playSound("lose");
    const timer = setTimeout(() => setShowButtons(true), BUTTONS_AFTER_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className="out-jinxed"
      role="alertdialog"
      aria-labelledby="out-jinxed-title"
    >
      <div className="out-jinxed-slam">
        <h2 id="out-jinxed-title" className="out-jinxed-title">
          <ChunkyT k="game.outJinxed" />
        </h2>
        <p className="out-jinxed-sub">
          <T k="game.outJinxedHelp" />
        </p>
      </div>

      {showButtons && (
        <div className="out-jinxed-buttons">
          <button type="button" className="push push-sm" onClick={onSpectate}>
            <span className="push-cap !px-7 !text-xl">
              <EyeIcon className="size-6" /> <ChunkyT k="game.spectate" />
            </span>
          </button>
          <button
            type="button"
            className="push push-sm is-dark"
            onClick={onLeave}
          >
            <span className="push-cap !px-7 !text-xl">
              <DoorIcon className="size-6" /> <ChunkyT k="game.leaveNow" />
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
