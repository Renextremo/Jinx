"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type {
  Attempt,
  MatchView,
  RoomView,
  TeamView,
} from "../../lib/game/types";
import { usePlayer } from "../../lib/player";
import { playSound } from "../../lib/sound";
import { DoorIcon, HomeIcon } from "../Icons";
import T, { ChunkyT } from "../T";
import {
  Actor,
  CLOSE_TEXT,
  DRUM_MS,
  DrumBubble,
  REVEAL_MS,
  RevealBubble,
  SkipButton,
} from "./Arena";
import Bracket from "./Bracket";
import { FrogFace, roundText, clockText, findPlayer, findTeam } from "./shared";

/*
 * Spectate
 * --------
 * Watching other teams play, live. Used when your team is knocked out (and
 * you chose to keep watching), or when your team is waiting while others
 * play overtime.
 *
 * At the top is a row of the matches still being played. Pick one, or leave
 * it on AUTO: the screen then follows the most exciting match, and once a
 * match has a winner it moves on to the next one by itself. When the round
 * ends, RoomScreen shows the break, and then this screen again for the next
 * round.
 *
 * Each team in the match gets its own little pond: two frogs facing each
 * other, "Thinking…" or "Ready!" bubbles, then the drumroll and reveal of
 * the words they picked, exactly like in your own games. Spectators see the
 * words only after they are revealed, so nothing can be passed on.
 */

const SETTLED_AFTER_MS = 5000; // how long AUTO stays on a match after its first Jinx

type Props = {
  view: RoomView;
  now: number; // the server's clock
  onLeave?: () => void;
  onPlayAgain?: () => void;
  onSkip?: () => unknown | Promise<unknown>; // only when you may skip to the end of the round
  busy?: boolean; // a new game is being found
};

