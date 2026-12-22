"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import type { Look } from "../../lib/catalog";
import type { RoomAction } from "../../lib/game/client";
import type {
  Attempt,
  PlayerView,
  RoomView,
  TeamView,
} from "../../lib/game/types";
import type { MessageKey } from "../../lib/messages";
import { usePlayer, useText } from "../../lib/player";
import { playSound } from "../../lib/sound";
import Frog from "../Frog";
import FrogPad from "../FrogPad";
import { PadWaterBack, PadWaterFront } from "./PadWater";
import { canOpenCard, showPlayerCard } from "../../lib/match";
import ProfilePicture from "../ProfilePicture";
import { EnterIcon, SkipIcon } from "../Icons";
import { layoutCss, SAVED_LAYOUT } from "../../lib/match-layout";
import { useRoundScreen } from "../../lib/round-screen";
import T from "../T";
import {
  FrogFace,
  JinxBurst,
  roundText,
  clockText,
  findPlayer,
  isAhead,
  opponentOf,
  yourTeam,
} from "./shared";

/*
 * Arena
 * -----
 * Where the guessing happens. Your frog (left) and your teammate's frog
 * (right) face each other on lily pads. Above your frog's head is a bubble
 * where you type your word. Above your teammate's is theirs: "Thinking…"
 * until they lock in, then "Ready!".
 *
 * When both words are in, the server reveals them together. This screen
 * notices the new attempt and plays the reveal: a short drumroll, then both
 * bubbles flip around to show the words. If they match, it's a JINX!
 * celebration. If not, a little sign says how close the words were.
 *
 * Below the pond is a row of quick reactions. There is no typing to your
 * teammate during a round, so nobody can just tell them the word.
 */

export const DRUM_MS = 550; // the shaky "?!" moment before the words appear
export const REVEAL_MS = 3000; // how long revealed words stay in the bubbles
const BURST_MS = 2600; // how long the JINX! celebration lasts
const OVERTIME_MS = 30000; // must match OVERTIME_MS in app/lib/game/server.ts

type Props = {
  view: RoomView;
  now: number; // the server's clock
  act: (action: RoomAction) => Promise<string | null>;
};

export const CLOSE_TEXT: Record<0 | 1 | 2, MessageKey> = {
  2: "game.hot",
  1: "game.warm",
  0: "game.cold",
};

