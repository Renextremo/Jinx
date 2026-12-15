"use client";

import type { CSSProperties } from "react";
import type { RoomView, StageName } from "../../lib/game/types";
import { usePlayer } from "../../lib/player";
import { TrophyIcon } from "../Icons";
import T from "../T";
import { FrogFace, findPlayer, findTeam, roundText } from "./shared";

/*
 * Bracket
 * -------
 * The tournament tree, one column per round, left to right:
 * first round -> second round -> final round -> winners.
 *
 * All the column titles sit on one row at the top. Below them, each
 * column spreads its matches over the same height, so every match lines up
 * between the two matches it came from, and the final and the winners box
 * end up in the middle.
 *
 * Stages that have not been played yet are drawn with empty slots, so you
 * can always see the whole road to the final.
 */

const NAMES_BY_SIZE: Record<number, StageName> = {
  4: "quarter",
  2: "semi",
  1: "final",
};

/* One team's line inside a match box. */
function TeamRow({
  view,
  teamId,
  winner,
  language,
}: {
  view: RoomView;
  teamId: string | null;
  winner: string | null;
  language: "en" | "es";
}) {
  const team = findTeam(view, teamId);
  if (!team) {
    return (
      <div className="bracket-team is-empty">
        <span className="bracket-team-name">—</span>
      </div>
    );
  }
  const isYou = team.members.includes(view.you);
  const state = winner ? (winner === team.id ? "is-winner" : "is-loser") : "";
  return (
    <div
      className={`bracket-team ${state} ${isYou ? "is-you" : ""}`}
      style={{ "--team": team.color } as CSSProperties}
    >
      <span className="flex">
        {team.members.map((id) => {
          const player = findPlayer(view, id);
          return player ? (
            <FrogFace key={id} look={player.look} className="" />
          ) : null;
        })}
      </span>
      <span className="bracket-team-name">{team.name[language]}</span>
      {winner === team.id && <span aria-hidden="true">★</span>}
    </div>
  );
}

export default function Bracket({ view }: { view: RoomView }) {
  const language = usePlayer().settings.language;
  const first = view.stages[0];
  if (!first || first.name === "free") return null;

  // How many columns the whole bracket has (8 teams -> 3 stages).
  const columns: {
    name: StageName;
    matches: (typeof first.matches)[number][] | null;
    size: number;
  }[] = [];
  for (
    let size = first.matches.length, index = 0;
    size >= 1;
    size /= 2, index++
  ) {
    columns.push({
      name: NAMES_BY_SIZE[size],
      matches: view.stages[index]?.matches ?? null,
      size,
    });
  }
  const final = view.stages[columns.length - 1]?.matches[0];
  const champion = findTeam(view, final?.winner);

  return (
    <div
      className="bracket"
      role="list"
      // One wide column per round, then a narrower one for the trophy.
      style={{ "--rounds": columns.length } as CSSProperties}
    >
      {columns.map((column, columnIndex) => (
        <div key={column.name} className="bracket-col" role="listitem">
          <p className="bracket-col-title">
            <T k={roundText(view, columnIndex)} />
          </p>
          <div className="bracket-col-body">
            {Array.from({ length: column.size }, (_, matchIndex) => {
              const match = column.matches?.[matchIndex];
              return (
                <div
                  key={matchIndex}
                  className="bracket-match"
                  style={
                    {
                      animationDelay: `${columnIndex * 0.15 + matchIndex * 0.06}s`,
                    } as CSSProperties
                  }
                >
                  <TeamRow
                    view={view}
                    language={language}
                    teamId={match?.teams[0] ?? null}
                    winner={match?.winner ?? null}
                  />
                  <TeamRow
                    view={view}
                    language={language}
                    teamId={match?.teams[1] ?? null}
                    winner={match?.winner ?? null}
                  />
                </div>
              );
            })}
          </div>
        </div>
      ))}

      <div className="bracket-col" role="listitem">
        <p className="bracket-col-title">
          <T k="bracket.champion" />
        </p>
        <div className="bracket-col-body">
          <div className="bracket-champion">
            <TrophyIcon className="size-9" />
            <span>{champion ? champion.name[language] : "?"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
