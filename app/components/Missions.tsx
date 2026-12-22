"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { missionsFor, progressOn, unclaimed } from "../lib/missions";
import { player, today, usePlayer, useReady, useText } from "../lib/player";
import { FlyIcon, MissionScroll } from "./Icons";
import T, { ChunkyT } from "./T";

/*
 * Missions
 * --------
 * The Missions button in the top bar. It opens a box in the middle of the
 * screen, over a darkened page, with today's three missions, how far along
 * you are, and how long until new ones come. A red number on the button says
 * how many rewards are waiting.
 *
 * TopBar.tsx decides where it shows: everywhere except in rooms (made or
 * joined). The missions themselves are in app/lib/missions.ts.
 */
export default function Missions() {
  const save = usePlayer();
  const ready = useReady();
  const [open, setOpen] = useState(false);
  const waiting = ready ? unclaimed(progressOn(save, today())).length : 0;

  return (
    <>
      <button
        type="button"
        className="menu-btn missions-btn"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <MissionScroll className="missions-scroll" />
        {/* No name under it, just the scroll. This is for screen readers. */}
        <span className="sr-only">
          <T k="nav.missions" />
        </span>
        {waiting > 0 && <span className="missions-count">{waiting}</span>}
      </button>
      {/* The box goes straight into the page's body, so nothing covers it. */}
      {open &&
        createPortal(
          <MissionsBox
            onClose={() => {
              setOpen(false);
              // Mid-round: back to typing without clicking the word box.
              document
                .getElementById("word-box")
                ?.focus({ preventScroll: true });
            }}
          />,
          document.body,
        )}
    </>
  );
}

function MissionsBox({ onClose }: { onClose: () => void }) {
  const save = usePlayer();
  const t = useText();
  const close = useRef<HTMLButtonElement>(null);

  // Ticks every second for the countdown. At midnight the new missions show
  // up by themselves.
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Focus the close button, and let Escape close the box.
  const onCloseNow = useRef(onClose);
  useEffect(() => {
    onCloseNow.current = onClose;
  });
  useEffect(() => {
    close.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCloseNow.current();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const day = today();
  const progress = progressOn(save, day);

  return (
    <div className="dialog-backdrop missions-backdrop" onClick={onClose}>
      <div
        className="dialog missions"
        role="dialog"
        aria-modal="true"
        aria-labelledby="missions-title"
        onClick={(event) => event.stopPropagation()}
      >
        {/* The box is a big copy of the scroll on the button: parchment
            rolled on two wooden rods, with a red wax seal. */}
        <span className="scroll-rod is-top" aria-hidden="true" />
        <span className="scroll-rod is-bottom" aria-hidden="true" />
        <WaxSeal />
        <button
          ref={close}
          type="button"
          className="player-card-close"
          onClick={onClose}
          aria-label={t("missions.close")}
        >
          ×
        </button>

        <h2 id="missions-title" className="missions-title">
          <ChunkyT k="missions.title" />
        </h2>
        <p className="missions-timer">
          <T k="missions.refresh" /> <b>{untilMidnight(now)}</b>
        </p>

        <ul className="missions-list">
          {missionsFor(day).map((mission) => {
            const have = Math.min(progress.have[mission.id] ?? 0, mission.need);
            const claimed = progress.claimed.includes(mission.id);
            const done = have >= mission.need;
            return (
              <li
                key={mission.id}
                className={`mission ${claimed ? "is-claimed" : done ? "is-done" : ""}`}
              >
                <div className="mission-info">
                  <span className="mission-text">
                    <T text={mission.text} />
                  </span>
                  <span className="mission-progress">
                    <span className="bar">
                      {have > 0 && (
                        <span
                          className="bar-fill block"
                          style={{ width: `${(have / mission.need) * 100}%` }}
                        />
                      )}
                    </span>
                    <span>
                      {have}/{mission.need}
                    </span>
                  </span>
                </div>
                {claimed ? (
                  <span className="mission-check">
                    <InkCheck />
                    <span className="sr-only">
                      <T k="achievement.done" />
                    </span>
                  </span>
                ) : done ? (
                  <button
                    type="button"
                    className="btn mission-claim"
                    onClick={() => player.claimMission(mission.id)}
                  >
                    <FlyIcon /> <T k="missions.claim" />
                  </button>
                ) : (
                  <span className="mission-reward">
                    <FlyIcon /> +{mission.reward}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

/* A check mark written on the scroll with a quill: brown ink, no outline,
   a little thicker where the pen pressed down. */
function InkCheck() {
  return (
    <svg viewBox="0 0 32 32" fill="#5a2c10" aria-hidden="true">
      <path d="M3.6 17.4c1.1-1 2.4-1 3.3-.2 1.6 1.4 3 3.3 4.3 5.4C14.9 14.8 20.2 8.5 27.8 3.9c.8-.5 1.6.4 1 1.1-6.4 6.3-11.4 13.2-15.2 21.6-.7 1.5-2.6 1.6-3.4.2-1.6-2.9-3.6-5.4-6.2-7.6-.6-.5-.7-1.3-.4-1.8Z" />
    </svg>
  );
}

/* The red wax seal at the bottom corner of the scroll. */
function WaxSeal() {
  return (
    <svg
      viewBox="53 55 22 22"
      className="missions-seal"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M61 57.2c2.4-1.2 4.2.6 5.7 1.6 1.8.5 4.2.7 4.5 3.2.2 1.9 1.9 3.3 1.2 5.4-.6 1.8-.6 3.8-2.6 4.7-1.7.7-2.7 2.8-4.9 2.5-1.9-.3-3.7.7-5.3-.6-1.5-1.1-3.6-1.5-4.1-3.6-.4-1.9-1.8-3.4-1-5.3.7-1.7.5-3.9 2.5-4.8 1.5-.6 2.3-2.5 4-3.1Z"
        fill="#d1283a"
        stroke="var(--color-jinx-ink)"
        strokeWidth="1.6"
      />
      <path
        d="M58.6 62.2c1-1.5 2.7-2.3 4.6-2.2"
        stroke="#ff8f8f"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M63.5 61.9l1.3 2.8 3 .3-2.3 2 .7 3-2.7-1.6-2.7 1.6.7-3-2.3-2 3-.3Z"
        fill="#7d0f20"
      />
    </svg>
  );
}

/* "5:04:09" until the day changes (in the player's own time zone). */
function untilMidnight(now: number) {
  const next = new Date(now);
  next.setHours(24, 0, 0, 0);
  const seconds = Math.max(0, Math.ceil((next.getTime() - now) / 1000));
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${Math.floor(seconds / 3600)}:${pad(Math.floor(seconds / 60) % 60)}:${pad(seconds % 60)}`;
}
