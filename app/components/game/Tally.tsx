"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import {
  CLOCK_MS,
  COUNT_AT,
  LINKS_AT,
  pointsOf,
  tallyPlan,
} from "../../lib/game/tally";
import type { Attempt, RoomView, TeamView } from "../../lib/game/types";
import type { MessageKey } from "../../lib/messages";
import { playSound } from "../../lib/sound";
import Frog from "../Frog";
import { HatStarIcon } from "../Icons";
import T, { ChunkyT } from "../T";
import OutJinxed from "./OutJinxed";
import {
  Confetti,
  findPlayer,
  findTeam,
  roundText,
  tallyMatch,
  yourTeam,
} from "./shared";

/*
 * Tally
 * -----
 * The round is over, and nobody knows yet who passes. Both teams stand side
 * by side while the results are worked out in front of everyone:
 *
 *   1. count      the Jinxes are counted, one star at a time
 *   2. links      only on a tie: every link of both teams appears, one by
 *                 one. If they Jinxed, it counts the tries they needed. If
 *                 nobody did, it adds up points: warm 1, hot 2
 *   3. clock      only if that is a tie too: a clock runs until each team
 *                 got there, and the one that stops first is ahead
 *   4. verdict    the winners light up. You read YOU PASSED!, or SO CLOSE!
 *                 if you lost a tie. If the others made more Jinxes than
 *                 you, OUT-JINXED! slams down over everything
 *
 * The server already decided (the rules and the times of each step are in
 * app/lib/game/tally.ts). This is only the show, and it follows the server's clock, so everybody sees the
 * same moment at the same time.
 */

const OUT_AFTER = 1500; // losers see both cards before OUT-JINXED slams down
const ROWS_MOST = 16; // more links than this, and the oldest ones move out

const WINNER_TEXT: Record<string, MessageKey> = {
  more: "result.more",
  only: "result.only",
  fewerTries: "result.fewerTries",
  faster: "result.faster",
  points: "result.points",
  pointsFirst: "result.pointsFirst",
  wordsFirst: "result.wordsFirst",
  overtime: "result.overtime",
  coin: "result.coin",
  bye: "result.noRival",
};
const LOSER_TEXT: Record<string, MessageKey> = {
  more: "tally.lostMore",
  only: "tally.lostOnly",
  fewerTries: "tally.lostFewerTries",
  faster: "tally.lostFaster",
  points: "tally.lostPoints",
  pointsFirst: "tally.lostPointsFirst",
  wordsFirst: "tally.lostWordsFirst",
  overtime: "tally.lostOvertime",
  coin: "tally.lostCoin",
};
/* Being first decides: what the clock is measuring. */
const CLOCK_TEXT: Record<string, { ask: MessageKey; label: MessageKey }> = {
  faster: { ask: "tally.whoFirst", label: "tally.firstJinx" },
  pointsFirst: { ask: "tally.whoPoints", label: "tally.lastPoint" },
  wordsFirst: { ask: "tally.whoWords", label: "tally.firstWords" },
};

