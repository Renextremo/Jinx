"use client";

import { useEffect, useLayoutEffect, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import {
  isDive,
  isLoading,
  notePage,
  onLoadingChange,
  startLoading,
  stopLoading,
} from "../lib/nav";
import T from "./T";

/*
 * NavLoader
 * ---------
 * A loading screen that covers the page while the game moves to the next
 * screen: just the dark sky, fading in. (Screen readers hear "Leaping in…".)
 *
 * It turns on in two ways:
 *   - clicking any link to another page of the game (noticed here, for
 *     every link at once)
 *   - code that changes the page itself calls startLoading() first (for
 *     example HOST, which makes a room and then opens it)
 *
 * It turns off once the new page's address is showing (the timing details
 * are in app/lib/nav.ts). It is placed once, in app/layout.tsx.
 */
export default function NavLoader() {
  const pathname = usePathname();
  const loading = useSyncExternalStore(onLoadingChange, isLoading, () => false);

  // Any click on a link to another page of the game starts the loader.
  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element).closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      if (link.target && link.target !== "_self") return;
      if (link.hasAttribute("download")) return;
      if (link.getAttribute("aria-disabled") === "true") return; // locked
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname) return; // same page
      if (isDive(location.pathname, url.pathname)) return; // the dive shows instead
      startLoading();
    }
    // Listening at the very start of the click ("capture"), because the
    // game's links cancel the browser's own page load and move the page
    // themselves. Home in the middle of a match asks "Leave the match?"
    // first instead, and that turns the loader back off (see match.ts).
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  // The new page is here: stop, and remember it (see notePage in nav.ts).
  useLayoutEffect(() => {
    stopLoading();
    notePage(pathname);
  }, [pathname]);

  if (!loading) return null;
  return (
    <div className="nav-loader" role="status" aria-live="polite">
      {/* No words on screen; screen readers still hear "Leaping in…". */}
      <span className="sr-only">
        <T k="nav.loading" />
      </span>
    </div>
  );
}
