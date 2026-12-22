"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { levelFor } from "../catalog";
import { usePlayer, useReady } from "../player";
import type { Save } from "../player";
import type { Action } from "./server";
import type { PondView, Profile, QueueView, RoomView, Standing } from "./types";

/*
 * client.ts
 * ---------
 * How the browser talks to the game server.
 *
 *   useRoom(code)   keeps a room up to date by asking the server about once
 *                   a second ("polling"), and gives back a way to act in it
 *   useClock(view)  the current time on the SERVER's clock, ticking, so
 *                   every player sees the same countdown
 *   callGame(...)   sends one action
 */

/* ---- Who am I? ---------------------------------------------------------------
   Each browser gets a long random secret, saved in localStorage. The server
   uses it to know which player is which. It is never shown to anyone.     */
const TOKEN_KEY = "jinx-token";
let visitToken = "";

export function getToken() {
  if (visitToken) return visitToken;
  let token = "";
  try {
    token = localStorage.getItem(TOKEN_KEY) ?? "";
  } catch {
    // Storage blocked: a new token is used for this visit only.
  }
  if (token.length < 16) {
    const bytes = new Uint8Array(18);
    crypto.getRandomValues(bytes);
    token = Array.from(bytes, (byte) =>
      byte.toString(16).padStart(2, "0"),
    ).join("");
    try {
      localStorage.setItem(TOKEN_KEY, token);
    } catch {
      // Same as above.
    }
  }
  visitToken = token;
  return visitToken;
}

/* What other players see about you. */
export function profileOf(save: Save): Profile {
  return {
    name: save.name,
    look: save.look,
    language: save.settings.language,
    rankPoints: save.rankPoints,
    frame: save.frame,
    card: {
      level: levelFor(save.xp).level,
      rankPoints: save.rankPoints,
      frame: save.frame,
      friendCode: save.friendCode,
      stats: {
        games: save.stats.games,
        wins: save.stats.wins,
        rankedGames: save.stats.rankedGames,
        jinxes: save.stats.jinxes,
        firstTryJinxes: save.stats.firstTryJinxes,
        fastestJinx: save.stats.fastestJinx,
      },
      achievements: save.achievements,
    },
  };
}

/* An error from the server, carrying a text key from messages.ts. */
export class PlayError extends Error {
  constructor(public key: string) {
    super(key);
  }
}

type Answer = {
  view?: RoomView;
  code?: string;
  queue?: QueueView;
  standing?: Standing;
  pond?: PondView;
  error?: string;
};

/* Sends one action to the server and returns its answer. */
export async function callGame(action: Action, signal?: AbortSignal): Promise<Answer> {
  let response: Response;
  try {
    response = await fetch("/api/game", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: getToken(), action }),
      signal: signal
        ? AbortSignal.any([signal, AbortSignal.timeout(12000)])
        : AbortSignal.timeout(12000),
      cache: "no-store",
    });
  } catch {
    throw new PlayError("error.network");
  }
  const answer: Answer = await response
    .json()
    .catch(() => ({ error: "error.bad" }));
  if (answer.error) throw new PlayError(answer.error);
  if (!response.ok) throw new PlayError("error.bad");
  return answer;
}

/* Errors that mean "stop trying, this room is not for you". */
const FINAL_ERRORS = new Set([
  "error.noRoom",
  "error.started",
  "error.full",
  "error.rankedPrivate",
  "error.notInRoom",
]);

/* Room actions, without the room code (useRoom adds it). */
export type RoomAction =
  | { type: "seat"; seat: number }
  | { type: "settings"; settings: Partial<RoomView["settings"]> }
  | { type: "kick"; playerId: string }
  | { type: "start" }
  | { type: "submit"; word: string; autocorrect?: boolean }
  | { type: "again" }
  | { type: "emote"; emote: import("./types").Emote }
  | { type: "chat"; text: string }
  | { type: "skip" }
  | { type: "devWin" } // testing only (see devWin in server.ts)
  | { type: "leave" };

/*
 * Joins a room and keeps it up to date.
 *
 *   const { view, error, act } = useRoom("KQZPM");
 *   act({ type: "submit", word: "moon" });
 */
export function useRoom(code: string) {
  const save = usePlayer();
  const ready = useReady();
  const [view, setView] = useState<RoomView | null>(null);
  const [error, setError] = useState<string | null>(null);
  const clockOffset = useRef(0);
  const stopped = useRef(false);
  const generation = useRef(0);
  const latest = useRef(-Infinity);

  // The profile is read through a ref so a name change does not restart
  // the polling loop.
  const profile = useRef(profileOf(save));
  useEffect(() => {
    profile.current = profileOf(save);
  }, [save]);

  const receive = useCallback((next: RoomView) => {
    if (next.serverNow < latest.current) return;
    latest.current = next.serverNow;
    clockOffset.current = next.serverNow - Date.now();
    setView(next);
    setError(null);
  }, []);

  useEffect(() => {
    if (!ready) return;
    stopped.current = false;
    latest.current = -Infinity;
    const controller = new AbortController();
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout>;

    async function poll(first: boolean) {
      if (cancelled || stopped.current) return;
      const requestedAt = generation.current;
      try {
        // The first request joins the room (or just looks, if already in).
        const answer = await callGame(
          first
            ? { type: "join", code, profile: profile.current }
            : { type: "view", code },
          controller.signal,
        );
        if (!cancelled && !stopped.current && requestedAt === generation.current && answer.view)
          receive(answer.view);
      } catch (problem) {
        if (cancelled || stopped.current) return;
        const key = problem instanceof PlayError ? problem.key : "error.bad";
        if (requestedAt === generation.current) {
          setError(key);
          if (FINAL_ERRORS.has(key)) stopped.current = true;
        }
      }
      if (cancelled || stopped.current) return;
      // Ask often while you are looking, rarely when the tab is hidden.
      timer = setTimeout(() => poll(false), document.hidden ? 4000 : 650);
    }

    poll(true);
    return () => {
      cancelled = true;
      controller.abort();
      clearTimeout(timer);
    };
  }, [code, ready, receive]);

  /* Does something in the room. Gives back an error key, or null if it worked. */
  const act = useCallback(
    async (action: RoomAction) => {
      const requestedAt = ++generation.current;
      try {
        const answer = await callGame({ ...action, code } as Action);
        if (action.type === "leave") stopped.current = true;
        if (requestedAt === generation.current && answer.view) receive(answer.view);
        return null;
      } catch (problem) {
        if (action.type === "leave") stopped.current = false;
        return problem instanceof PlayError ? problem.key : "error.bad";
      }
    },
    [code, receive],
  );

  return { view, error, act, clockOffset };
}

/* The server's clock, updated several times a second. */
export function useClock(clockOffset: { current: number }, every = 200) {
  const [now, setNow] = useState(0);
  useEffect(() => {
    const tick = () => setNow(Date.now() + clockOffset.current);
    tick();
    const timer = setInterval(tick, every);
    return () => clearInterval(timer);
  }, [clockOffset, every]);
  return now;
}

/* Seconds left until a moment on the server's clock (never below 0). */
export const secondsLeft = (until: number | null, now: number) =>
  until === null ? 0 : Math.max(0, Math.ceil((until - now) / 1000));
