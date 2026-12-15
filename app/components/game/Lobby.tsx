"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import type { RoomAction } from "../../lib/game/client";
import type { RoomView } from "../../lib/game/types";
import type { MessageKey } from "../../lib/messages";
import { useText } from "../../lib/player";
import { CopyIcon } from "../Icons";
import { copyText } from "../ShareRow";
import ChatPanel from "./ChatPanel";
import RulesPicker from "./RulesPicker";
import { teamColor } from "../../lib/team-colors";
import T, { ChunkyT } from "../T";
import { canOpenCard, showPlayerCard } from "../../lib/match";
import { FrogFace, findPlayer } from "./shared";

/*
 * Lobby
 * -----
 * The waiting room of a casual game.
 *
 *   - the room code, with a button that copies the room's link
 *   - the rules (only the leader can change them)
 *   - the teams (everyone is seated automatically)
 *   - the chat
 *   - START for the leader
 *
 * Every change is sent to the server with `act`, and everyone in the room
 * sees it on their next update.
 */

type Props = {
  view: RoomView;
  act: (action: RoomAction) => Promise<string | null>;
};

export default function Lobby({ view, act }: Props) {
  const t = useText();
  const [problem, setProblem] = useState<string | null>(null);
  const [copied, setCopied] = useState(false); // "Copied!" for a moment

  const isLeader = view.leaderId === view.you;
  const { settings } = view;
  const seated = view.seats.filter(Boolean).length;
  // Teams are laid out two per row (one for a duo), as many rows as needed.
  const teamCount = view.seats.length / 2;
  const duo = settings.mode === "duo";
  const teamCols = teamCount > 1 ? 2 : 1;
  const teamRows = Math.ceil(teamCount / teamCols);

  // Runs an action and shows its error, if any.
  async function run(action: RoomAction) {
    setProblem(await act(action));
  }

  // Why START would not work yet. Mirrors startProblem() in the server.
  let blocker: MessageKey | null = null;
  if (settings.mode === "duo") {
    if (!view.seats[0] || !view.seats[1]) blocker = "lobby.needTwo";
  } else {
    let fullTeams = 0;
    for (let i = 0; i < view.seats.length; i += 2) {
      const count = (view.seats[i] ? 1 : 0) + (view.seats[i + 1] ? 1 : 0);
      if (count === 1) blocker = "lobby.needPartner";
      if (count === 2) fullTeams++;
    }
    if (!blocker && fullTeams < 2) blocker = "lobby.needTeams";
  }

  const link =
    typeof window === "undefined"
      ? ""
      : `${window.location.origin}/room/${view.code}`;

  return (
    <div className="lobby-root">
      {/* Three columns on wide screens:
            left    the room code (with Copy link) and the rules
            middle  the teams
            right   the chat, as tall as the rest                    */}
      <div className="lobby-layout">
        <div className="lobby-side">
          {/* ---- Code, players, copy link ---- */}
          <section className="panel lobby-code">
            <span className="hint">
              <T k="room.code" />
            </span>
            <span className="code-chip">{view.code}</span>
            <span className="hint">
              <T
                k="room.players"
                values={{ n: seated, max: view.seats.length }}
              />
            </span>
            <button
              type="button"
              className="btn btn-dark btn-small"
              onClick={async () => {
                if (await copyText(link)) {
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1800);
                }
              }}
            >
              <CopyIcon /> <T k={copied ? "friends.copied" : "friends.copy"} />
            </button>
          </section>

          {/* ---- Rules ---- */}
          <section className="panel flex flex-col gap-4">
            <h2 className="panel-title !mb-0">
              <T k="room.rules" />
            </h2>
            {!isLeader && (
              <p className="hint">
                <T k="room.leaderOnly" />
              </p>
            )}

            <RulesPicker
              settings={settings}
              disabled={!isLeader}
              onChange={(change) => run({ type: "settings", settings: change })}
            />
          </section>
        </div>

        {/* ---- Teams and seats ---- */}
        <section className="panel lobby-teams">
          {/* The teams always fit in this box: more teams, smaller boxes. */}
          <div
            className={`team-grid ${duo ? "is-duo" : ""}`}
            style={{ "--cols": teamCols, "--rows": teamRows } as CSSProperties}
          >
            {Array.from({ length: view.seats.length / 2 }, (_, teamIndex) => {
              const seats = [teamIndex * 2, teamIndex * 2 + 1];
              const yours = seats.some((seat) => view.seats[seat] === view.you);
              return (
                <div
                  key={teamIndex}
                  className={`team-card ${yours ? "is-yours" : ""}`}
                  style={
                    duo
                      ? undefined
                      : ({
                          "--team": teamColor(teamIndex).color,
                        } as CSSProperties)
                  }
                >
                  {/* A 1v1 duo is just the two of you: no team name. */}
                  {!duo && (
                    <p className="team-card-title">
                      <T text={teamColor(teamIndex).name} />
                    </p>
                  )}
                  {seats.map((seat) => {
                    const player = findPlayer(view, view.seats[seat]);
                    if (!player) {
                      // Players are seated automatically, so an empty
                      // seat just waits for someone.
                      return (
                        <div key={seat} className="seat seat-empty">
                          <T k="room.open" />
                        </div>
                      );
                    }
                    const isYou = player.id === view.you;
                    return (
                      <div key={seat} className="seat">
                        {canOpenCard(player) ? (
                          <button
                            type="button"
                            className="face-btn"
                            aria-label={player.name}
                            onClick={() => showPlayerCard(player.id)}
                          >
                            <FrogFace
                              look={player.look}
                              className="size-11"
                              detail={duo ? 1 : 0.4}
                            />
                          </button>
                        ) : (
                          <FrogFace
                            look={player.look}
                            className="size-11"
                            detail={duo ? 1 : 0.4}
                          />
                        )}
                        {/* The name, with its tags underneath. */}
                        <span className="seat-info">
                          <span className="seat-name">{player.name}</span>
                          <span className="seat-tags">
                            {isYou && (
                              <span className="tag tag-yellow">
                                <T k="room.you" />
                              </span>
                            )}
                            {player.id === view.leaderId && (
                              <span className="tag">
                                <T k="room.leader" />
                              </span>
                            )}
                          </span>
                        </span>
                        {isLeader && !isYou && (
                          <button
                            type="button"
                            className="kick"
                            aria-label={`${t("room.kick")} ${player.name}`}
                            title={t("room.kick")}
                            onClick={() =>
                              run({ type: "kick", playerId: player.id })
                            }
                          >
                            ✕
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>

          {!settings.isPublic && blocker && (
            <p className="hint mt-4">
              <T k="lobby.publicTip" />
            </p>
          )}
        </section>

        {/* ---- Chat ---- */}
        <ChatPanel view={view} act={act} className="lobby-chat" />
      </div>

      {/* ---- Start / wait / leave ---- */}
      <section className="flex flex-col items-center gap-3 text-center">
        {isLeader ? (
          <>
            <button
              type="button"
              className={`push push-xl ${blocker ? "" : "push-idle"}`}
              disabled={!!blocker}
              aria-describedby="start-help"
              onClick={() => run({ type: "start" })}
            >
              <span className="push-cap">
                <ChunkyT k="room.start" />
              </span>
            </button>
            <p id="start-help" className="hint min-h-5">
              {blocker && <T k={blocker} />}
            </p>
          </>
        ) : (
          <p className="panel-title !mb-0">
            <T k="room.waitLeader" />
          </p>
        )}
        <p className="notice" aria-live="polite">
          {problem && <T k={problem as MessageKey} />}
        </p>
      </section>
    </div>
  );
}
