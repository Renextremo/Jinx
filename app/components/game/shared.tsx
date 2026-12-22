"use client";

import type { CSSProperties } from "react";
import type { Look } from "../../lib/catalog";
import type { MessageKey } from "../../lib/messages";
import { compareJinxes } from "../../lib/game/tally";
import type { PlayerView, RoomView, TeamView } from "../../lib/game/types";
import Frog from "../Frog";

/*
 * shared.tsx
 * ----------
 * Small pieces used by several game screens.
 */

/* ---- Looking things up in a room ------------------------------------------- */
export function findPlayer(
  view: RoomView,
  id: string | null | undefined,
): PlayerView | undefined {
  return view.players.find((player) => player.id === id);
}

export function findTeam(
  view: RoomView,
  id: string | null | undefined,
): TeamView | undefined {
  return view.teams.find((team) => team.id === id);
}

/* The team you are on (if the game has started). */
export function yourTeam(view: RoomView) {
  return view.teams.find((team) => team.members.includes(view.you));
}

/* The team you are up against in the current stage, if any. */
export function opponentOf(view: RoomView, team: TeamView | undefined) {
  if (!team) return undefined;
  const stage = view.stages[view.stageIndex];
  const match = stage?.matches.find((entry) => entry.teams.includes(team.id));
  const otherId = match?.teams.find((id) => id !== team.id) ?? null;
  return findTeam(view, otherId);
}

/* Who would pass if the round ended now: the team with more Jinxes or, with
   the same number, fewer tries and then the earlier first Jinx. */
export function isAhead(team: TeamView, other: TeamView | undefined) {
  if (team.firstJinxAt === null) return false;
  if (!other || other.firstJinxAt === null) return true;
  return team.jinxes !== other.jinxes
    ? team.jinxes > other.jinxes
    : compareJinxes(team, other) < 0;
}

/* The match whose results you see when a round ends: your own if it was just
   decided, otherwise the first one. (After overtime, only the matches that
   went to overtime are new.) */
export function tallyMatch(view: RoomView) {
  const matches = view.stages[view.stageIndex]?.matches ?? [];
  const overtime = matches.filter((match) => match.overtime);
  const fresh = overtime.length ? overtime : matches;
  const team = yourTeam(view);
  return (
    fresh.find((match) => !!team && match.teams.includes(team.id)) ??
    fresh.find((match) => match.teams[1]) ??
    fresh[0]
  );
}

/* How many rounds the tournament has: 8 teams -> 3, 4 teams -> 2. */
export function roundsIn(view: RoomView) {
  let rounds = 0;
  for (let size = view.stages[0]?.matches.length ?? 0; size >= 1; size /= 2)
    rounds++;
  return rounds;
}

/* The name of a round, counted from the start: "First round", "Second
   round", and the last one is always "Final round". So a small 4-team
   tournament goes First round -> Final round. */
export function roundText(view: RoomView, index = view.stageIndex): MessageKey {
  if (view.stages[index]?.name === "free") return "game.free";
  if (index >= roundsIn(view) - 1) return "game.roundFinal";
  return index === 0 ? "game.round1" : "game.round2";
}

/* 23456 milliseconds -> "0:23" */
export function clockText(ms: number) {
  const seconds = Math.floor(ms / 1000);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

/* ---- A round frog face ------------------------------------------------------- */
export function FrogFace({
  look,
  className = "size-12",
  color = "#5b1f9a",
  detail = 0.3,
}: {
  look: Look;
  className?: string;
  color?: string;
  // How sharp to paint the frog (see Frog.tsx). Small faces need little;
  // big faces need more, or the colors look smudged when stretched.
  detail?: number;
}) {
  return (
    <span
      className={`frog-face ${className}`}
      style={{ background: color }}
      aria-hidden="true"
    >
      <Frog look={look} detail={detail} />
    </span>
  );
}

/* ---- Celebrations -------------------------------------------------------------- */
const STAR_COLORS = ["#ffe14d", "#ffffff", "#c9a2f5", "#ffe14d", "#7be08a"];

/* The big "JINX!" with rays and stars. Shown for a moment after a match. */
export function JinxBurst() {
  return (
    <div className="jinx-burst" aria-hidden="true">
      <div className="jinx-rays" />
      <div className="jinx-stars">
        {Array.from({ length: 18 }, (_, i) => (
          <i
            key={i}
            style={
              {
                "--angle": `${i * 20 + (i % 3) * 7}deg`,
                "--dist": `${180 + (i % 4) * 70}px`,
                "--size": `${18 + (i % 3) * 10}px`,
                "--color": STAR_COLORS[i % STAR_COLORS.length],
                "--delay": `${0.12 + (i % 5) * 0.04}s`,
              } as CSSProperties
            }
          />
        ))}
      </div>
      <div className="jinx-word">JINX!</div>
    </div>
  );
}

const CONFETTI_COLORS = [
  "#ffe14d",
  "#c084fc",
  "#8b3fd9",
  "#7be08a",
  "#f573b8",
  "#ffffff",
];

/* Falling confetti for the results screen. */
export function Confetti() {
  return (
    <div className="confetti" aria-hidden="true">
      {Array.from({ length: 60 }, (_, i) => (
        <i
          key={i}
          style={
            {
              "--x": `${(i * 37) % 100}%`,
              "--w": `${7 + (i % 4) * 2}px`,
              "--color": CONFETTI_COLORS[i % CONFETTI_COLORS.length],
              "--dur": `${2.6 + (i % 5) * 0.45}s`,
              "--delay": `${(i % 12) * 0.12}s`,
              "--spin": `${(i % 2 ? 1 : -1) * (360 + (i % 4) * 180)}deg`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
