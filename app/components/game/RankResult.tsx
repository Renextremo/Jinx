"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { RANKS, rankFor, type Rank } from "../../lib/catalog";
import { TrophyIcon } from "../Icons";
import T, { ChunkyT } from "../T";
import CountUp from "../CountUp";
import RankBadge from "../RankBadge";

/*
 * RankResult
 * ----------
 * The "Your rank" box at the end of a ranked game: your rank, the points
 * this game won or lost you, and a bar toward the next rank.
 *
 * When the points take you up a rank, it plays the rank-up:
 *
 *   1. fill     the bar fills up to the end of your old rank
 *   2. charge   the old badge shakes and glows, gathering power
 *   3. burst    a flash and a burst of sparkles; the new badge pops in and
 *               the parts this rank adds grow in (legs and eyes when the
 *               tadpole becomes a frog, the crown and cape for the king).
 *               "RANK UP!" pops up beside it, over the rank name.
 *   4. settle   the bar starts again at the new rank and fills to your
 *               points
 *
 * The styles are in extras.css (".rank-result", ".rankup-").
 */

/* When each step starts, in milliseconds after the box appears. */
const STEPS = { fill: 650, charge: 1600, burst: 2350, settle: 2900 } as const;
type Step = "start" | keyof typeof STEPS;

/* How full the bar is at a number of points, within one rank. */
function fillIn(rank: Rank, points: number) {
  const next = RANKS[RANKS.indexOf(rank) + 1];
  if (!next) return 100;
  const share = ((points - rank.points) / (next.points - rank.points)) * 100;
  return Math.max(0, Math.min(100, share));
}

/* The sparkles of the burst: evenly round, alternating long and short. */
const SPARKS = Array.from({ length: 14 }, (_, i) => ({
  angle: `${(360 / 14) * i}deg`,
  dist: i % 2 ? "4.6rem" : "6.4rem",
  size: i % 2 ? "12px" : "18px",
  color: ["#fff7c2", "#ffd84a", "#ffffff"][i % 3],
}));

export default function RankResult({
  points,
  change,
  slow = 1,
}: {
  points: number;
  change: number;
  slow?: number; // the preview page can play it in slow motion
}) {
  const before = points - change;
  const { rank, next } = rankFor(points);
  const old = rankFor(before).rank;
  const rankedUp = RANKS.indexOf(rank) > RANKS.indexOf(old);
  // Every rank has its own drawing, so ranking up always grows something.
  const newStage = rankedUp;

  const [step, setStep] = useState<Step>(rankedUp ? "start" : "settle");
  useEffect(() => {
    if (!rankedUp) return;
    // Straight to the end for people who asked for less motion.
    const calm =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.dataset.lowPower === "true";
    if (calm) {
      const timer = window.setTimeout(() => setStep("settle"), 0);
      return () => window.clearTimeout(timer);
    }
    const timers = (Object.keys(STEPS) as (keyof typeof STEPS)[]).map((name) =>
      window.setTimeout(() => setStep(name), STEPS[name] * slow),
    );
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [rankedUp, slow]);

  // Until the burst, everything shows the old rank.
  const reached = !rankedUp || step === "burst" || step === "settle";
  const shown = reached ? rank : old;

  // The points line follows along: your old points, then exactly the points
  // the new rank needs (0 left) as the bar fills, then your new total.
  let shownPoints = points;
  if (rankedUp && step === "start") shownPoints = before;
  else if (rankedUp && !reached) shownPoints = rank.points;
  const goal = reached ? next : rank;

  // The bar: in the old rank it goes from your old points to full; in the
  // new rank it starts empty and fills to your points.
  let width = fillIn(rank, points);
  if (rankedUp) {
    if (step === "start") width = fillIn(old, before);
    else if (step === "fill" || step === "charge") width = 100;
    else if (step === "burst") width = 0;
  }

  return (
    <section
      className={`panel rank-result ${rankedUp ? "is-rankup" : ""} is-${step}`}
      style={{ "--rank": shown.color } as CSSProperties}
    >
      <h2 className="panel-title">
        <T k="ranked.yourRank" />
      </h2>
      <div className="rank-result-now">
        <div className="rankup-stage">
          <RankBadge
            key={shown.id}
            rank={shown}
            growing={
              rankedUp && reached ? (newStage ? "stage" : "color") : undefined
            }
          />
          {rankedUp && step === "burst" && (
            <>
              <span className="rankup-flash" aria-hidden="true" />
              <span className="burst" aria-hidden="true">
                {SPARKS.map((spark, i) => (
                  <i
                    key={i}
                    style={
                      {
                        "--angle": spark.angle,
                        "--dist": spark.dist,
                        "--size": spark.size,
                        "--color": spark.color,
                      } as CSSProperties
                    }
                  />
                ))}
              </span>
            </>
          )}
        </div>
        <div className="rank-result-text">
          {rankedUp && reached && (
            <span className="rankup-banner">
              <ChunkyT k="ranked.rankUp" />
            </span>
          )}
          <strong className="rank-card-name" key={shown.id}>
            <T text={shown.name} />
          </strong>
          <span
            className={`rank-change ${change < 0 ? "is-loss" : change > 0 ? "is-gain" : ""}`}
          >
            <TrophyIcon />
            <CountUp value={change} delay={650} />
          </span>
        </div>
      </div>
      <div className="rank-result-bar">
        <div
          className="bar rank-bar w-full"
          role="progressbar"
          aria-valuenow={Math.round(fillIn(rank, points))}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          {/* Without a rank-up it slides from where you were to where you
              are now; with one, it follows the steps above. */}
          <div
            className="bar-fill"
            style={
              {
                width: `${width}%`,
                "--from": `${fillIn(rank, before)}%`,
              } as CSSProperties
            }
          />
        </div>
        <p>
          <span>
            <b>{shownPoints}</b> <T k="ranked.points" />
          </span>
          <span className="hint">
            {goal ? (
              <T
                k="ranked.toRankUp"
                values={{ n: goal.points - shownPoints }}
              />
            ) : (
              <T k="profile.rankTop" />
            )}
          </span>
        </p>
      </div>
    </section>
  );
}
