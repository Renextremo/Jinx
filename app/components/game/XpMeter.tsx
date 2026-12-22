"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { fliesForReaching, levelFor } from "../../lib/catalog";
import { playSound } from "../../lib/sound";
import { FlyIcon, HatStarIcon } from "../Icons";
import T from "../T";

/*
 * XpMeter
 * -------
 * The XP celebration at the end of a game.
 *
 *   1. Glowing orbs fly up out of the rewards and into the XP bar.
 *   2. The bar fills, with a shine running along it, while the numbers
 *      tick up.
 *   3. If the bar reaches the end, it flashes: LEVEL UP! Stars burst out,
 *      the level badge flips to the new number, the Flies for the new level
 *      pop up, and the bar starts filling again from empty.
 *   4. It can level up more than once if you earned a lot.
 *
 * The whole thing is driven by one number, the XP shown right now, which
 * requestAnimationFrame moves from where you started to where you ended up.
 * Everything else (level, how full the bar is) is worked out from it.
 */

const START_DELAY_MS = 900; // let the reward cards pop in first
const FILL_MS = 1500; // time to fill a whole level's bar
const LEVEL_PAUSE_MS = 1100; // time to enjoy a level up
const ORBS = 12;

type Props = {
  startXp: number; // your XP before this game
  gainedXp: number; // XP this game gave you
};

export default function XpMeter({ startXp, gainedXp }: Props) {
  const endXp = startXp + Math.max(0, gainedXp);
  const [shown, setShown] = useState(startXp);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    // Break the climb into pieces, one per level: fill to the end of the
    // level, pause for the celebration, carry on in the next level.
    const pieces: { from: number; to: number; ms: number; pause: number }[] =
      [];
    let xp = startXp;
    while (xp < endXp) {
      const { xpIntoLevel, xpNeeded } = levelFor(xp);
      const levelEnd = xp - xpIntoLevel + xpNeeded;
      const to = Math.min(endXp, levelEnd);
      pieces.push({
        from: xp,
        to,
        ms: Math.max(450, ((to - xp) / xpNeeded) * FILL_MS),
        pause: to === levelEnd ? LEVEL_PAUSE_MS : 0,
      });
      xp = to;
    }

    const calm =
      document.documentElement.dataset.lowPower === "true" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let start = 0;
    function step(time: number) {
      if (!start) start = time;
      let elapsed = calm ? Infinity : time - start - START_DELAY_MS;
      let value = startXp;
      for (const piece of pieces) {
        if (elapsed <= 0) break;
        const progress = Math.min(1, elapsed / piece.ms);
        // Ease out: quick at first, settling at the end.
        value =
          piece.from + (piece.to - piece.from) * (1 - (1 - progress) ** 2.4);
        elapsed -= piece.ms + piece.pause;
      }
      setShown(Math.round(value));
      if (elapsed > 0 || pieces.length === 0) setFinished(true);
      else frame = requestAnimationFrame(step);
    }
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [startXp, endXp]);

  const startLevel = levelFor(startXp).level;
  const { level, xpIntoLevel, xpNeeded } = levelFor(shown);
  const levelsGained = level - startLevel;
  const percent = (xpIntoLevel / xpNeeded) * 100;
  const filling = shown > startXp && !finished;

  // Sounds: a sparkle as the bar starts filling, a fanfare for each level.
  useEffect(() => {
    if (levelsGained > 0) playSound("win");
  }, [levelsGained]);
  useEffect(() => {
    if (filling) playSound("coin");
  }, [filling]);

  return (
    <div className={`xp-meter ${filling ? "is-filling" : ""}`}>
      {/* The level badge. Its key changes on a level up, so it replays its flip. */}
      <div
        key={level}
        className={`xp-badge ${levelsGained > 0 ? "is-up" : ""}`}
      >
        <HatStarIcon className="xp-badge-star" />
        <span className="xp-badge-label">
          <T k="result.levelShort" />
        </span>
        <span className={`xp-badge-number ${level >= 10 ? "is-long" : ""}`}>
          {level}
        </span>
      </div>

      <div className="xp-track-wrap">
        <div className="xp-numbers">
          <span className="xp-gain">+{shown - startXp} XP</span>
          <span>
            {xpIntoLevel} / {xpNeeded}
          </span>
        </div>

        <div className="xp-track">
          {/* key={level}: a new, empty bar for each new level. */}
          <div key={level} className="xp-fill" style={{ width: `${percent}%` }}>
            <span className="xp-shine" />
          </div>
          {levelsGained > 0 && (
            <span key={`flash-${level}`} className="xp-flash" />
          )}
        </div>

        {/* Orbs flying in from the rewards above. */}
        {!finished && (
          <div className="xp-orbs" aria-hidden="true">
            {Array.from({ length: ORBS }, (_, i) => (
              <i
                key={i}
                style={
                  {
                    "--from-x": `${((i * 37) % 100) - 50}px`,
                    "--to": `${Math.max(4, (levelFor(startXp).xpIntoLevel / levelFor(startXp).xpNeeded) * 100)}%`,
                    "--delay": `${START_DELAY_MS / 1000 - 0.5 + i * 0.09}s`,
                    "--size": `${8 + (i % 3) * 4}px`,
                  } as CSSProperties
                }
              />
            ))}
          </div>
        )}
      </div>

      {/* LEVEL UP! with a ring of stars and the Flies the new level gives. */}
      {levelsGained > 0 && (
        <div key={`up-${level}`} className="level-up" role="status">
          <div className="level-up-stars" aria-hidden="true">
            {Array.from({ length: 10 }, (_, i) => (
              <i
                key={i}
                style={{ "--angle": `${i * 36}deg` } as CSSProperties}
              />
            ))}
          </div>
          <span className="level-up-word">
            <T k="result.levelUp" />
          </span>
          <span className="level-up-flies">
            +{fliesForReaching(level)} <FlyIcon />
          </span>
        </div>
      )}
    </div>
  );
}
