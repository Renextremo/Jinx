"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { forgetCurrentPage, previousPage, startLoading } from "../../lib/nav";
import { setRoomExit } from "../../lib/match";
import { MUSIC_FADE_OUT_MS, startMusic, stopMusic } from "../../lib/music";
import { callGame, profileOf, useClock, useRoom } from "../../lib/game/client";
import type { MessageKey } from "../../lib/messages";
import { leavePenalty } from "../../lib/catalog";
import {
  askToLeave,
  closePlayerCard,
  setMatchCost,
  stopAsking,
  useMatch,
} from "../../lib/match";
import { MESSAGES } from "../../lib/messages";
import { player, usePlayer } from "../../lib/player";
import { toast } from "../../lib/toast";
import { playSound } from "../../lib/sound";
import { HomeIcon } from "../Icons";
import T from "../T";
import Arena from "./Arena";
import Interlude from "./Interlude";
import LeaveDialog from "./LeaveDialog";
import PlayerCard from "./PlayerCard";
import Lobby from "./Lobby";
import Results from "./Results";
import Spectate from "./Spectate";
import MatchSettings from "./MatchSettings";
import OutJinxed from "./OutJinxed";
import { yourTeam } from "./shared";

/*
 * RoomScreen
 * ----------
 * Everything that happens at /room/CODE. It keeps the room up to date with
 * useRoom() and shows the right screen for the moment:
 *
 *   lobby                -> Lobby      (casual only)
 *   intro                -> Interlude  (meet your teammate, the bracket)
 *   play / overtime      -> Arena      (if your team is playing)
 *                        -> Spectate   (if you are waiting on other matches)
 *   break                -> Interlude  (stage results, next round countdown)
 *   knocked out / done   -> Results    (and your rewards are collected)
 *                           or Spectate, if you chose to keep watching
 */
