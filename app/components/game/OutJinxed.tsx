"use client";

import { useEffect } from "react";
import type { MessageKey } from "../../lib/messages";
import { playSound } from "../../lib/sound";
import T, { ChunkyT } from "../T";

/*
 * OutJinxed
 * ---------
 * Slams down over the results (see Tally.tsx) when the other team made more
 * Jinxes than yours: the screen behind dims, and a huge
 * red "OUT-JINXED!" lands with the reason in small letters under it.
 *
 * The Results page follows by itself, with your rewards and the buttons to
 * watch the rest, play again or leave.
 */
export default function OutJinxed({ reason }: { reason: MessageKey }) {
  useEffect(() => {
    playSound("lose");
  }, []);

  return (
    <div className="out-jinxed" role="alert">
      <div className="out-jinxed-slam">
        <h2 className="out-jinxed-title">
          <ChunkyT k="game.outJinxed" />
        </h2>
        <p className="out-jinxed-sub">
          <T k={reason} />
        </p>
      </div>
    </div>
  );
}
