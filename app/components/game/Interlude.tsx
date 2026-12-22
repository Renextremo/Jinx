"use client";

import { useEffect, useRef } from "react";
import type { RoomView } from "../../lib/game/types";
import type { MessageKey } from "../../lib/messages";
import { usePlayer } from "../../lib/player";
import { secondsLeft } from "../../lib/game/client";
import { playSound } from "../../lib/sound";
import Frog from "../Frog";
import T from "../T";
import Bracket from "./Bracket";
import { roundText, findPlayer, yourTeam } from "./shared";

/*
 * Interlude
 * ---------
 * The screens between the action:
 *
 *   intro  before the first stage: meet your teammate, see the bracket
 *   break  after a stage's results (see Tally.tsx): the bracket again
 *
 * (Watching other matches live is in Spectate.tsx.)
 */

type Props = { view: RoomView; now: number; kind: "intro" | "break" };

export default function Interlude({ view, now, kind }: Props) {
  const language = usePlayer().settings.language;
  const team = yourTeam(view);
  const stage = view.stages[view.stageIndex];
  const seconds = secondsLeft(view.phaseEndsAt, now);

  // A beep each time the countdown number goes down (a higher one on 1).
  // The "go!" sound when the round starts is played by RoomScreen.
  const lastBeep = useRef<number | null>(null);
  useEffect(() => {
    if (seconds <= 0 || lastBeep.current === seconds) return; // once per number
    lastBeep.current = seconds;
    playSound(seconds === 1 ? "countdownLast" : "countdown");
  }, [seconds]);
  const isDuo = view.settings.mode === "duo";

  // After a stage: how did your match go?
  const yourMatch = stage?.matches.find(
    (entry) => !!team && entry.teams.includes(team.id),
  );
  const won = !!team && yourMatch?.winner === team.id;
  const reasonKey = yourMatch?.reason
    ? (`result.${yourMatch.reason}` as MessageKey)
    : null;

  const partner = team
    ? findPlayer(
        view,
        team.members.find((id) => id !== view.you),
      )
    : undefined;
  const you = findPlayer(view, view.you);

  return (
    <div className="page flex flex-col items-center gap-6 text-center">
      {/* ---- Title ---- */}
      {kind === "intro" && (
        <>
          <p className="stage-pill">
            <T k={roundText(view)} />
          </p>
          {/* 3, 2, 1 and then straight into the round (no "!" at the end). */}
          <h1 className="page-title !mb-0">
            <span
              className="chunky"
              data-text={String(Math.max(1, seconds))}
            >
              {Math.max(1, seconds)}
            </span>
          </h1>
          <p className="panel-title">
            <T k="game.getReady" />
          </p>
        </>
      )}

      {kind === "break" && yourMatch && team?.status !== "out" && (
        <div className="ribbon !mb-0">
          <strong>
            <T k={won ? "result.advance" : "result.out"} />
          </strong>
          {reasonKey && (
            <span>
              <T k={reasonKey} />
            </span>
          )}
        </div>
      )}

      {/* ---- You and your teammate ---- */}
      {kind === "intro" && you && partner && (
        <div className="panel flex w-full max-w-xl items-end justify-center gap-4">
          <div className="flex w-36 flex-col items-center gap-2">
            <span className="actor-flip w-full">
              <Frog look={you.look} detail={0.5} className="w-full" />
            </span>
            <span className="actor-name !mt-0">
              <T k="room.you" />
            </span>
          </div>
          <span className="race-vs self-center">+</span>
          <div className="flex w-36 flex-col items-center gap-2">
            <Frog look={partner.look} detail={0.5} className="w-full" />
            <span className="actor-name !mt-0">{partner.name}</span>
          </div>
        </div>
      )}
      {kind === "intro" && team && !isDuo && (
        <p className="hint">
          <T k="game.teammate" />: <b className="text-white">{partner?.name}</b>{" "}
          · {team.name[language]}
        </p>
      )}

      {/* ---- The bracket ---- */}
      {!isDuo && (
        <section className="panel w-full">
          <Bracket view={view} />
        </section>
      )}

      {kind === "break" && (
        <p className="panel-title">
          <T k="game.nextIn" values={{ n: seconds }} />
        </p>
      )}
    </div>
  );
}
