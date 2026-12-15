"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { callGame, PlayError, profileOf } from "../../lib/game/client";
import type { PondView, RoomListing } from "../../lib/game/types";
import type { MessageKey } from "../../lib/messages";
import { startLoading, stopLoading } from "../../lib/nav";
import { usePlayer, useText } from "../../lib/player";
import { EyeIcon, FriendsIcon, HomeIcon } from "../Icons";
import T, { ChunkyT } from "../T";
import { FrogFace } from "./shared";

/*
 * CasualScreen
 * ------------
 * The Casual page, in two columns on wide screens:
 *
 *   left   Join by code (type it and go), and HOST (makes a room right
 *          away)
 *   right  Open rooms: every public room, named after its host. Tap one to
 *          join. If it is full or a game is on, you watch, and get a seat
 *          for the next game.
 *
 * Chat lives inside rooms only. The room list is refreshed every 2 seconds.
 */
const POLL_MS = 2000;

export default function CasualScreen() {
  const t = useText();
  const save = usePlayer();
  const [pond, setPond] = useState<PondView | null>(null);
  const [problem, setProblem] = useState<MessageKey | null>(null);
  const [hosting, setHosting] = useState(false);
  const router = useRouter();

  /* HOST makes a new room on the server and opens it. The rules are
     changed inside the room. */
  async function host() {
    if (hosting) return;
    setHosting(true);
    setProblem(null);
    startLoading(); // the loading screen covers the wait for the server
    try {
      const answer = await callGame({ type: "create", profile: profileOf(save) });
      router.push(`/room/${answer.code}`);
    } catch (error) {
      stopLoading();
      setProblem(
        (error instanceof PlayError ? error.key : "error.bad") as MessageKey,
      );
    } finally {
      // Next.js keeps this page around when you leave it. Turn the button
      // back on, or it would still be disabled when you come back.
      setHosting(false);
    }
  }

  // Keep the room list fresh while this page is open.
  useEffect(() => {
    let stopped = false;
    let timer: ReturnType<typeof setTimeout>;
    async function check() {
      try {
        const answer = await callGame({ type: "pond" });
        if (!stopped && answer.pond) setPond(answer.pond);
      } catch {
        // A hiccup: try again next time.
      }
      if (!stopped) timer = setTimeout(check, POLL_MS);
    }
    check();
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="casual-layout">
      {/* ---- Left: join by code, host, rules ---- */}
      <div className="casual-side">
        <CodeBox onProblem={setProblem} />
        {problem && (
          <p className="notice text-center" role="alert">
            <T k={problem} />
          </p>
        )}

        <section className="panel casual-host">
          <span className="hub-icon">
            <HomeIcon />
          </span>
          <h2 className="panel-title !mb-0">
            <T k="casual.hostTitle" />
          </h2>
          <p className="hint">
            <T k="casual.hostCardHelp" />
          </p>
          <button
            type="button"
            className="push push-sm"
            onClick={host}
            disabled={hosting}
          >
            <span className="push-cap !px-7 !text-xl">
              <ChunkyT k="casual.hostButton" />
            </span>
          </button>
        </section>

      </div>

      {/* ---- Right: open rooms ---- */}
      <section className="panel casual-rooms">
        <div className="casual-rooms-head">
          <h2 className="panel-title !mb-0">
            <T k="casual.roomsTitle" />
          </h2>
          {pond && <span className="rooms-count">{pond.rooms.length}</span>}
        </div>
        <p className="hint">
          <T k="casual.roomsHelp" />
        </p>
        <ul className="room-list" aria-busy={!pond}>
          {pond && pond.rooms.length === 0 && (
            <li className="room-empty">
              <T k="casual.roomsEmpty" />
            </li>
          )}
          {pond?.rooms.map((room) => (
            <li key={room.code}>
              <RoomRow
                room={room}
                label={t("casual.roomOf", { name: room.host })}
              />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

/* "Join by code": type the 5 letters and press Enter (or JOIN). */
function CodeBox({
  onProblem,
}: {
  onProblem: (key: MessageKey | null) => void;
}) {
  const t = useText();
  const router = useRouter();
  const [code, setCode] = useState("");

  function join(event: React.FormEvent) {
    event.preventDefault(); // stop the page from reloading
    const clean = code.trim().toUpperCase();
    if (!/^[A-Z]{5}$/.test(clean)) {
      onProblem("casual.codeInvalid");
      return;
    }
    startLoading();
    router.push(`/room/${clean}`);
  }

  return (
    <section className="panel casual-code">
      <h2 className="panel-title !mb-0">
        <T k="casual.codeTitle" />
      </h2>
      <form className="casual-code-form" onSubmit={join}>
        <input
          className="code-input"
          value={code}
          maxLength={5}
          placeholder="ABCDE"
          aria-label={t("casual.codeLabel")}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="characters"
          spellCheck={false}
          onChange={(event) => {
            setCode(event.target.value.replace(/[^a-z]/gi, "").toUpperCase());
            onProblem(null);
          }}
        />
        <button type="submit" className="push push-sm">
          <span className="push-cap !px-7 !text-xl">
            <ChunkyT k="casual.joinButton" />
          </span>
        </button>
      </form>
    </section>
  );
}

/* One room in the list. The whole row is the button that joins it. A full
   room or a game in progress is still open: you go in to watch. */
function RoomRow({ room, label }: { room: RoomListing; label: string }) {
  const playing = room.status === "playing";
  const full = room.players >= room.max;
  const watch = playing || full;
  return (
    <Link
      href={`/room/${room.code}`}
      className={`room-row ${playing ? "is-playing" : ""} ${full ? "is-full" : ""}`}
    >
      <FrogFace look={room.hostLook} className="size-12" />
      <span className="room-row-main">
        <span className="room-row-name">{label}</span>
        <span className="room-row-tags">
          <span className="code-chip room-code">{room.code}</span>
          <span className="tag">
            <T k={room.mode === "duo" ? "room.duo" : "room.tournament"} />
          </span>
          <span className="tag">{room.roundSeconds}s</span>
        </span>
      </span>
      <span className="room-row-side">
        <span className={`room-status ${playing ? "is-playing" : ""}`}>
          <i aria-hidden="true" />
          <T
            k={
              playing ? "casual.playing" : full ? "casual.full" : "casual.inLobby"
            }
          />
        </span>
        <span className="room-players">
          <FriendsIcon />
          {room.players}/{room.max}
          {room.watchers > 0 && (
            <span className="room-watchers">
              <EyeIcon />
              {room.watchers}
            </span>
          )}
        </span>
        <span className="room-go">
          <T k={watch ? "casual.watchRoom" : "casual.joinRoom"} />
        </span>
      </span>
    </Link>
  );
}
