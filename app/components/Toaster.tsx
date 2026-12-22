"use client";

import { useEffect, useState } from "react";
import { playSound } from "../lib/sound";
import { onToast } from "../lib/toast";
import type { Toast } from "../lib/toast";
import { FlyIcon, HatStarIcon, MissionScroll, TrophyIcon } from "./Icons";
import T from "./T";

/*
 * Toaster
 * -------
 * Shows the pop-up notices sent with toast() (see app/lib/toast.ts). Each
 * one slides in at the top, stays a few seconds, then slides away. It also
 * plays the little "coin" sound, and a click sound for every button press
 * anywhere in the game.
 *
 * It lives in app/layout.tsx so it works on every page.
 */

const SHOW_MS = 3800;

function GiftIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <g stroke="#12051f" strokeWidth="1.8" strokeLinejoin="round">
        <rect x="3" y="9" width="18" height="12" rx="2" fill="#8b3fd9" />
        <rect x="2" y="6.5" width="20" height="4" rx="1.5" fill="#a35cf0" />
        {/* The ribbon and bow: an ink line under the yellow, so they stand
            out on the yellow button. */}
        <path d="M12 6.5V21" strokeWidth="5.2" strokeLinecap="butt" />
        <path
          d="M12 6.5C9 2 5.5 3.5 7 6.5M12 6.5c3-4.5 6.5-3 5 0"
          fill="none"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path d="M12 7.4V20.1" stroke="#ffe14d" strokeWidth="2.6" />
        <path
          d="M12 6.5C9 2 5.5 3.5 7 6.5M12 6.5c3-4.5 6.5-3 5 0"
          fill="none"
          stroke="#ffe14d"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

export default function Toaster() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Listen for new toasts.
  useEffect(
    () =>
      onToast((next) => {
        playSound("coin");
        setToasts((list) => [...list, next].slice(-4));
        setTimeout(
          () => setToasts((list) => list.filter((item) => item.id !== next.id)),
          SHOW_MS,
        );
      }),
    [],
  );

  // A soft click for every button and link-button, everywhere.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target?.closest(
          "button:not(:disabled), .push, .btn, .menu-btn, .tab, .tile",
        )
      ) {
        playSound("click");
      }
    };
    document.addEventListener("click", onClick, { capture: true });
    return () =>
      document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return (
    <div className="toaster" aria-live="polite">
      {toasts.map((item) => (
        <div key={item.id} className="toast" role="status">
          <span className="toast-icon">
            {item.icon === "gift" ? (
              <GiftIcon className="size-9" />
            ) : item.icon === "mission" ? (
              <MissionScroll className="size-8" />
            ) : item.icon === "trophy" ? (
              <TrophyIcon className="size-8" />
            ) : item.icon === "fly" ? (
              <FlyIcon className="size-8" />
            ) : (
              <HatStarIcon className="size-8" />
            )}
          </span>
          <span className="min-w-0 flex-1">
            <strong className="toast-title">
              <T text={item.title} />
            </strong>
            {item.body && (
              <span className="toast-body">
                <T text={item.body} />
              </span>
            )}
          </span>
          {item.flies ? (
            <span className="toast-flies">
              +{item.flies} <FlyIcon className="size-6" />
            </span>
          ) : null}
        </div>
      ))}
    </div>
  );
}

export { GiftIcon };