export default function Arena({ view, now, act }: Props) {
  useRoundScreen(); // on phones, the round fits the screen without scrolling
  const team = yourTeam(view)!;
  const opponent = opponentOf(view, team);
  const partnerId = team.members.find((id) => id !== view.you)!;
  const you = findPlayer(view, view.you)!;
  const partner = findPlayer(view, partnerId)!;
  const stage = view.stages[view.stageIndex];

  /* ---- Reveal animation ------------------------------------------------------
     Every attempt records the moment it was revealed. For a short while
     after that moment, the bubbles show the two words (and a Jinx gets the
     big celebration). Working it out from the clock, instead of starting
     timers, means it always lines up with the server, even after a refresh. */
  const latest = team.attempts[team.attempts.length - 1];
  const sinceReveal =
    latest && view.stageStartedAt !== null
      ? now - (view.stageStartedAt + latest.at)
      : Infinity;
  const drumroll = sinceReveal < DRUM_MS;
  const reveal: Attempt | null =
    !drumroll && sinceReveal < REVEAL_MS ? latest : null;
  const burst =
    !!latest?.jinx &&
    sinceReveal >= DRUM_MS &&
    sinceReveal < DRUM_MS + BURST_MS;

  /* ---- Sounds ------------------------------------------------------------------
     Effects run after the screen updates, which makes them the right place
     to start sounds. Each one only plays for something that just happened. */
  const revealKey = latest
    ? `${view.gameId}-${view.stageIndex}-${team.attempts.length}`
    : "";
  const freshReveal = sinceReveal < 1500;
  useEffect(() => {
    if (!revealKey || !freshReveal) return;
    playSound("reveal");
    const result = setTimeout(
      () => playSound(latest?.jinx ? "jinx" : "miss"),
      DRUM_MS,
    );
    return () => clearTimeout(result);
    // Only when a new attempt arrives.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [revealKey]);

  useEffect(() => {
    if (team.yourWord) playSound("lock");
  }, [team.yourWord]);

  // In overtime the first Jinx decides it, so after that nobody plays on and
  // the last seconds are only for celebrating.
  const mineFirst = team.firstJinxAt;
  const theirFirst = opponent?.firstJinxAt ?? null;
  const decided =
    view.phase === "overtime" && (mineFirst !== null || theirFirst !== null);

  const secondsShown = Math.ceil(
    Math.max(0, (view.phaseEndsAt ?? now) - now) / 1000,
  );
  useEffect(() => {
    if (!decided && secondsShown > 0 && secondsShown <= 5) playSound("tick");
  }, [secondsShown, decided]);

  // If autocorrect fixed your word, remember what you typed, to show it.
  const attemptKey = `${view.gameId}-${view.stageIndex}-${team.attempts.length}-${team.chain}`;
  const [correction, setCorrection] = useState<{
    key: string;
    typed: string;
  } | null>(null);

  /* ---- Timer ----------------------------------------------------------------- */
  const msLeft = Math.max(0, (view.phaseEndsAt ?? now) - now);
  const total =
    view.phase === "overtime"
      ? OVERTIME_MS
      : Math.max(1, (view.phaseEndsAt ?? 0) - (view.stageStartedAt ?? 0));
  const low = msLeft < 10000 && !decided;

  /* ---- What the middle says ---------------------------------------------------- */
  const chainSoFar = team.attempts.filter(
    (attempt) => attempt.chain === team.chain,
  );
  const last = chainSoFar[chainSoFar.length - 1];
  const lastWords = last ? [last.words[view.you], last.words[partnerId]] : [];

  /* ---- Where the race stands ---------------------------------------------------- */
  const hasBye =
    view.settings.mode === "tournament" && stage.name !== "free" && !opponent;
  let ribbon: { key: MessageKey; help?: MessageKey; red?: boolean } | null =
    null;
  if (decided)
    ribbon = {
      key: mineFirst !== null ? "game.youFirst" : "game.theyFirst",
      help: "game.resultsSoon",
      red: mineFirst === null,
    };
  else if (view.phase === "overtime")
    ribbon = { key: "game.overtime", help: "game.overtimeHelp", red: true };
  else if (hasBye) ribbon = { key: "game.bye", help: "game.throughHelp" };

  const canPlay =
    !decided && (team.status === "playing" || team.status === "through");

  return (
    <div className="arena is-own">
      {/* Where each part of this screen sits: the layout saved with the
          layout editor (see app/lib/match-layout.ts). */}
      <MatchLayoutStyle />
      {/* ---- Top: stage, timer, race ---- */}
      <div className="hud">
        <span
          className={`stage-pill ${view.phase === "overtime" ? "is-overtime" : ""}`}
        >
          <T
            k={
              view.phase === "overtime"
                ? "game.overtime"
                : view.practice
                  ? "game.practice"
                  : roundText(view)
            }
          />
        </span>

        <div
          className={`timer ${low ? "is-low" : ""}`}
          role="timer"
          aria-label={clockText(msLeft)}
        >
          <div
            className="timer-fill"
            style={{ width: `${(msLeft / total) * 100}%` }}
          />
          <span className="timer-text">
            {msLeft > 0 ? clockText(msLeft + 999) : <T k="game.timeUp" />}
          </span>
        </div>

        {stage.name === "free" ? (
          <div className="race !grid-cols-1">
            <RaceSide team={team} view={view} highlight={team.jinxes > 0} />
          </div>
        ) : (
          <div className="race">
            <RaceSide
              team={team}
              view={view}
              highlight={isAhead(team, opponent)}
            />
            <span className="race-vs">
              <T k="game.vs" />
            </span>
            {opponent ? (
              <RaceSide
                team={opponent}
                view={view}
                right
                highlight={isAhead(opponent, team)}
              />
            ) : (
              <span />
            )}
          </div>
        )}
      </div>

      {ribbon && (
        <div
          className={`ribbon ${ribbon.red ? "is-red" : ""}`}
          key={ribbon.key}
        >
          <strong>
            <T k={ribbon.key} />
          </strong>
          {ribbon.help && (
            <span>
              <T k={ribbon.help} />
            </span>
          )}
          {/* Playing alone against bots: no need to wait for them. */}
          {view.canSkip && <SkipButton onSkip={() => act({ type: "skip" })} />}
        </div>
      )}

      {/* TESTING ONLY (remove before launch): win this match and move on.
          Only shows on your own computer (see devWin in server.ts). */}
      {process.env.NODE_ENV === "development" &&
        (view.phase === "play" || view.phase === "overtime") &&
        team.status === "playing" && (
          <button
            type="button"
            className="dev-win-btn"
            onClick={() => act({ type: "devWin" })}
          >
            Win match (test)
          </button>
        )}

      {/* ---- The pond ---- */}
      <div className="scene">
        <Actor
          look={you.look}
          who={you}
          name={you.name}
          side="left"
          mood={reveal ? (reveal.jinx ? "jump" : "miss") : null}
          bubble={
            drumroll ? (
              <DrumBubble />
            ) : reveal ? (
              <RevealBubble word={reveal.words[view.you]} match={reveal.jinx} />
            ) : team.yourWord ? (
              <div className="bubble is-locked">
                <span className="bubble-label">
                  <T k="game.locked" />
                </span>
                <span className="bubble-word">{team.yourWord}</span>
                {correction?.key === attemptKey &&
                  team.yourWord !== correction.typed && (
                    <span className="bubble-fixed">
                      <T
                        k="game.autocorrected"
                        values={{ word: correction.typed }}
                      />
                    </span>
                  )}
              </div>
            ) : canPlay ? (
              // The key gives each attempt a brand-new, empty word box.
              <WordInput
                key={attemptKey}
                act={act}
                onCorrected={(typed) =>
                  setCorrection({ key: attemptKey, typed })
                }
              />
            ) : null
          }
        />

        <div className="middle">
          {reveal && !reveal.jinx && reveal.close !== null && (
            <span key={revealKey} className={`heat heat-${reveal.close}`}>
              <T k={CLOSE_TEXT[reveal.close]} />
            </span>
          )}
          <p className="prompt" aria-live="polite">
            {chainSoFar.length === 0 ? (
              <T k="game.firstWord" />
            ) : (
              <>
                <T k="game.connect" /> <b>{lastWords[0]}</b> <T k="game.and" />{" "}
                <b>{lastWords[1]}</b>
              </>
            )}
          </p>
          {team.chain > 0 && team.jinxes > 0 && (
            <span className="tag tag-yellow">
              <T k="game.bonus" /> ×{team.jinxes}
            </span>
          )}
          {team.attempts.length > 0 && (
            <ol className="history" aria-label="History">
              {[...team.attempts].reverse().map((attempt, index) => (
                <li
                  key={team.attempts.length - index}
                  className={`history-row ${attempt.jinx ? "is-jinx" : ""}`}
                >
                  <span className="history-word">
                    {attempt.words[view.you]}
                  </span>
                  <span
                    // On a miss the dot is colored by how close it was.
                    className={`history-sep ${!attempt.jinx && attempt.close !== null ? `heat-dot heat-${attempt.close}` : ""}`}
                  >
                    {attempt.jinx ? "★" : "·"}
                  </span>
                  <span className="history-word">
                    {attempt.words[partnerId]}
                  </span>
                </li>
              ))}
            </ol>
          )}
        </div>

        <Actor
          look={partner.look}
          who={partner}
          name={partner.name}
          side="right"
          mood={reveal ? (reveal.jinx ? "jump" : "miss") : null}
          bubble={
            drumroll ? (
              <DrumBubble />
            ) : reveal ? (
              <RevealBubble
                word={reveal.words[partnerId]}
                match={reveal.jinx}
              />
            ) : team.ready.includes(partnerId) ? (
              <div className="bubble is-locked">
                <span className="bubble-label">
                  <T k="game.ready" />
                </span>
                <span className="seal">?</span>
              </div>
            ) : canPlay ? (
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
            ) : null
          }
        />
      </div>

      {burst && <JinxBurst />}
    </div>
  );
}

/* The suspense before the words appear. */
export function DrumBubble() {
  return (
    <div className="bubble is-drum" aria-hidden="true">
      <span className="bubble-word">?!</span>
    </div>
  );
}

/* ---- One side of the race: faces, name, how they are doing ------------------- */
function RaceSide({
  team,
  view,
  right = false,
  highlight,
}: {
  team: TeamView;
  view: RoomView;
  right?: boolean;
  highlight: boolean;
}) {
  const language = usePlayer().settings.language;
  // A 1v1 duo has only one team, so it needs no name or team color.
  const duo = view.settings.mode === "duo";
  return (
    <div
      className={`race-side ${right ? "is-right" : ""} ${highlight ? "is-done" : ""}`}
      style={duo ? undefined : ({ "--team": team.color } as CSSProperties)}
    >
      <span className="race-faces">
        {team.members.map((id) => {
          const player = findPlayer(view, id);
          if (!player) return null;
          return canOpenCard(player) ? (
            <button
              key={id}
              type="button"
              className="face-btn"
              aria-label={player.name}
              onClick={() => showPlayerCard(id)}
            >
              <FrogFace look={player.look} />
            </button>
          ) : (
            <FrogFace key={id} look={player.look} />
          );
        })}
      </span>
      <span className="min-w-0">
        {!duo && <span className="race-name block">{team.name[language]}</span>}
        <span className="hint !text-xs">
          <JinxCount team={team} />
        </span>
      </span>
    </div>
  );
}

/* "★2 · first at 0:23 · 5 tries". The number of Jinxes comes first, because
   that is what decides the round; the time only breaks a tie. */
export function JinxCount({ team }: { team: TeamView }) {
  return (
    <>
      {team.firstJinxAt !== null ? (
        <>
          <b className="jinx-count">★{team.jinxes}</b>
          {" · "}
          <T k="game.jinxedAt" values={{ t: clockText(team.firstJinxAt) }} />
        </>
      ) : (
        <T k="game.noJinxYet" />
      )}
      {" · "}
      <T k="game.tries" values={{ n: team.attempts.length }} />
    </>
  );
}

/* A name tag with the profile picture. A button when their card can be
   opened (real players; computer frogs only while testing). */
function NameTag({
  who,
  look,
  name,
}: {
  who: PlayerView;
  look: Look;
  name: ReactNode;
}) {
  const inside = (
    <>
      <ProfilePicture look={look} frameId={who.frame} className="nametag-pic" />
      <span className="nametag-text">{name}</span>
    </>
  );
  return canOpenCard(who) ? (
    <button
      type="button"
      className="actor-name is-tappable"
      onClick={() => showPlayerCard(who.id)}
    >
      {inside}
    </button>
  ) : (
    <span className="actor-name">{inside}</span>
  );
}

/* ---- A frog on a lily pad with a bubble above ------------------------------
   Also used by Spectate, to show other teams. */
export function Actor({
  look,
  who,
  name,
  side,
  mood,
  bubble,
}: {
  look: Look;
  who: PlayerView; // the player this frog belongs to
  name: ReactNode;
  side: "left" | "right";
  mood: "jump" | "miss" | null;
  bubble: ReactNode;
}) {
  return (
    <div className={`actor is-${side} ${mood ? `is-${mood}` : ""}`}>
      {/* An empty, invisible bubble holds the place. The real one stands on the
          same spot and only grows upwards, so it never moves the frog. */}
      <div className="bubble-slot">
        <div className="bubble invisible" aria-hidden="true" />
        {bubble}
      </div>
      <div className="actor-body">
        {/* The lily pad this frog bought (or the classic one), lying in the
            water. */}
        <PadWaterBack look={look} side={side} />
        <FrogPad padId={look.pad} side={side} className="actor-pad" />
        <PadWaterFront padId={look.pad} />
        {/* The frog on the left is mirrored so they face each other. */}
        <span className="actor-frog">
          <span className={side === "left" ? "actor-flip" : "block"}>
            <Frog look={look} detail={0.6} className="w-full" />
          </span>
        </span>
      </div>
      {/* Name tag: profile picture and name. Tap it to see their profile. */}
      <NameTag who={who} look={look} name={name} />
    </div>
  );
}

export function RevealBubble({
  word,
  match,
}: {
  word: string | undefined;
  match: boolean;
}) {
  return (
    <div className={`bubble is-reveal ${match ? "is-match" : ""}`}>
      <span className="bubble-word">{word ?? "?"}</span>
    </div>
  );
}

/* ---- The box where you type your word -------------------------------------------- */
function WordInput({
  act,
  onCorrected,
}: {
  act: (action: RoomAction) => Promise<string | null>;
  onCorrected: (typed: string) => void;
}) {
  const save = usePlayer();
  const t = useText();
  const fixTypos = save.settings.autocorrect;

  const [word, setWord] = useState("");
  const [problem, setProblem] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const input = useRef<HTMLInputElement>(null);

  // Put the cursor in the box as soon as it appears.
  useEffect(() => {
    input.current?.focus({ preventScroll: true });
  }, []);

  async function send(event: React.FormEvent) {
    event.preventDefault();
    if (sending) return;
    // Pressing the arrow takes the cursor out of the box: put it right back.
    input.current?.focus({ preventScroll: true });
    setSending(true);
    // Autocorrect: if the word looks like a typo of a word the game knows,
    // lock in the fixed spelling instead (and say so on the bubble).
    const error = await act({ type: "submit", word, autocorrect: fixTypos });
    if (!error && fixTypos) onCorrected(word.trim());
    setSending(false);
    if (error) {
      setProblem(error);
      // The turned-down word gets selected, so you can type another one right
      // away and it takes its place.
      input.current?.focus({ preventScroll: true });
      input.current?.select();
      shakeBox(form.current);
    }
  }

  return (
    <form
      ref={form}
      className="bubble"
      onSubmit={send}
    >
      <label className="bubble-label" htmlFor="word-box">
        <T k="game.typeWord" />
      </label>
      <div className="bubble-form">
        <input
          id="word-box"
          ref={input}
          className="bubble-input"
          value={word}
          maxLength={24}
          placeholder={t("game.typeWord")}
          autoComplete="off"
          autoCorrect={fixTypos ? "on" : "off"}
          autoCapitalize={fixTypos ? "sentences" : "none"}
          spellCheck={fixTypos}
          enterKeyHint="send"
          onChange={(event) => {
            setWord(event.target.value);
            setProblem(null);
          }}
        />
        {/* The "Enter" arrow: press it (or Enter) to lock your word in. */}
        <button
          type="submit"
          className="bubble-go"
          disabled={sending}
          aria-label={t("game.lock")}
        >
          <EnterIcon />
        </button>
      </div>
      {problem && (
        <span className="bubble-error" role="alert">
          <T k={problem as MessageKey} />
        </span>
      )}
    </form>
  );
}

/* "Nope": a quick shake of the word box. It is played on the box itself, which
   stays the same box, so the cursor (and a phone's keyboard) stay in it. */
function shakeBox(box: HTMLElement | null) {
  const calm =
    document.documentElement.dataset.lowPower === "true" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (calm) return;
  box?.animate(
    [0, -9, 8, -6, 4, 0].map((x) => ({ transform: `translateX(${x}px)` })),
    { duration: 400, easing: "ease-in-out" },
  );
}

/* SKIP: jump to the end of the round when only computer frogs are left
   playing (see canSkip in app/lib/game/server.ts). */
export function SkipButton({
  onSkip,
}: {
  onSkip: () => unknown | Promise<unknown>;
}) {
  const [busy, setBusy] = useState(false);
  return (
    <button
      type="button"
      className="skip-btn"
      disabled={busy}
      onClick={async () => {
        setBusy(true);
        playSound("pop");
        try {
          await onSkip();
        } finally {
          setBusy(false);
        }
      }}
    >
      <T k="game.skip" /> <SkipIcon />
    </button>
  );
}

/* The saved layout's CSS (empty when nothing has been moved). */
const SAVED_LAYOUT_CSS = layoutCss(SAVED_LAYOUT);
function MatchLayoutStyle() {
  if (!SAVED_LAYOUT_CSS) return null;
  return <style>{SAVED_LAYOUT_CSS}</style>;
}
