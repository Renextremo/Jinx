"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { useRouter } from "next/navigation";
import { rankFor } from "../../lib/catalog";
import { callGame } from "../../lib/game/client";
import type { Standing } from "../../lib/game/types";
import { startLoading } from "../../lib/nav";
import { usePlayer, useReady } from "../../lib/player";
import { FriendsIcon, RobotIcon } from "../Icons";
import RankBadge from "../RankBadge";
import T, { ChunkyT } from "../T";
import { clockText } from "./shared";

/*
 * RankedScreen
 * ------------
 * The Ranked page: your rank (a big card with a badge) and two ways to
 * play.
 *
 *   VS BOTS     starts right away. Your teammate is a sharp computer frog;
 *               the seven other teams are computer frogs as tough as your
 *               rank.
 *   VS PLAYERS  real people only, random teammates. The server starts a
 *               tournament as soon as 16 players are searching at once.
 *
 * Each button opens its own screen to find a match: /ranked/bots and
 * /ranked/players (see RankedSearch.tsx).
 */

export default function RankedScreen() {
  const save = usePlayer();
  const ready = useReady();
  const router = useRouter();

  // Strikes for leaving matches against people, and any timeout. Checked
  // once when the page opens, and again with every search.
  const [standing, setStanding] = useState<{
    value: Standing;
    at: number;
  } | null>(null);
  const [clock, setClock] = useState(0);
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
  const rankPercent = next
    ? ((save.rankPoints - rank.points) / (next.points - rank.points)) * 100
    : 100;

  return (
    <div className="ranked-layout">
      <div className="ranked-main">
        {/* ---- Your rank: a big card with the badge, bar and ladder ---- */}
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
              <span className="hint">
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
              <div className="bar-fill" style={{ width: `${rankPercent}%` }} />
            </div>

          </div>
        </section>

        {/* ---- Choose how to play ---- */}
        <div className="grid gap-6 md:grid-cols-2">
          <section className="panel hub-card ranked-play">
            <span className="hub-icon">
              <RobotIcon />
            </span>
            <h2 className="panel-title !mb-0">
              <T k="ranked.vsBots" />
            </h2>
            <p className="ranked-play-text">
              <T k="ranked.vsBotsHelp" />
            </p>
            <button
              type="button"
              className="push push-sm mt-auto"
              onClick={() => {
                startLoading();
                router.push("/ranked/bots");
              }}
            >
              <span className="push-cap !px-8 !text-2xl">
                <ChunkyT k="ranked.vsBotsButton" />
              </span>
            </button>
          </section>

          <section className="panel hub-card ranked-play">
            <span className="hub-icon hub-icon-yellow">
              <FriendsIcon />
            </span>
            <h2 className="panel-title !mb-0">
              <T k="ranked.vsPlayers" />
            </h2>
            <p className="ranked-play-text">
              <T k="ranked.vsPlayersHelp" />
            </p>
            {isBanned ? (
              <p className="notice is-red" role="status">
                <T k="ranked.banned" values={{ t: clockText(banLeft + 999) }} />
              </p>
            ) : (
              standing &&
              standing.value.strikes > 0 && (
                // Only shown once you actually have a strike.
                <p className="notice" role="status">
                  <T
                    k="ranked.strikeWarn"
                    values={{ n: standing.value.strikes }}
                  />
                </p>
              )
            )}
            <button
              disabled={isBanned}
              type="button"
              className="push push-sm mt-auto"
              onClick={() => {
                startLoading();
                router.push("/ranked/players");
              }}
            >
              <span className="push-cap !px-8 !text-2xl">
                <ChunkyT k="ranked.vsPlayersButton" />
              </span>
            </button>
          </section>
        </div>
      </div>

    </div>
  );
}