export default function Spectate({
  view,
  now,
  onLeave,
  onPlayAgain,
  onSkip,
  busy = false,
}: Props) {
  const language = usePlayer().settings.language;
  const stage = view.stages[view.stageIndex];
  const msLeft = Math.max(0, (view.phaseEndsAt ?? now) - now);

  // The matches still being played this round (a bye has no second team).
  // A duo game has no matches, just the one team trying to Jinx: watching
  // it means watching that team.
  const duo = stage?.name === "free";
  const live: { match: MatchView; index: number }[] = duo
    ? view.teams.map((team, index) => ({
        match: {
          teams: [team.id, null],
          winner: null,
          reason: null,
          overtime: false,
        },
        index,
      }))
    : (stage?.matches ?? [])
        .map((match, index) => ({ match, index }))
        .filter(({ match }) => !match.winner && match.teams[1]);

  // A match is "settled" a few seconds after somebody Jinxed in it.
  const jinxedLongAgo = (id: string | null) => {
    const team = findTeam(view, id ?? undefined);
    return (
      !!team &&
      team.firstJinxAt !== null &&
      view.stageStartedAt !== null &&
      now - (view.stageStartedAt + team.firstJinxAt) > SETTLED_AFTER_MS
    );
  };
  const settled = (teams: [string, string | null]) => teams.some(jinxedLongAgo);

  // Which match is on screen: the one you picked, or AUTO's choice.
  const stageKey = `${view.gameId}-${view.stageIndex}-${view.phase}`;
  const [picked, setPicked] = useState<{
    stageKey: string;
    index: number;
  } | null>(null);
  const pickedIndex =
    picked?.stageKey === stageKey &&
    live.some(({ index }) => index === picked.index)
      ? picked.index
      : null;
  const autoIndex =
    (live.find(({ match }) => !settled(match.teams)) ?? live[0])?.index ?? null;
  const shownIndex = pickedIndex ?? autoIndex;
  const shown = live.find(({ index }) => index === shownIndex)?.match;
  const sides = shown
    ? shown.teams
        .map((id) => findTeam(view, id ?? undefined))
        .filter((team) => !!team)
    : [];

  // A cheer when a team you are watching Jinxes.
  const jinxCount = sides.reduce((sum, team) => sum + team.jinxes, 0);
  const watchKey = `${stageKey}-${shownIndex}`;
  const heard = useRef({ key: watchKey, count: jinxCount });
  useEffect(() => {
    if (heard.current.key === watchKey && jinxCount > heard.current.count)
      playSound("jinx");
    heard.current = { key: watchKey, count: jinxCount };
  }, [watchKey, jinxCount]);

  return (
    <div className="arena">
      {/* ---- Top: stage, timer, "live" ---- */}
      <div className="hud">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="live-pill">
            <i aria-hidden="true" /> <T k="watch.live" />
          </span>
          {onSkip && <SkipButton onSkip={onSkip} />}
          <span
            className={`stage-pill ${view.phase === "overtime" ? "is-overtime" : ""}`}
          >
            <T
              k={view.phase === "overtime" ? "game.overtime" : roundText(view)}
            />
          </span>
        </div>
        <div className={`timer ${msLeft < 10000 ? "is-low" : ""}`} role="timer">
          <div
            className="timer-fill"
            style={{
              width: `${(msLeft / Math.max(1, (view.phaseEndsAt ?? 0) - (view.stageStartedAt ?? 0))) * 100}%`,
            }}
          />
          <span className="timer-text">
            {msLeft > 0 ? clockText(msLeft + 999) : <T k="game.timeUp" />}
          </span>
        </div>
        <p className="hint text-center">
          <T
            k={
              view.phase === "overtime"
                ? "game.waitingOvertime"
                : duo
                  ? "watch.duoHint"
                  : "game.watching"
            }
          />
        </p>
      </div>

      {/* ---- Choose a match ---- */}
      {live.length > (duo ? 1 : 0) && (
        <div className="watch-tabs" role="tablist" aria-label="Matches">
          <button
            type="button"
            role="tab"
            aria-selected={pickedIndex === null}
            className={`watch-tab is-auto ${pickedIndex === null ? "is-on" : ""}`}
            onClick={() => setPicked(null)}
          >
            <T k="watch.auto" />
          </button>
          {live.map(({ match, index }) => (
            <button
              key={index}
              type="button"
              role="tab"
              aria-selected={shownIndex === index}
              className={`watch-tab ${shownIndex === index ? "is-on" : ""}`}
              onClick={() => setPicked({ stageKey, index })}
            >
              {match.teams.map((id, side) => {
                const team = findTeam(view, id ?? undefined);
                if (!team) return null;
                return (
                  <span key={team.id} className="watch-tab-team">
                    {side === 1 && <span className="watch-tab-vs">vs</span>}
                    <span className="race-faces">
                      {team.members.map((member) => {
                        const frog = findPlayer(view, member);
                        return frog ? (
                          <FrogFace key={member} look={frog.look} />
                        ) : null;
                      })}
                    </span>
                    {team.firstJinxAt !== null && (
                      <span className="text-jinx-yellow">★</span>
                    )}
                  </span>
                );
              })}
            </button>
          ))}
        </div>
      )}

      {/* ---- The match: one pond per team ---- */}
      {sides.length > 0 ? (
        <div className="watch-match" key={watchKey}>
          {sides.map((team, side) => (
            <WatchPond
              key={team.id}
              view={view}
              team={team}
              now={now}
              leading={leads(team, sides[1 - side])}
            />
          ))}
        </div>
      ) : (
        <section className="panel mx-auto max-w-xl text-center">
          <p className="panel-title !mb-0">
            <T k="watch.none" />
          </p>
        </section>
      )}

      {/* ---- What next (only for frogs who are out) ---- */}
      {(onPlayAgain || onLeave) && (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          {onPlayAgain && (
            <button
              type="button"
              className="push push-sm push-idle"
              onClick={onPlayAgain}
              disabled={busy}
              aria-busy={busy}
            >
              <span className="push-cap !px-7 !text-xl">
                <ChunkyT k={busy ? "watch.finding" : "result.again"} />
              </span>
            </button>
          )}
          {onLeave && (
            <button type="button" className="btn btn-dark" onClick={onLeave}>
              {view.kind === "ranked" ? <HomeIcon /> : <DoorIcon />}{" "}
              <T k={view.kind === "ranked" ? "room.home" : "result.leave"} />
            </button>
          )}
        </div>
      )}

      {/* ---- Everything else in the tournament ---- */}
      {view.settings.mode !== "duo" && (
        <section className="panel mt-6 w-full">
          <Bracket view={view} />
        </section>
      )}
      <p className="sr-only" aria-live="polite">
        {sides.map((team) => team.name[language]).join(" vs ")}
      </p>
    </div>
  );
}

/* Is this team ahead in the race? (Jinxed first, or Jinxed and the other has not.) */
function leads(team: TeamView, other: TeamView | undefined) {
  if (team.firstJinxAt === null) return false;
  return (
    !other || other.firstJinxAt === null || team.firstJinxAt < other.firstJinxAt
  );
}

