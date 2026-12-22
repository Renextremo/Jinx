"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { useRouter } from "next/navigation";
import { levelFor, rankFor, rankPlaceRewards } from "../../lib/catalog";
import { callGame } from "../../lib/game/client";
import type { Standing } from "../../lib/game/types";
import { startLoading } from "../../lib/nav";
import {
  beginnerBonus,
  boostRewards,
  player,
  usePlayer,
  useReady,
} from "../../lib/player";
import { FlyIcon, HatStarIcon, TrophyIcon } from "../Icons";
import { MESSAGES } from "../../lib/messages";
import RankBadge from "../RankBadge";
import T, { ChunkyT } from "../T";
import { clockText } from "./shared";
import RankResult from "./RankResult";

/*
 * RankedScreen
 * ------------
 * The Ranked page: your rank (a big card with a badge, how many points are
 * left to rank up) and one button, FIND MATCH. It opens the search screen
 * at /ranked/find (see RankedSearch.tsx). Who you end up playing with is up
 * to the server (see "Ranked matchmaking" in server.ts).
 */

export default function RankedScreen() {
  const save = usePlayer();
  const ready = useReady();
  const router = useRouter();
  // Testing tool: the rank box from the results screen, shown after adding
  // points, so the rank-up animation can be watched without a match.
  const [test, setTest] = useState<{
    points: number;
    change: number;
    play: number;
  } | null>(null);
  const addPoints = (amount: number) => {
    const { before, after } = player.addRankPoints(amount);
    setTest((old) => ({
      points: after,
      change: after - before,
      play: (old?.play ?? 0) + 1,
    }));
  };

  // Any timeout for leaving matches. Checked
  // once when the page opens, and again with every search.
  const [standing, setStanding] = useState<{
    value: Standing;
    at: number;
  } | null>(null);
  const [clock, setClock] = useState(0);
  // The "!" box: what you earn at your rank.
  const [info, setInfo] = useState(false);
  useEffect(() => {
    if (!info) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setInfo(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [info]);
  useEffect(() => {
    callGame({ type: "standing" })
      .then((answer) => {
        if (answer.standing)
          setStanding({ value: answer.standing, at: Date.now() });
      })
      .catch(() => {});
  }, []);
  const banned = !!standing && standing.value.banMsLeft > 0;
  useEffect(() => {
    if (!banned) return;
    const timer = setInterval(() => setClock(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [banned]);
  const banLeft = standing
    ? Math.max(0, standing.value.banMsLeft - Math.max(0, clock - standing.at))
    : 0;
  const isBanned = banned && banLeft > 0;

  if (!ready) return <div className="panel min-h-96" aria-busy="true" />;

  const { rank, next } = rankFor(save.rankPoints);
  // What each place pays you right now: your rank's rewards, with the
  // beginner bonus on top, the same way the results screen adds them up.
  const beginner = beginnerBonus(levelFor(save.xp).level);
  const payFor = (place: number) =>
    boostRewards(rankPlaceRewards(place, save.rankPoints), beginner);
  const rankPercent = next
    ? ((save.rankPoints - rank.points) / (next.points - rank.points)) * 100
    : 100;

  return (
    <div className="ranked-layout">
      <div className="ranked-main">
        {/* ---- Your rank: a big card with the badge, bar and ladder ----
            The "!" sits outside the card (which clips what it holds), so it
            can stick out over the card's top-right corner. */}
        <div className="rank-card-wrap">
          <button
            type="button"
            className="rank-info-btn"
            aria-label={MESSAGES["ranked.infoOpen"][save.settings.language]}
            onClick={() => setInfo(true)}
          >
            !
          </button>
          <section
            className="panel rank-card"
            style={{ "--rank": rank.color } as CSSProperties}
          >
            <RankBadge rank={rank} />
            <div className="rank-card-info">
              <span className="rank-card-label">
                <T k="ranked.yourRank" />
              </span>
              <h2 className="rank-card-name">
                <T text={rank.name} />
              </h2>

              <div className="rank-card-points">
                <span>
                  <strong>{save.rankPoints}</strong> <T k="ranked.points" />
                </span>
                <span className="rank-card-left">
                  {next ? (
                    <T
                      k="ranked.toRankUp"
                      values={{ n: next.points - save.rankPoints }}
                    />
                  ) : (
                    <T k="profile.rankTop" />
                  )}
                </span>
              </div>
              <div
                className="bar rank-bar w-full"
                role="progressbar"
                aria-valuenow={Math.round(rankPercent)}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="bar-fill"
                  style={{ width: `${rankPercent}%` }}
                />
              </div>
            </div>
          </section>
        </div>

        {/* ---- Play ---- */}
        <div className="grid">
          {/* The tournament: its title and rules, under your rank. Your
              strikes are only shown when you're about to leave a match
              (see LeaveDialog.tsx). */}
          <section className="panel ranked-play">
            <div className="ranked-play-info">
              <h2 className="panel-title !mb-0">
                <T k="ranked.findTitle" />
              </h2>
              <p className="ranked-play-text">
                <T k="ranked.findHelp" />
              </p>
              {isBanned && (
                <p className="notice is-red" role="status">
                  <T
                    k="ranked.banned"
                    values={{ t: clockText(banLeft + 999) }}
                  />
                </p>
              )}
            </div>
          </section>
        </div>

        {/* ---- FIND MATCH: big, under everything ---- */}
        <div className="ranked-find-row">
          <button
            disabled={isBanned}
            type="button"
            className="push ranked-find"
            onClick={() => {
              startLoading();
              router.push("/ranked/find");
            }}
          >
            <span className="push-cap">
              <ChunkyT k="ranked.find" />
            </span>
          </button>
        </div>
      </div>

      {/* ---- Testing tools (temporary: take out before launch) ----
          Off to the side of the page, out of the way. */}
      <section className="panel dev-tools ranked-dev">
        <h2 className="panel-title !mb-0">Testing tools</h2>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            className="btn btn-dark"
            onClick={() => addPoints(50)}
          >
            +50 points
          </button>
          <button
            type="button"
            className="btn"
            disabled={!next}
            // Exactly enough to reach the next rank, plus 30 over.
            onClick={() =>
              next && addPoints(next.points - save.rankPoints + 30)
            }
          >
            Rank up
          </button>
          {/* Clears your strikes and any timeout from leaving matches. */}
          <button
            type="button"
            className="btn btn-dark"
            onClick={() =>
              callGame({ type: "devClearBan" })
                .then((answer) => {
                  if (answer.standing)
                    setStanding({ value: answer.standing, at: Date.now() });
                })
                .catch(() => {})
            }
          >
            Clear timeout
          </button>
        </div>
      </section>

      {info && (
        <div className="dialog-backdrop" onClick={() => setInfo(false)}>
          <div
            className="dialog rank-info"
            role="dialog"
            aria-modal="true"
            aria-labelledby="rank-info-title"
            style={{ "--rank": rank.color } as CSSProperties}
            onClick={(event) => event.stopPropagation()}
          >
            <h2 id="rank-info-title" className="panel-title !mb-0">
              <T k="ranked.infoTitle" />
            </h2>
            <div className="rank-info-table">
              <div className="rank-info-head" aria-hidden="true">
                <span>
                  <T k="ranked.infoPlace" />
                </span>
                <TrophyIcon />
                <FlyIcon />
                <HatStarIcon />
              </div>
              {[1, 2, 3, 0].map((place) => {
                const pay = payFor(place);
                return (
                  <div key={place} className={`rank-info-row place-${place}`}>
                    <span className="rank-info-place">
                      {place === 0 ? (
                        <T k="ranked.infoPlaceOther" />
                      ) : (
                        <T k={`ranked.infoPlace${place as 1 | 2 | 3}`} />
                      )}
                    </span>
                    <b
                      className={
                        pay.rankPoints < 0
                          ? "is-loss"
                          : pay.rankPoints > 0
                            ? "is-gain"
                            : undefined
                      }
                    >
                      {pay.rankPoints > 0 ? "+" : ""}
                      {pay.rankPoints}
                    </b>
                    <b>+{pay.flies}</b>
                    <b>+{pay.xp}</b>
                  </div>
                );
              })}
            </div>
            <div className="dialog-buttons">
              <button
                type="button"
                className="push push-sm"
                autoFocus
                onClick={() => setInfo(false)}
              >
                <span className="push-cap !px-8 !text-xl">
                  <ChunkyT k="ranked.infoClose" />
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {test && (
        <div className="dev-rankup" role="dialog" aria-label="Rank points test">
          <div className="dev-rankup-box">
            <RankResult
              key={test.play}
              points={test.points}
              change={test.change}
            />
            <button
              type="button"
              className="btn btn-yellow"
              onClick={() => setTest(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
