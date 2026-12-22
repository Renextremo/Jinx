"use client";

import { useLayoutEffect } from "react";

/*
 * round-screen.ts
 * ---------------
 * On a phone, a round is one locked screen: nothing scrolls, and everything
 * is sized to fit (see "Matches" in app/phone.css).
 *
 * The keyboard does NOT change any sizes: it just covers the bottom of the
 * round, so the frogs stay as big as they were. Only if it would cover the
 * box you are typing in does the whole round slide up, just far enough.
 *
 * CSS can't tell any of this by itself, so this measures it and writes it on
 * the <html> tag while a round is on:
 *
 *   --round-height   how tall the screen is without the keyboard
 *   --round-top      where the round starts: follows the phone when it moves
 *                    the page for the keyboard, minus the slide up
 *   --round-pan      only the first part of that, for the background
 *   data-round       "full", or "short" on a screen with very little height,
 *                    so extras can step aside
 */

/* The address bar changes the height by less than this, a keyboard by more. */
const KEYBOARD_MIN = 120;
/* Space kept between the typing box and the keyboard. */
const GAP = 16;

export function useRoundScreen() {
  useLayoutEffect(() => {
    const root = document.documentElement;
    const screen = window.visualViewport;
    const touch = window.matchMedia("(pointer: coarse)").matches;
    let width = 0;
    let full = 0; // the height without the keyboard
    let slide = 0;
    let settle: ReturnType<typeof setTimeout> | undefined;

    const typingIn = () => {
      const field = document.activeElement;
      return field instanceof HTMLInputElement ||
        field instanceof HTMLTextAreaElement
        ? field
        : null;
    };

    function measure() {
      clearTimeout(settle);
      // Zoomed in with two fingers: keep the layout as it is.
      if (screen && screen.scale > 1.01) return;
      const height = screen?.height ?? window.innerHeight;
      const pan = screen?.offsetTop ?? 0;

      // First time, or the phone was turned: start over. If the keyboard is
      // already open, the window itself still knows the whole height.
      if (window.innerWidth !== width) {
        width = window.innerWidth;
        full = touch ? Math.max(height, window.innerHeight) : height;
        slide = 0;
      }
      const keyboard = touch && full - height > KEYBOARD_MIN;
      if (!keyboard) {
        full = height;
        slide = 0;
      }

      const upright = width <= 640;
      root.style.setProperty("--round-height", `${full}px`);
      root.dataset.round = full < (upright ? 480 : 290) ? "short" : "full";

      if (keyboard) {
        const field = typingIn();
        const shell = field?.closest(".app-shell");
        if (field && shell) {
          const bottom =
            field.getBoundingClientRect().bottom -
            shell.getBoundingClientRect().top;
          slide = Math.max(0, bottom + GAP - height);
        } else if (!field) {
          // Nobody is typing: the keyboard is on its way out. If the height
          // is still this small in a moment, it was not a keyboard (two apps
          // sharing the screen), so fit the round into it.
          settle = setTimeout(() => {
            if (typingIn()) return;
            full = screen?.height ?? window.innerHeight;
            measure();
          }, 1000);
        }
      }
      root.style.setProperty("--round-top", `${pan - slide}px`);
      root.style.setProperty("--round-pan", `${pan}px`);
    }

    measure();
    screen?.addEventListener("resize", measure);
    screen?.addEventListener("scroll", measure);
    window.addEventListener("resize", measure);
    document.addEventListener("focusin", measure);
    return () => {
      clearTimeout(settle);
      screen?.removeEventListener("resize", measure);
      screen?.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
      document.removeEventListener("focusin", measure);
      root.style.removeProperty("--round-height");
      root.style.removeProperty("--round-top");
      root.style.removeProperty("--round-pan");
      delete root.dataset.round;
    };
  }, []);
}
