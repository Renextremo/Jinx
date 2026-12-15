"use client";

import { useEffect, useState } from "react";

/*
 * CountUp
 * -------
 * A number that rolls up from 0 to its value, then gives a little pop.
 * Used for the rewards at the end of a game.
 *
 *   <CountUp value={120} />          shows +120
 *   <CountUp value={-10} />          shows -10
 *
 * It uses requestAnimationFrame, the browser's "draw the next frame" timer,
 * so the counting is smooth. With low power mode or reduced motion the
 * number simply appears.
 */
const DURATION_MS = 900;

export default function CountUp({
  value,
  delay = 0,
  className = "",
}: {
  value: number;
  delay?: number; // wait this long before counting (to follow the card's entrance)
  className?: string;
}) {
  const [shown, setShown] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const calm =
      document.documentElement.dataset.lowPower === "true" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let start = 0;
    function step(time: number) {
      if (!start) start = time;
      const progress = calm
        ? 1
        : Math.min(1, (time - start - delay) / DURATION_MS);
      // Ease out: fast at first, slowing down at the end.
      const eased = 1 - (1 - Math.max(0, progress)) ** 3;
      setShown(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(step);
      else setDone(true);
    }
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [value, delay]);

  return (
    <span className={`count-up ${done ? "is-done" : ""} ${className}`}>
      {value >= 0 ? "+" : ""}
      {shown}
    </span>
  );
}
