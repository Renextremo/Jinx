"use client";

import type { RoomAction } from "../../lib/game/client";
import type { RoomView } from "../../lib/game/types";
import { MESSAGES } from "../../lib/messages";
import type { MessageKey } from "../../lib/messages";
import { beginnerBonus, boostRewards, usePlayer } from "../../lib/player";
import { levelFor, rankPlaceRewards } from "../../lib/catalog";
import Frog from "../Frog";
import { DoorIcon, FlyIcon, HatStarIcon, HomeIcon, TrophyIcon } from "../Icons";
import T, { ChunkyT } from "../T";
import CountUp from "../CountUp";
import RankResult from "./RankResult";
import XpMeter from "./XpMeter";
import Bracket from "./Bracket";
import { Confetti, findPlayer, findTeam, yourTeam } from "./shared";

/*
 * Results
 * -------
 * The end of the road: either the whole game is over, or your team was
 * knocked out and the others are still playing.
 *
 * Shows the champions on a podium, where you finished, and what you earned.
 * Ranked games have two boxes side by side: your rank, and your rewards.
 * The rewards are added to your save by RoomScreen, only once per game.
 */

const PLACE_TEXT: Record<number, MessageKey> = {
  1: "result.place1",
  2: "result.place2",
  3: "result.place3",
  5: "result.place5",
};

type Props = {
  view: RoomView;
  act: (action: RoomAction) => Promise<string | null>;
  onLeave: () => void;
  onWatch?: () => void; // only while the tournament is still going
  onPlayAgain?: () => void; // ranked: straight into a new tournament
  busy?: boolean; // the new tournament is being found
};

