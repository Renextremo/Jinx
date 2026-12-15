"use client";

import { useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/*
 * SkyTheme
 * --------
 * Writes what kind of page this is onto the <html> tag, so CSS can set the
 * scene. It draws nothing itself.
 *
 *   data-page  which part of the game: "home", "casual", "ranked", "room"...
 *              On "casual" and "ranked" the night pond (PondScene.tsx) is in
 *              view; the top bar's small logo also uses this.
 *   data-sky   ranked games tint the sky red (RoomScreen.tsx sets that one).
 *              Casual rooms show the night pond, like the Casual screen.
 *              Every other page has the plain purple sky.
 *   data-dive  set for a moment when you go from the home screen down to the
 *              pond ("down") or from the pond back up home ("up"), so CSS
 *              plays the dive. See .pond-scene in extras.css.
 *
 * The little early script in app/layout.tsx sets data-page before the first
 * paint, so a page opened directly shows the right scene at once.
 */
const POND_PAGES = new Set(["casual", "ranked"]);
const DIVE_MS = 1300; // the dive, plus the page rising in

export default function SkyTheme() {
  const pathname = usePathname();
  const previous = useRef<string | null>(null);

  // useLayoutEffect runs before the new screen is drawn, so the scene
  // changes at the same moment as the page.
  useLayoutEffect(() => {
    const root = document.documentElement;
    // The match layout editor shows a match, so it looks like a room.
    const page = pathname.startsWith("/dev/match-layout")
      ? "room"
      : pathname.split("/")[1] || "home";
    const before = previous.current;
    previous.current = page;

    // Home <-> pond: dive down or fly back up.
    let dive: "down" | "up" | null = null;
    if (before === "home" && POND_PAGES.has(page)) dive = "down";
    if (before && POND_PAGES.has(before) && page === "home") dive = "up";
    let timer: ReturnType<typeof setTimeout> | undefined;
    if (dive) {
      root.dataset.dive = dive;
      timer = setTimeout(() => delete root.dataset.dive, DIVE_MS);
    } else {
      delete root.dataset.dive;
    }

    root.dataset.page = page;
    // Inside a room the room picks its own sky color (see RoomScreen.tsx).
    if (page !== "room") delete root.dataset.sky;
    return () => clearTimeout(timer);
  }, [pathname]);

  return null;
}
