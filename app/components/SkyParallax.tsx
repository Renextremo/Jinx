"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/*
 * SkyParallax
 * -----------
 * Makes the star layers drift slightly when the mouse moves, so near stars
 * move more than far ones (this effect is called "parallax"). Only on the
 * title screen: everywhere else the stars stay where they are.
 *
 * It draws nothing itself. It watches the mouse and slides the three star
 * layers directly. (Moving the layers themselves, rather than changing a
 * setting on the whole sky, means the browser does not have to re-check
 * every one of the stars on each mouse movement.)
 *
 * "use client" at the top means this code runs in the browser. It has to,
 * because the mouse only exists there.
 */
export default function SkyParallax() {
  const onTitleScreen = usePathname() === "/";
  // Where the stars are now, kept so they do not jump when you come back.
  const drift = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!onTitleScreen) return;
    const sky = document.getElementById("sky");
    if (!sky) return;
    const layers = Array.from(
      sky.querySelectorAll<HTMLElement>(".sky-layer"),
    ).map((element) => ({
      element,
      depth: Number(element.dataset.depth) || 0,
    }));

    // Skip the effect on touch screens and for people who ask for less motion.
    const hasMouse = window.matchMedia("(pointer: fine)").matches;
    const wantsLessMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!hasMouse || wantsLessMotion) return;

    const now = drift.current;
    let targetX = now.x;
    let targetY = now.y;
    let frame = 0;

    // Each frame, move 6% of the way toward the mouse. This makes the drift
    // smooth instead of jumpy. Stop looping once we have arrived.
    const step = () => {
      now.x += (targetX - now.x) * 0.06;
      now.y += (targetY - now.y) * 0.06;
      for (const { element, depth } of layers) {
        element.style.transform = `translate3d(${(-now.x * depth).toFixed(2)}px, ${(-now.y * depth).toFixed(2)}px, 0)`;
      }

      const stillMoving =
        Math.abs(targetX - now.x) > 0.001 ||
        Math.abs(targetY - now.y) > 0.001;
      frame = stillMoving ? requestAnimationFrame(step) : 0;
    };

    const onMove = (event: PointerEvent) => {
      if (document.documentElement.dataset.lowPower === "true") return;
      targetX = (event.clientX / window.innerWidth) * 2 - 1;
      targetY = (event.clientY / window.innerHeight) * 2 - 1;
      if (!frame) frame = requestAnimationFrame(step);
    };

    window.addEventListener("pointermove", onMove, { passive: true });

    // Clean up when the component is removed.
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [onTitleScreen]);

  return null;
}
