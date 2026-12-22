"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { callGame, profileOf } from "../../lib/game/client";
import type { QueueView } from "../../lib/game/types";
import { usePlayer, useReady } from "../../lib/player";
import { forgetCurrentPage, startLoading } from "../../lib/nav";
import T from "../T";
import { clockText } from "./shared";

/*
 * RankedSearch
 * ------------
 * The "Finding a match…" screen, at /ranked/find. Opening the page starts
 * the search; leaving it (Cancel, Back, Home) stops it. How long it takes
 * is up to the server (see "Ranked matchmaking" in server.ts).
 *
 * The page checks in with the server every 800 ms. Once the server has
 * made a tournament, it shows "Match found!" for a moment and opens it.
 */
export default function RankedSearch() {
  const save = usePlayer();
  const ready = useReady();
  const router = useRouter();
  const [queue, setQueue] = useState<QueueView | null>(null);
  const [banned, setBanned] = useState<number | null>(null); // ms left

  // The profile is read through a ref so the search does not restart when
  // the save changes.
  const profile = useRef(profileOf(save));
  useEffect(() => {
    profile.current = profileOf(save);
  }, [save]);

  useEffect(() => {
    if (!ready) return;
    let cancelled = false;
    let found = false;
    let timer: ReturnType<typeof setTimeout>;

    async function check() {
      try {
        const answer = await callGame({
          type: "queue",
          profile: profile.current,
        });
        if (cancelled || !answer.queue) return;
        if (answer.queue.standing.banMsLeft > 0) {
          // Timed out for leaving matches: stop searching.
          setBanned(answer.queue.standing.banMsLeft);
          callGame({ type: "unqueue" }).catch(() => {});
          return;
        }
        setQueue(answer.queue);
        if (answer.queue.roomCode) {
          found = true;
          // Give the "Match found!" moment a beat before opening the game.
          // "replace" so Back from the game skips this search screen.
          const code = answer.queue.roomCode;
          timer = setTimeout(() => {
            startLoading();
            forgetCurrentPage();
            router.replace(`/room/${code}`);
          }, 1300);
          return;
        }
      } catch {
        // A hiccup: just try again.
      }
      if (!cancelled) timer = setTimeout(check, 800);
    }

    check();
    return () => {
      // Leaving this screen before a match was found stops the search.
      cancelled = true;
      clearTimeout(timer);
      if (!found) callGame({ type: "unqueue" }).catch(() => {});
    };
  }, [ready, router]);

  const needed = queue?.needed ?? 16;
  const foundCount = queue?.roomCode ? needed : (queue?.found ?? 1);
  const waited = queue?.waitedMs ?? 0;

  return (
    <section className="flex flex-col items-center">
      <div className="panel search-screen flex w-full max-w-lg flex-col items-center gap-5 text-center">
        {banned !== null ? (
          <p className="notice is-red" role="status">
            <T k="ranked.banned" values={{ t: clockText(banned + 999) }} />
          </p>
        ) : (
          <>
            {/* A ring of 16 dots that light up as frogs are found. */}
            <div
              className="search-ring"
              role="img"
              aria-label={`${foundCount} / ${needed}`}
            >
              {Array.from({ length: needed }, (_, i) => (
                <i
                  key={i}
                  className={i < foundCount ? "is-found" : ""}
                  style={
                    { "--angle": `${(360 / needed) * i}deg` } as CSSProperties
                  }
                />
              ))}
              <span className="search-count">
                {foundCount}/{needed}
              </span>
            </div>

            <p className="panel-title !mb-0" aria-live="polite">
              <T k={queue?.roomCode ? "ranked.matched" : "ranked.searching"} />
            </p>

            {!queue?.roomCode && (
              <p className="hint">
                <T
                  k="ranked.playersSearching"
                  values={{ n: queue?.searching ?? 1, max: needed }}
                />
                {" · "}
                {clockText(waited)}
              </p>
            )}
          </>
        )}

        {!queue?.roomCode && (
          <div className="flex flex-wrap justify-center gap-3">
            {/* Going back to the Ranked page stops the search. */}
            <Link href="/ranked" className="btn btn-dark">
              <T k={banned !== null ? "nav.back" : "ranked.cancel"} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