/* ---- One team's pond: two frogs, their bubbles and their words so far --------- */
function WatchPond({
  view,
  team,
  now,
  leading,
}: {
  view: RoomView;
  team: TeamView;
  now: number;
  leading: boolean;
}) {
  const language = usePlayer().settings.language;
  // A 1v1 duo has only one team, so it needs no name or team color.
  const duo = view.settings.mode === "duo";
  const [leftId, rightId] = team.members;
  const left = findPlayer(view, leftId);
  const right = findPlayer(view, rightId);

  // The same clock-based reveal as in Arena: drumroll, then the two words.
  const latest = team.attempts[team.attempts.length - 1];
  const sinceReveal =
    latest && view.stageStartedAt !== null
      ? now - (view.stageStartedAt + latest.at)
      : Infinity;
  const drumroll = sinceReveal < DRUM_MS;
  const reveal: Attempt | null =
    !drumroll && sinceReveal < REVEAL_MS ? latest : null;
  const stamp =
    !!latest?.jinx && sinceReveal >= DRUM_MS && sinceReveal < REVEAL_MS + 400;

  const active = team.status === "playing" || team.status === "through";
  const chainSoFar = team.attempts.filter(
    (attempt) => attempt.chain === team.chain,
  );
  const last = chainSoFar[chainSoFar.length - 1];

  function bubbleFor(id: string | undefined) {
    if (!id) return null;
    if (drumroll) return <DrumBubble />;
    if (reveal)
      return <RevealBubble word={reveal.words[id]} match={reveal.jinx} />;
    if (team.ready.includes(id))
      return (
        <div className="bubble is-locked">
          <span className="bubble-label">
            <T k="game.ready" />
          </span>
          <span className="seal">?</span>
        </div>
      );
    if (!active) return null;
    return (
      <div className="bubble">
        <span className="bubble-label">
          <T k="game.thinking" />
        </span>
        <span className="dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </div>
    );
  }

  return (
    <section
      className={`watch-pond ${leading ? "is-leading" : ""}`}
      style={duo ? undefined : ({ "--team": team.color } as CSSProperties)}
    >
      <header className="watch-head">
        {!duo && <span className="race-name">{team.name[language]}</span>}
        <span className="hint !text-xs">
          {team.firstJinxAt !== null ? (
            <T k="game.jinxedAt" values={{ t: clockText(team.firstJinxAt) }} />
          ) : (
            <T k="game.noJinxYet" />
          )}
          {" · "}
          <T k="game.tries" values={{ n: team.attempts.length }} />
          {team.jinxes > 1 && ` · ★${team.jinxes}`}
        </span>
        {leading && (
          <span className="tag tag-yellow">
            <T k="watch.ahead" />
          </span>
        )}
      </header>

      <div className="scene is-compact">
        {left && (
          <Actor
            look={left.look}
            who={left}
            name={left.name}
            side="left"
            mood={reveal ? (reveal.jinx ? "jump" : "miss") : null}
            bubble={bubbleFor(leftId)}
          />
        )}
        <div className="middle">
          {reveal && !reveal.jinx && reveal.close !== null && (
            <span className={`heat heat-${reveal.close}`}>
              <T k={CLOSE_TEXT[reveal.close]} />
            </span>
          )}
          <p className="prompt">
            {!last ? (
              <T k="watch.firstWord" />
            ) : (
              <>
                <T k="game.connect" /> <b>{last.words[leftId]}</b>{" "}
                <T k="game.and" /> <b>{last.words[rightId]}</b>
              </>
            )}
          </p>
          {team.attempts.length > 0 && (
            <ol className="history" aria-label="History">
              {[...team.attempts]
                .reverse()
                .slice(0, 6)
                .map((attempt, index) => (
                  <li
                    key={team.attempts.length - index}
                    className={`history-row ${attempt.jinx ? "is-jinx" : ""}`}
                  >
                    <span className="history-word">
                      {attempt.words[leftId]}
                    </span>
                    <span
                      className={`history-sep ${!attempt.jinx && attempt.close !== null ? `heat-dot heat-${attempt.close}` : ""}`}
                    >
                      {attempt.jinx ? "★" : "·"}
                      {!attempt.jinx && attempt.close !== null && (
                        <span className="cb-only text-xs">
                          {["C", "W", "H"][attempt.close]}
                        </span>
                      )}
                    </span>
                    <span className="history-word">
                      {attempt.words[rightId]}
                    </span>
                  </li>
                ))}
            </ol>
          )}
        </div>
        {right && (
          <Actor
            look={right.look}
            who={right}
            name={right.name}
            side="right"
            mood={reveal ? (reveal.jinx ? "jump" : "miss") : null}
            bubble={bubbleFor(rightId)}
          />
        )}
        {stamp && (
          <span className="watch-stamp" aria-hidden="true">
            JINX!
          </span>
        )}
      </div>
    </section>
  );
}