export default function Results({
  view,
  act,
  onLeave,
  onWatch,
  onPlayAgain,
  busy,
}: Props) {
  const save = usePlayer();
  const language = save.settings.language;
  const team = yourTeam(view);
  // What you earned, with the beginner bonus. Once the game is counted, the
  // bonus used is kept in your history, so the numbers do not change when
  // these rewards push you up a level.
  const counted = save.history.find(
    (entry) => entry.id === `${view.code}-${view.gameId}`,
  );
  const bonus = counted?.bonus ?? beginnerBonus(levelFor(save.xp).level);
  // Ranked rewards also depend on your rank when the game ended.
  const ranked =
    team?.rewards && view.kind === "ranked"
      ? rankPlaceRewards(team.placement, counted?.rankBefore ?? save.rankPoints)
      : team?.rewards;
  const rewards = ranked ? boostRewards(ranked, bonus) : null;
  const isDuo = view.settings.mode === "duo";
  const isOver = view.phase === "done";
  const isLeader = view.leaderId === view.you;

  // The champions: the winner of the last stage, once it is decided.
  const lastStage = view.stages[view.stages.length - 1];
  const champions =
    isOver && !isDuo
      ? findTeam(view, lastStage?.matches[0]?.winner)
      : undefined;
  const youWon = !!team && champions?.id === team.id;

  return (
    <div className="page flex flex-col items-center gap-6 text-center">
      {youWon && <Confetti />}

      {/* ---- Headline ---- */}
      {isDuo ? (
        <h1 className="page-title !mb-0">
          {team?.totalJinxes ? (
            <ChunkyT k="result.duoTitle" values={{ n: team.totalJinxes }} />
          ) : (
            <ChunkyT k="result.duoZero" />
          )}
        </h1>
      ) : youWon ? (
        <h1 className="page-title !mb-0">
          <ChunkyT k="result.champions" />
        </h1>
      ) : !isOver ? (
        <h1 className="page-title !mb-0">
          <ChunkyT k="result.out" />
        </h1>
      ) : null}

      {/* ---- Podium ---- */}
      {(champions || isDuo) && (
        <div className="flex flex-col items-center gap-2">
          <div className="podium">
            {(champions ?? team)?.members.map((id, index) => {
              const player = findPlayer(view, id);
              return player ? (
                <div
                  key={id}
                  className={`podium-frog ${index === 0 ? "is-flipped" : ""}`}
                >
                  <Frog look={player.look} detail={0.5} className="w-full" />
                </div>
              ) : null;
            })}
          </div>
          {champions && !youWon && (
            <p className="panel-title !mb-0 flex items-center gap-2">
              <TrophyIcon className="size-7" />
              <T
                k="result.winner"
                values={{ team: champions.name[language] }}
              />
            </p>
          )}
          {champions && youWon && (
            <p className="panel-title !mb-0">{champions.name[language]}</p>
          )}
        </div>
      )}

      {/* ---- Where you finished ---- */}
      {!isDuo && team?.placement && (
        <p className="setting-name">
          <T
            k="result.place"
            values={{ place: placeText(team.placement, language) }}
          />
        </p>
      )}
      {isDuo && (
        <p className="hint">
          <T k={team?.totalJinxes ? "result.duoHelp" : "result.duoZeroHelp"} />
        </p>
      )}

      {/* ---- Rewards ---- */}
      {rewards && (
        <div className={view.kind === "ranked" ? "result-split" : "contents"}>
          {view.kind === "ranked" && (
            <RankResult
              points={save.rankPoints}
              change={counted?.rankChange ?? rewards.rankPoints}
            />
          )}
          <section className="panel w-full max-w-xl">
            <h2 className="panel-title">
              <T k="result.rewards" />
            </h2>
            <div className="reward-grid">
              <div className="reward">
                <FlyIcon />
                <CountUp
                  className="reward-value"
                  value={rewards.flies}
                  delay={350}
                />
                <span className="hint">
                  <T k="result.flies" />
                </span>
              </div>
              <div className="reward">
                <HatStarIcon />
                <CountUp
                  className="reward-value"
                  value={rewards.xp}
                  delay={500}
                />
                <span className="hint">
                  <T k="result.xp" />
                </span>
              </div>
            </div>
            {/* The XP bar filling up (and maybe a LEVEL UP!). Shown once the
                game has been counted, so we know where your XP started. */}
            {counted?.xp !== undefined && (
              <XpMeter
                key={counted.id}
                startXp={save.xp - counted.xp}
                gainedXp={counted.xp}
              />
            )}
          </section>
        </div>
      )}

      {/* ---- What next ---- */}
      <div className="flex flex-col items-center gap-3">
        {isOver &&
          view.kind === "casual" &&
          (isLeader ? (
            <button
              type="button"
              className="push push-xl push-idle"
              onClick={() => act({ type: "again" })}
            >
              <span className="push-cap">
                <ChunkyT k="result.again" />
              </span>
            </button>
          ) : (
            <p className="panel-title !mb-0">
              <T k="result.waitAgain" />
            </p>
          ))}
        {/* Ranked: PLAY AGAIN whether you won, lost, or were knocked out
            while the others are still playing. */}
        {onPlayAgain && (
          <button
            type="button"
            className="push push-xl push-idle"
            onClick={onPlayAgain}
            disabled={busy}
            aria-busy={busy}
          >
            <span className="push-cap">
              <ChunkyT k={busy ? "watch.finding" : "result.again"} />
            </span>
          </button>
        )}
        <div className="flex flex-wrap justify-center gap-3">
          {onWatch && (
            <button type="button" className="btn" onClick={onWatch}>
              <T k="result.watch" />
            </button>
          )}
          <button type="button" className="btn btn-dark" onClick={onLeave}>
            {view.kind === "ranked" ? <HomeIcon /> : <DoorIcon />}{" "}
            <T k={view.kind === "ranked" ? "room.home" : "result.leave"} />
          </button>
        </div>
      </div>

      {/* ---- Final bracket ---- */}
      {!isDuo && (
        <section className="panel w-full">
          <Bracket view={view} />
        </section>
      )}
    </div>
  );
}

/* "1st", "2nd"... in the player's language, to drop into "You finished {place}". */
function placeText(placement: number, language: "en" | "es") {
  return MESSAGES[PLACE_TEXT[placement] ?? "result.place5"][language];
}