export default function Tally({ view, now }: { view: RoomView; now: number }) {
  const you = yourTeam(view);
  const match = tallyMatch(view)!;
  const isYours = !!you && match.teams.includes(you.id);
  // Your team always stands on the left.
  const ids =
    isYours && match.teams[1] === you.id
      ? [match.teams[1], match.teams[0]]
      : match.teams;
  const sides = ids
    .map((id) => findTeam(view, id))
    .filter((team): team is TeamView => !!team);

  /* ---- Where in the show are we? ---- */
  const elapsed = useElapsed(now - (view.tallyStartedAt ?? now));
  const plan = tallyPlan(match.reason, sides);
  const counted = Math.max(
    0,
    Math.min(plan.most, Math.floor((elapsed - COUNT_AT) / plan.countEach) + 1),
  );
  const step =
    elapsed < COUNT_AT
      ? "enter"
      : elapsed < plan.linksAt
        ? "count"
        : elapsed < plan.clockAt
          ? "links"
          : elapsed < plan.verdictAt
            ? "clock"
            : "verdict";

  // The links appear one by one, in both teams at once.
  const linksShown = !!plan.counting && elapsed >= plan.linksAt;
  const linked = Math.max(
    0,
    Math.min(
      plan.rows,
      Math.floor((elapsed - plan.linksAt - LINKS_AT) / plan.linkEach) + 1,
    ),
  );

  // The clock runs at the same speed for both, up to the slower team.
  const slowest = Math.max(0, ...(plan.times ?? []).map((time) => time ?? 0));
  const clock =
    slowest * Math.max(0, Math.min(1, (elapsed - plan.clockAt) / CLOCK_MS));
  const clockShown = !!plan.times && elapsed >= plan.clockAt;

  const winner = findTeam(view, match.winner);
  const youPassed = isYours && winner?.id === you.id;
  const youLost = isYours && !!winner && !youPassed;
  // OUT-JINXED is only for teams that really were: the others made more
  // Jinxes. Losing a tie (by time, or by luck) is just SO CLOSE!
  const outJinxed =
    youLost &&
    match.teams.some((id) => (findTeam(view, id)?.jinxes ?? 0) > you.jinxes);
  const soClose = youLost && !outJinxed;
  const isFinal = view.stages[view.stageIndex].matches.length === 1;

  /* ---- Sounds ---- */
  useEffect(() => {
    if (counted > 0) playSound("pop");
  }, [counted]);
  useEffect(() => {
    if (linked > 0) playSound("pop");
  }, [linked]);
  const stopped = clockShown
    ? plan.times!.filter((time) => time !== null && clock >= time).length
    : 0;
  useEffect(() => {
    if (stopped > 0) playSound("lock");
  }, [stopped]);
  useEffect(() => {
    if (step === "links" || step === "clock") playSound("reveal");
    // (OUT-JINXED brings its own sound.)
    if (step === "verdict" && !outJinxed)
      playSound(soClose ? "lose" : match.winner ? "jinx" : "miss");
  }, [step, outJinxed, soClose, match.winner]);

  return (
    <div className="page tally">
      <p className="stage-pill">
        <T k={roundText(view)} />
      </p>

      {/* ---- What is happening ---- */}
      <div className="tally-title" key={step} aria-live="polite">
        {step === "enter" ? (
          <h1>
            <ChunkyT k="tally.timeUp" />
          </h1>
        ) : step === "count" ? (
          <h1>
            <ChunkyT k="tally.counting" />
          </h1>
        ) : step === "links" || step === "clock" ? (
          <>
            <h1>
              <ChunkyT k="tally.tie" />
            </h1>
            {step === "clock" ? (
              <p>
                <T k={CLOCK_TEXT[match.reason!].ask} />
              </p>
            ) : plan.counting === "tries" ? (
              <p>
                <T k="tally.whoTries" />
              </p>
            ) : (
              <p className="tally-legend">
                <span>
                  <i className="heat-1" />
                  <T k="tally.warmIs" />
                </span>
                <span>
                  <i className="heat-2" />
                  <T k="tally.hotIs" />
                </span>
              </p>
            )}
          </>
        ) : !winner ? (
          <>
            <h1>
              <ChunkyT k="tally.nobody" />
            </h1>
            <p>
              <T k="tally.nobodyHelp" />
            </p>
          </>
        ) : (
          <>
            <h1>
              {youPassed ? (
                <ChunkyT k={isFinal ? "tally.youWon" : "tally.youPassed"} />
              ) : soClose ? (
                <ChunkyT k="tally.soClose" />
              ) : (
                <ChunkyT
                  k={isFinal ? "tally.teamWon" : "tally.teamPassed"}
                  values={{ team: winner.name.en, equipo: winner.name.es }}
                />
              )}
            </h1>
            <p>
              <T k={(soClose ? LOSER_TEXT : WINNER_TEXT)[match.reason!]} />
            </p>
          </>
        )}
      </div>

      {/* ---- The two teams ---- */}
      <div
        className={`tally-teams ${sides.length === 1 ? "is-alone" : ""} ${linksShown ? "has-links" : ""} ${plan.rows > 8 ? "is-long" : ""}`}
        style={
          { "--rows": Math.min(plan.rows, ROWS_MOST) || 1 } as CSSProperties
        }
      >
        {sides.map((team, side) => (
          <TeamCard
            key={team.id}
            view={view}
            team={team}
            side={side === 0 ? "left" : "right"}
            yours={isYours && team.id === you.id}
            count={Math.min(counted, team.jinxes)}
            counting={linksShown ? plan.counting : null}
            links={plan.links[side].slice(0, linked)}
            clock={clockShown ? clock : null}
            clockLabel={CLOCK_TEXT[match.reason!]?.label}
            time={plan.times?.[side] ?? null}
            first={winner?.id === team.id}
            fate={
              step !== "verdict" || !winner
                ? null
                : winner.id === team.id
                  ? "passed"
                  : "out"
            }
          />
        ))}
        {sides.length === 2 && (
          <span className="tally-vs" aria-hidden="true">
            <T k="game.vs" />
          </span>
        )}
      </div>

      {step === "verdict" && youPassed && <Confetti />}
      {outJinxed && elapsed >= plan.verdictAt + OUT_AFTER && (
        <OutJinxed reason={LOSER_TEXT[match.reason!]} />
      )}
    </div>
  );
}

