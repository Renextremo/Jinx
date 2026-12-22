"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { askToLeave, exitRoom, useMatch } from "../lib/match";
import { isDive, previousPage, startLoading } from "../lib/nav";
import { usePlayer, useReady } from "../lib/player";
import type { MessageKey } from "../lib/messages";
import {
  BackIcon,
  FlyIcon,
  FriendsIcon,
  HomeIcon,
  ProfileIcon,
  SettingsIcon,
  ShopIcon,
} from "./Icons";
import DailyGift from "./DailyGift";
import Logo from "./Logo";
import Missions from "./Missions";
import T from "./T";

/*
 * TopBar
 * ------
 * The strip of buttons at the top of every page: Home and Back (when you
 * are not already home), Missions, your Flies, and the four menus. On the Casual and
 * Ranked screens and in rooms, a small JINX! logo sits in the middle.
 *
 * It is placed in app/layout.tsx, which is why it shows on every page.
 */

const MENUS: { href: string; label: MessageKey; Icon: typeof ProfileIcon }[] = [
  { href: "/profile", label: "nav.profile", Icon: ProfileIcon },
  { href: "/shop", label: "nav.shop", Icon: ShopIcon },
  { href: "/friends", label: "nav.friends", Icon: FriendsIcon },
  { href: "/settings", label: "nav.settings", Icon: SettingsIcon },
];

export default function TopBar() {
  // usePathname gives the address of the current page, like "/shop".
  const pathname = usePathname();
  const router = useRouter();
  const player = usePlayer();
  const ready = useReady();
  // In the middle of a match the menus are hidden, and Home asks first.
  const match = useMatch();
  const inMatch = match.cost !== null;
  const inRoom = pathname.startsWith("/room/");

  // When your Flies go up, the number pops and a "+N" floats away.
  // (This is React's "remember the last value" pattern: the state is
  // updated while drawing, only when the number actually changed.)
  const [wallet, setWallet] = useState<{
    flies: number | null;
    gain: number;
    bump: number;
  }>({
    flies: null,
    gain: 0,
    bump: 0,
  });
  if (ready && wallet.flies !== player.flies) {
    const gain = wallet.flies === null ? 0 : player.flies - wallet.flies;
    setWallet({
      flies: player.flies,
      gain,
      bump: gain > 0 ? wallet.bump + 1 : wallet.bump,
    });
  }

  function goBack() {
    // In a room's waiting room: leave it properly first.
    if (exitRoom(null)) return;
    // Opened this page straight from a link? Then "back" means Home,
    // instead of leaving the game.
    const to = previousPage() ?? "/";
    // Going from the pond back home plays the dive, not the loading screen.
    if (!isDive(pathname, to)) startLoading();
    if (previousPage()) router.back();
    else router.push("/");
  }

  return (
    <header className="topbar">
      {pathname !== "/" && (
        <div className="topbar-start">
          <Link
            href="/"
            className="menu-btn"
            onClick={(event) => {
              if (inMatch) {
                event.preventDefault(); // stay here and ask first
                askToLeave("/");
              } else if (exitRoom("/")) {
                event.preventDefault(); // the room leaves, then goes home
              }
            }}
          >
            <HomeIcon />
            <span className="menu-btn-label">
              <T k="nav.home" />
            </span>
          </Link>

          {/* Back to the previous screen. Hidden mid-match: Home already
              asks before you leave a match. */}
          {!inMatch && (
            <button type="button" className="menu-btn" onClick={goBack}>
              <BackIcon />
              <span className="menu-btn-label">
                <T k="nav.back" />
              </span>
            </button>
          )}

        </div>
      )}

      {/* A small JINX! logo (a link home). It is always here, and CSS shows
          it only on the Casual and Ranked screens and in rooms, using the page name that
          SkyTheme.tsx writes on the <html> tag (data-page). */}
      <Link href="/" className="topbar-logo" aria-label="JINX!">
        <Logo prefix="mini-logo" />
      </Link>

      <nav className="topbar-nav" aria-label="Menu">
        {/* Only appears when today's gift is waiting (and not mid-match). */}
        {!inMatch && <DailyGift />}
        {!inRoom && <Missions />}

        {/* Flies. Also a shortcut to the shop (but not mid-match). */}
        <Link
          href="/shop"
          className={`flies-pill ${inMatch ? "is-locked" : ""}`}
          tabIndex={inMatch ? -1 : undefined}
          aria-disabled={inMatch || undefined}
          onClick={(event) => inMatch && event.preventDefault()}
        >
          <FlyIcon />
          {/* Wait for the real save before showing a number. */}
          <span key={wallet.bump} className={wallet.bump ? "flies-bump" : ""}>
            {ready ? player.flies : ""}
          </span>
          {wallet.bump > 0 && wallet.gain > 0 && (
            <span
              key={`gain-${wallet.bump}`}
              className="flies-gain"
              aria-hidden="true"
            >
              +{wallet.gain}
            </span>
          )}
          <span className="sr-only">
            <T k="nav.flies" />
          </span>
        </Link>

        {/* The menus wait until the match is over. */}
        {!inMatch &&
          MENUS.map(({ href, label, Icon }) => (
            <Link
              key={href}
              href={href}
              className="menu-btn"
              // Marks the button for the page you are on (it turns yellow).
              aria-current={pathname === href ? "page" : undefined}
            >
              <Icon />
              <span className="menu-btn-label">
                <T k={label} />
              </span>
            </Link>
          ))}
      </nav>
    </header>
  );
}