export default function RoomScreen({ code }: { code: string }) {
  const { view, error, act, clockOffset } = useRoom(code.toUpperCase());
  const clock = useClock(clockOffset);
  // A poll can arrive between clock ticks. Never show a countdown based on
  // a time older than the view itself (which briefly showed 6 instead of 5).
  const now = view ? Math.max(clock, view.serverNow) : clock;
  const router = useRouter();
  const save = usePlayer();

  /* ---- Are you in the middle of a match? -----------------------------------
     While you are, the top bar hides its menus, and Home asks before
     leaving (see app/lib/match.ts). Being knocked out, or the game being
     over, ends the match for you. */
  const match = useMatch();
  const inMatch =
    !!view &&
    view.phase !== "lobby" &&
    view.phase !== "done" &&
    !!view.teams.find(
      (entry) => entry.members.includes(view.you) && entry.status !== "out",
    );
  const cost = inMatch ? view!.leaveCost : null;
  useEffect(() => {
    setMatchCost(cost);
  }, [cost]);
  useEffect(
    () => () => {
      setMatchCost(null); // leaving the page ends it
      closePlayerCard();
    },
    [],
  );

  // The background matches the kind of game: casual rooms sit by the night
  // pond, like the Casual screen; ranked games get the red sky. (SkyTheme.tsx
  // handles every other page.)
  const kind = view?.kind;
  useLayoutEffect(() => {
    if (kind === "ranked") document.documentElement.dataset.sky = "ranked";
    else delete document.documentElement.dataset.sky;
  }, [kind]);

  // The match music plays while a round is on (it starts right after the
  // 3 second countdown) and your team is still in. As the round's timer
  // runs out it fades away, reaching silence just as the time hits zero;
  // the next round starts it again. It also fades if you are knocked out or
  // leave.
  const roundOn = view?.phase === "play" || view?.phase === "overtime";
  const timeLeft = view?.phaseEndsAt ? view.phaseEndsAt - now : Infinity;
  const matchOn = inMatch && roundOn && timeLeft > MUSIC_FADE_OUT_MS;
  useEffect(() => {
    if (matchOn) startMusic();
    else stopMusic();
  }, [matchOn]);
  useEffect(() => () => stopMusic(), []);

  // Closing the tab or reloading mid-match: the browser asks "Leave site?".
  useEffect(() => {
    if (cost !== "points" && cost !== "strike") return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [cost]);

  // Rank points you would lose by leaving now (gentle for low ranks).
  const pointsAtStake =
    cost === "points" || cost === "strike"
      ? leavePenalty(save.rankPoints, cost === "strike")
      : 0;

  // After being knocked out you can choose to keep watching.
  const [watching, setWatching] = useState<string | null>(null);

  const team = view ? yourTeam(view) : undefined;
  const rewards = team?.rewards;
  const gameKey = view ? `${view.code}-${view.gameId}` : "";

  // Collect rewards (and record stats) the moment they appear. claimRewards
  // ignores a game it has already counted. The fanfare plays only the first
  // time: a win tune for champions, a sad trombone for everyone else.
  useEffect(() => {
    if (!gameKey || !rewards || !view || !team) return;
    const counted = player.claimRewards(gameKey, rewards, {
      kind: view.kind,
      mode: view.settings.mode,
      placement: team.placement,
      jinxes: team.totalJinxes,
      firstTryJinxes: team.firstTryJinxes,
      fastestJinx: team.fastestJinx,
    });
    if (counted) {
      const happy =
        view.settings.mode === "duo"
          ? team.totalJinxes > 0
          : team.placement === 1;
      playSound(happy ? "win" : "lose");
    }
    // Only re-run when a new game's rewards arrive.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameKey, rewards]);

  // A little "go!" sound when each round starts.
  const phaseKey = view
    ? `${view.gameId}-${view.stageIndex}-${view.phase}`
    : "";
  useEffect(() => {
    if (phaseKey.endsWith("-play") || phaseKey.endsWith("-overtime"))
      playSound("start");
  }, [phaseKey]);

  /* PLAY AGAIN in ranked. Against bots a fresh tournament starts right away:
     leave this one, ask the server for a new one, and go straight there.
     Against players you go back to the Ranked page to search again. */
  const [findingGame, setFindingGame] = useState(false);
  async function playAgain() {
    if (!view || findingGame) return;
    if (!view.vsBots) return leave();
    setFindingGame(true);
    startLoading();
    try {
      const problem = await act({ type: "leave" });
      if (problem) throw new Error(problem);
      const answer = await callGame({
        type: "queue",
        profile: profileOf(save),
        mode: "bots",
      });
      if (answer.queue?.roomCode)
        return router.push(`/room/${answer.queue.roomCode}`);
    } catch {
      // Fall through to the Ranked page, where the player can try again.
    }
    router.push("/ranked");
  }

  async function leave(to?: unknown) {
    // Leave buttons pass their click event in here, so only a real page
    // address counts as "where to go".
    const home =
      typeof to === "string"
        ? to
        : view?.kind === "ranked"
          ? "/ranked"
          : "/casual";
    const counts = cost === "strike";
    const problem = await act({ type: "leave" });
    // Already out of the room (or the room is gone): just go.
    const alreadyOut =
      problem === "error.notInRoom" || problem === "error.noRoom";
    if (problem && !alreadyOut) {
      toast({
        title: MESSAGES[problem as MessageKey] ?? MESSAGES["error.network"],
      });
      return;
    }
    // Leaving a ranked match early costs rank points (and this game can no
    // longer pay out rewards). This happens quietly: the player was warned
    // before leaving, so no "-X points" popup afterwards.
    if ((cost === "points" || cost === "strike") && view)
      player.leftMatch(gameKey, pointsAtStake);
    setMatchCost(null);
    // Walking out of a ranked game against people: say what it cost.
    if (counts) {
      const standing = await callGame({ type: "standing" })
        .then((answer) => answer.standing)
        .catch(() => undefined);
      if (standing) {
        const n = String(standing.strikes);
        const fill = (text: string) => text.replace("{n}", n);
        const body =
          MESSAGES[
            standing.banMsLeft > 0 ? "ranked.bannedToast" : "ranked.strikeToast"
          ];
        toast({
          title: {
            en: fill(MESSAGES["ranked.strikeTitle"].en),
            es: fill(MESSAGES["ranked.strikeTitle"].es),
          },
          body: { en: fill(body.en), es: fill(body.es) },
        });
      }
    }
    startLoading();
    // Leaving takes the room out of your history, so Back never brings you
    // into it again: if you came here from that page, step back to it;
    // otherwise the room's spot in history is replaced.
    if (previousPage() === home) router.back();
    else {
      forgetCurrentPage();
      router.replace(home);
    }
  }

  // Outside a match (waiting room or results), the top bar's Home and Back
  // also take you out of the room properly, so your seat frees up at once.
  const canExit = !!view && (view.phase === "lobby" || view.phase === "done");
  useEffect(() => {
    if (!canExit) return;
    setRoomExit((to) => leave(to ?? undefined));
    return () => setRoomExit(null);
    // leave() is rebuilt every render; the newest one is used when pressed.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canExit, view?.code]);

  // ---- Problems and loading ----
  if (!view) {
    return (
      <div className="page flex flex-col items-center gap-5 text-center">
        <section className="panel w-full max-w-md">
          <p className="panel-title !mb-2">
            <T k={(error as MessageKey) ?? "room.loading"} />
          </p>
          {error && (
            <Link href="/casual" className="btn mt-3">
              <HomeIcon /> <T k="room.home" />
            </Link>
          )}
        </section>
      </div>
    );
  }

  // A network hiccup while playing: say so, but keep showing the game.
  const banner = error && (
    <p className="notice mb-2 text-center" role="status">
      <T k={error as MessageKey} />
    </p>
  );

  // Came in while a game was on: you watch, and get a seat next game.
  // A full lobby: you are in the room, waiting for a seat to free up.
  const watcher = !view.seats.includes(view.you) && !team;
  const watcherBanner = watcher && (
    <p className="watch-banner" role="status">
      <T k={view.phase === "lobby" ? "room.fullWatching" : "room.watching"} />
    </p>
  );

  // Knocked out because the other team in your match Jinxed first.
  const yourMatch = view.stages[view.stageIndex]?.matches.find(
    (match) => !!team && match.teams.includes(team.id),
  );
  const rivalId = yourMatch?.teams.find((id) => id && id !== team?.id);
  const rival = view.teams.find((entry) => entry.id === rivalId);
  const outJinxed =
    team?.status === "out" &&
    !!rival &&
    rival.firstJinxAt !== null &&
    (team.firstJinxAt === null || rival.firstJinxAt < team.firstJinxAt);

  let screen;
  if (view.phase === "lobby") {
    screen = (
      <main className="page page-wide lobby-page">
        <Lobby view={view} act={act} />
      </main>
    );
  } else if (
    outJinxed &&
    (view.phase === "play" || view.phase === "overtime") &&
    watching !== gameKey
  ) {
    // The other team Jinxed first: your game, dimmed, with OUT-JINXED on
    // top, then SPECTATE or LEAVE.
    screen = (
      <>
        <Arena view={view} now={now} act={act} />
        <OutJinxed
          onSpectate={() => setWatching(gameKey)}
          onLeave={() => leave()}
        />
      </>
    );
  } else if (
    view.phase === "done" ||
    (team?.status === "out" && watching !== gameKey)
  ) {
    screen = (
      <Results
        view={view}
        act={act}
        onLeave={leave}
        onWatch={view.phase === "done" ? undefined : () => setWatching(gameKey)}
        onPlayAgain={view.kind === "ranked" ? playAgain : undefined}
        busy={findingGame}
      />
    );
  } else if (view.phase === "intro") {
    screen = <Interlude view={view} now={now} kind="intro" />;
  } else if (view.phase === "break") {
    screen = <Interlude view={view} now={now} kind="break" />;
  } else {
    const playing =
      !!team &&
      (view.phase === "play"
        ? team.status === "playing" || team.status === "through"
        : team.status === "playing");
    screen = playing ? (
      // Leaving mid-match is in the settings gear (top right).
      <Arena view={view} now={now} act={act} />
    ) : (
      // Not playing right now: watch the others live. Frogs who are out get
      // PLAY AGAIN and Leave buttons too.
      <Spectate
        view={view}
        now={now}
        onLeave={team?.status === "out" || !team ? leave : undefined}
        onPlayAgain={
          team?.status === "out" && view.kind === "ranked"
            ? playAgain
            : undefined
        }
        onSkip={view.canSkip ? () => act({ type: "skip" }) : undefined}
        busy={findingGame}
      />
    );
  }

  return (
    <>
      {banner}
      {watcherBanner}
      {screen}
      {/* The settings gear in the top right corner, during the game. */}
      {view.phase !== "lobby" && (
        <MatchSettings
          onLeave={() => {
            const home = view.kind === "ranked" ? "/ranked" : "/casual";
            // Mid-match the usual "Leave the match?" warning comes first.
            if (inMatch) askToLeave(home);
            else leave(home);
          }}
        />
      )}
      {/* Someone's profile card, opened by tapping their picture. */}
      {(() => {
        const shown = match.card
          ? view.players.find((entry) => entry.id === match.card)
          : undefined;
        return shown?.card ? (
          <PlayerCard
            player={shown}
            isYou={shown.id === view.you}
            onClose={closePlayerCard}
          />
        ) : null;
      })()}
      {match.asking && (
        <LeaveDialog
          cost={cost ?? "free"}
          points={pointsAtStake}
          teammateLeft={view.teammateLeft}
          onStay={stopAsking}
          onLeave={() => {
            const to = match.asking!;
            stopAsking();
            leave(to);
          }}
        />
      )}
    </>
  );
}