/* Milliseconds since the show began, updated often enough for a running
   clock to look smooth. `start` is how far along it already was. */
function useElapsed(start: number) {
  const [from] = useState(start);
  const [elapsed, setElapsed] = useState(start);
  useEffect(() => {
    const opened = performance.now();
    const timer = setInterval(
      () => setElapsed(from + performance.now() - opened),
      50,
    );
    return () => clearInterval(timer);
  }, [from]);
  return elapsed;
}

/* 23456 milliseconds -> "0:23.45" */
function preciseText(ms: number) {
  const hundredths = Math.floor(ms / 10);
  const pad = (value: number) => String(value).padStart(2, "0");
  const seconds = Math.floor(hundredths / 100);
  return `${Math.floor(seconds / 60)}:${pad(seconds % 60)}.${pad(hundredths % 100)}`;
}

/* ---- One team: its frogs, its Jinxes and, on a tie, its links ---------- */
function TeamCard({
  view,
  team,
  side,
  yours,
  count,
  counting,
  links,
  clock,
  clockLabel,
  time,
  first,
  fate,
}: {
  view: RoomView;
  team: TeamView;
  side: "left" | "right";
  yours: boolean;
  count: number; // Jinxes counted so far
  counting: "tries" | "points" | null; // what the links add up to
  links: Attempt[]; // the links shown so far
  clock: number | null; // the running clock, while it is needed
  clockLabel: MessageKey | undefined;
  time: number | null; // where this team's clock stops (null = never)
  first: boolean; // they win the tie-break
  fate: "passed" | "out" | null;
}) {
  const stopped = clock !== null && time !== null && clock >= time;
  // The big number: Jinxes first, and then whatever breaks the tie.
  const total =
    counting === "tries"
      ? links.length
      : counting === "points"
        ? links.reduce((sum, link) => sum + pointsOf(link), 0)
        : count;
  const unit: MessageKey =
    counting === "tries"
      ? total === 1
        ? "tally.try"
        : "tally.tries"
      : counting === "points"
        ? total === 1
          ? "tally.point"
          : "tally.points"
        : total === 1
          ? "tally.jinx"
          : "tally.jinxes";
  return (
    <section
      className={`tally-team is-${side} ${fate ? `is-${fate}` : ""}`}
      style={{ "--team": team.color } as CSSProperties}
    >
      <header>
        <span className="tally-name">
          <T text={team.name} />
        </span>
        {yours && (
          <span className="tally-yours">
            <T k="tally.yours" />
          </span>
        )}
      </header>

      <div className="tally-frogs">
        {team.members.map((id, index) => {
          const player = findPlayer(view, id);
          return player ? (
            <span key={id} className="tally-frog">
              {/* The first frog is mirrored so they face each other. */}
              <span className={index === 0 ? "actor-flip" : "block"}>
                <Frog look={player.look} detail={0.5} className="w-full" />
              </span>
            </span>
          ) : null;
        })}
      </div>

      <p className="tally-score">
        {/* The key replays the little pop every time it goes up. */}
        <b key={`${counting}-${total}`}>{total}</b>
        <span>
          <T k={unit} />
        </span>
      </p>
      {counting !== "points" && (
        <p className="tally-stars" aria-hidden="true">
          {Array.from({ length: Math.min(count, 12) }, (_, i) => (
            <HatStarIcon key={i} />
          ))}
        </p>
      )}

      {/* Every link: one player's word, how close it was, the other's word. */}
      {counting && (
        <ol className="tally-links">
          {links.slice(-ROWS_MOST).map((link) => (
            <li key={link.at} className={link.jinx ? "is-jinx" : ""}>
              <span>{link.words[team.members[0]]}</span>
              <i
                className={
                  link.jinx || link.close === null ? "" : `heat-${link.close}`
                }
              >
                {link.jinx ? "★" : ""}
              </i>
              <span>{link.words[team.members[1]]}</span>
              {counting === "points" && (
                <b className={pointsOf(link) ? "" : "is-zero"}>
                  +{pointsOf(link)}
                </b>
              )}
            </li>
          ))}
        </ol>
      )}

      {clock !== null && (
        <p className={`tally-clock ${stopped && first ? "is-first" : ""}`}>
          <span>
            <T k={clockLabel!} />
          </span>
          <b>
            {/* A team that never got there has no time to show. */}
            {time === null && fate
              ? "–"
              : preciseText(Math.min(clock, time ?? clock))}
          </b>
        </p>
      )}

      {/* Only the team that lost gets a stamp: OUT. */}
      {fate === "out" && (
        <span className="tally-stamp">
          <T k="tally.out" />
        </span>
      )}
    </section>
  );
}
