"use client";

import { useSyncExternalStore } from "react";
import { BOT_CARDS_FOR_TESTING } from "./config";
import { stopLoading } from "./nav";
import type { LeaveCost, PlayerView } from "./game/types";

/*
 * match.ts
 * --------
 * A tiny shared note about the match you are in, so parts of the page that
 * are not inside the game (like the top bar) can react to it.
 *
 *   cost     what leaving right now would cost you, or null when you are
 *            not in a match (then the top bar shows all its buttons)
 *   asking   where you want to go, while the "Leave the match?" box is open
 *   card     the id of the player whose profile card is open, if any
 *   missions may the Missions button show in this room? (Not while you are
 *            playing ranked.)
 *
 * The room screen keeps `cost` up to date. The top bar's Home button and
 * the game's Leave button call askToLeave(); the room screen shows the box.
 */
type MatchNote = {
  cost: LeaveCost | null;
  asking: string | null;
  card: string | null;
};

const EMPTY: MatchNote = {
  cost: null,
  asking: null,
  card: null,
};
let note: MatchNote = EMPTY;
const listeners = new Set<() => void>();

function update(next: Partial<MatchNote>) {
  note = { ...note, ...next };
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}


export function useMatch() {
  return useSyncExternalStore(
    subscribe,
    () => note,
    () => EMPTY,
  );
}

/* Called by the room screen whenever the match changes (null = no match). */
export function setMatchCost(cost: LeaveCost | null) {
  if (note.cost !== cost) update({ cost, asking: cost ? note.asking : null });
}

/* Opens the "Leave the match?" box. `to` is the page to go to after. */
export function askToLeave(to: string) {
  stopLoading(); // asking first, not moving yet: no loading screen
  update({ asking: to });
}

export function stopAsking() {
  update({ asking: null });
}

/* ---- Player cards ---------------------------------------------------------------
   Tapping a frog's picture in a game opens its profile card. Only real
   players can be tapped (and computer frogs too, while testing: see
   app/lib/config.ts). */
export function canOpenCard(player: PlayerView | undefined) {
  return !!player?.card && (!player.bot || BOT_CARDS_FOR_TESTING);
}

export function showPlayerCard(playerId: string) {
  update({ card: playerId });
}

export function closePlayerCard() {
  update({ card: null });
}

/*
 * Leaving a room from the top bar. While you are in a room's waiting room
 * (or looking at its results), RoomScreen registers a function here. The
 * top bar's Home and Back buttons call it, so you leave the room on the
 * server (freeing your seat) before the page changes.
 *   to = "/"   Home
 *   to = null  Back (to Casual or Ranked)
 */
let roomExit: ((to: string | null) => void) | null = null;
export function setRoomExit(handler: ((to: string | null) => void) | null) {
  roomExit = handler;
}
export function exitRoom(to: string | null) {
  if (!roomExit) return false;
  roomExit(to);
  return true;
}
