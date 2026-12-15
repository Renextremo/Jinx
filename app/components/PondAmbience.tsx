"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { usePlayer } from "../lib/player";
import { startAmbience, stopAmbience } from "../lib/sound";

/*
 * PondAmbience
 * ------------
 * Plays the night pond's sounds (calm water and crickets) while you are on
 * the Casual or Ranked screens, and fades them out when you leave. It draws
 * nothing. The sounds themselves are made in app/lib/sound.ts.
 *
 * Browsers only allow sound after the player has clicked or tapped once.
 * If the page was opened directly (no click yet), the pond starts on the
 * first click or key press.
 */
const POND_PAGES = new Set(["casual", "ranked"]);

export default function PondAmbience() {
  const pathname = usePathname();
  const soundOn = usePlayer().settings.sound;
  const atPond = POND_PAGES.has(pathname.split("/")[1]);

  useEffect(() => {
    if (!atPond || !soundOn) {
      stopAmbience();
      return;
    }
    startAmbience();
    // In case the browser was still waiting for a first click.
    const kick = () => startAmbience();
    window.addEventListener("pointerdown", kick, { once: true });
    window.addEventListener("keydown", kick, { once: true });
    return () => {
      window.removeEventListener("pointerdown", kick);
      window.removeEventListener("keydown", kick);
      stopAmbience();
    };
  }, [atPond, soundOn]);

  return null;
}
