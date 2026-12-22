"use client";

import { useEffect, useRef, useState } from "react";
import { callGame } from "../../lib/game/client";
import type { LeaveCost } from "../../lib/game/types";
import type { MessageKey } from "../../lib/messages";
import { DoorIcon } from "../Icons";
import T, { ChunkyT } from "../T";

/*
 * LeaveDialog
 * -----------
 * "Leave the match?" — shown when you press Home or Leave game in the
 * middle of a match. It warns what leaving would cost, without giving the
 * exact number of points (and no popup says how many were lost after):
 *
 *   game     casual or practice: you just lose this game
 *   points   ranked vs bots: you lose some rank points (none for Tadpoles)
 *   strike   ranked vs people: rank points AND a strike. Strikes add up to
 *            a timeout from playing with people. The box asks the server
 *            how many strikes you already have and shows it ("you have 1
 *            of 3 strikes"), and warns about the timeout when one more
 *            strike would cause it.
 *
 * If your teammate already walked out on you, you can leave for free, and
 * the box says so.
 *
 * STAY is the big, focused button, so pressing Enter or Escape keeps you
 * in the game.
 */
const TEXT: Record<Exclude<LeaveCost, "free">, MessageKey> = {
  game: "leave.game",
  points: "leave.points",
  strike: "leave.strike",
};

export default function LeaveDialog({
  cost,
  points,
  teammateLeft,
  onStay,
  onLeave,
}: {
  cost: LeaveCost;
  points: number; // rank points you would lose (only checked for 0, never shown)
  teammateLeft: boolean;
  onStay: () => void;
  onLeave: () => void;
}) {
  const stay = useRef<HTMLButtonElement>(null);

  // How many strikes you already have (only asked when leaving would add one).
  const [strikes, setStrikes] = useState(0);
  useEffect(() => {
    if (cost !== "strike") return;
    let live = true;
    callGame({ type: "standing" })
      .then((answer) => {
        if (live && answer.standing) setStrikes(answer.standing.strikes);
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [cost]);

  // Focus STAY, and let Escape close the box.
  useEffect(() => {
    stay.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onStay();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onStay]);

  const free = cost === "free";
  const message: MessageKey = free
    ? teammateLeft
      ? "leave.teammateLeft"
      : "leave.free"
    : cost === "points" && points === 0
      ? "leave.pointsBeginner"
      : TEXT[cost];

  return (
    <div className="dialog-backdrop" onClick={onStay}>
      <div
        className="dialog"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="leave-title"
        aria-describedby="leave-text"
        onClick={(event) => event.stopPropagation()}
      >
        <span className="dialog-icon" aria-hidden="true">
          <DoorIcon />
        </span>
        <h2 id="leave-title" className="panel-title !mb-0">
          <T k="leave.title" />
        </h2>
        <p id="leave-text" className="dialog-text">
          <T k={message} />
        </p>
        {cost === "strike" && strikes > 0 && (
          <p className="notice is-red !text-sm" role="status">
            <T k="ranked.strikeWarn" values={{ n: strikes }} />
            {strikes >= 2 && (
              <>
                {" "}
                <T k="leave.strikeMore" />
              </>
            )}
          </p>
        )}
        <div className="dialog-buttons">
          <button
            ref={stay}
            type="button"
            className="push push-sm push-idle"
            onClick={onStay}
          >
            <span className="push-cap !px-8 !text-xl">
              <ChunkyT k="leave.stay" />
            </span>
          </button>
          <button type="button" className="btn btn-dark" onClick={onLeave}>
            <DoorIcon /> <T k={free ? "leave.go" : "leave.anyway"} />
          </button>
        </div>
      </div>
    </div>
  );
}
