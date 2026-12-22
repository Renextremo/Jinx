import type { Attempt, MatchReason } from "./types";

/*
 * tally.ts
 * --------
 * How a match is decided when the round ends, and how long each step of the
 * results screen takes. The server (server.ts) uses it to pick who passes and
 * the browser (Tally.tsx) to show why, so the two always agree.
 *
 *   1. more Jinxes
 *   2. both Jinxed the same number of times:
 *        a. fewer tries to make them
 *        b. the same tries: whoever Jinxed first
 *   3. nobody Jinxed, not even in overtime: every link scores points,
 *      warm = 1 and hot = 2
 *        a. more points
 *        b. the same points: whoever reached them first
 *        c. no points at all: whoever revealed their first words first
 *   4. nobody said a single word: luck
 */

/* What decide() needs to know about a team's round. */
export type Played = {
  attempts: Attempt[];
  jinxes: number;
  firstJinxAt: number | null;
};

/* Points for how close two words were. (Cold or unknown = 0.) */
export const pointsOf = (attempt: Attempt) =>
  attempt.jinx ? 0 : (attempt.close ?? 0);

/* All the points of a round, and when the last one was scored. */
export function pointsIn(attempts: Attempt[]) {
  let points = 0;
  let at: number | null = null;
  for (const attempt of attempts) {
    if (pointsOf(attempt) === 0) continue;
    points += pointsOf(attempt);
    at = attempt.at;
  }
  return { points, at };
}

/* Tries needed for all the Jinxes: misses after the last one don't count. */
export const triesIn = (attempts: Attempt[]) =>
  attempts.reduce(
    (tries, attempt, index) => (attempt.jinx ? index + 1 : tries),
    0,
  );

/* Who is ahead of two teams that both Jinxed the same number of times?
   Negative = a, positive = b. */
export const compareJinxes = (a: Played, b: Played) =>
  triesIn(a.attempts) - triesIn(b.attempts) ||
  (a.firstJinxAt ?? 0) - (b.firstJinxAt ?? 0);

/* Decides a match. `winner` is 0 for team a and 1 for team b, or null if
   nobody Jinxed: that means overtime or, after overtime, decideByPoints. */
export function decide(
  a: Played,
  b: Played,
): { winner: 0 | 1; reason: MatchReason } | null {
  if (a.jinxes !== b.jinxes)
    return {
      winner: a.jinxes > b.jinxes ? 0 : 1,
      reason: Math.min(a.jinxes, b.jinxes) === 0 ? "only" : "more",
    };
  if (a.jinxes === 0) return null;
  const order = compareJinxes(a, b);
  if (order === 0) return decideByPoints(a, b); // the same to the millisecond
  return {
    winner: order < 0 ? 0 : 1,
    reason:
      triesIn(a.attempts) !== triesIn(b.attempts) ? "fewerTries" : "faster",
  };
}

/* The last resort: the points of every link. */
export function decideByPoints(
  a: Played,
  b: Played,
): { winner: 0 | 1; reason: MatchReason } {
  const [scoreA, scoreB] = [pointsIn(a.attempts), pointsIn(b.attempts)];
  if (scoreA.points !== scoreB.points)
    return { winner: scoreA.points > scoreB.points ? 0 : 1, reason: "points" };
  const reason = scoreA.points > 0 ? "pointsFirst" : "wordsFirst";
  const [timeA, timeB] = [a, b].map(
    (team) =>
      (reason === "pointsFirst"
        ? pointsIn(team.attempts).at
        : team.attempts[0]?.at) ?? Infinity,
  );
  if (timeA !== timeB) return { winner: timeA < timeB ? 0 : 1, reason };
  return { winner: Math.random() < 0.5 ? 0 : 1, reason: "coin" };
}

/* ---- The show ------------------------------------------------------------------- */

/* When things happen, in milliseconds. */
export const COUNT_AT = 1200; // the teams have walked in
const COUNT_EACH = 450; // one Jinx star...
const COUNT_MOST = 2200; // ...but the whole count never takes longer
const PAUSE = 700; // a breath before the next step
const LINK_EACH = 650; // one link of each team...
const LINKS_MOST = 7500; // ...but all of them never take longer
export const LINKS_AT = 900; // time to read what is being counted
export const CLOCK_MS = 2000; // the clock that shows who was first
const VERDICT_MS = 3600; // time to enjoy (or not) the result
const SHORTEST = 9000;

const BY_TRIES: (MatchReason | null)[] = ["fewerTries", "faster"];
const BY_POINTS: (MatchReason | null)[] = [
  "points",
  "pointsFirst",
  "wordsFirst",
];

/* Which steps the results of a match have, and when each one starts. */
export function tallyPlan(reason: MatchReason | null, teams: Played[]) {
  const most = Math.max(0, ...teams.map((team) => team.jinxes));
  const countEach = Math.min(COUNT_EACH, COUNT_MOST / Math.max(1, most));
  const linksAt = COUNT_AT + countEach * most + PAUSE;

  // The links are only shown when they decide something.
  const counting = BY_TRIES.includes(reason)
    ? ("tries" as const)
    : BY_POINTS.includes(reason)
      ? ("points" as const)
      : null;
  const links = teams.map((team) =>
    counting === "tries"
      ? team.attempts.slice(0, triesIn(team.attempts))
      : counting === "points"
        ? team.attempts
        : [],
  );
  const rows = Math.max(0, ...links.map((list) => list.length));
  const linkEach = Math.min(LINK_EACH, LINKS_MOST / Math.max(1, rows));
  const clockAt = linksAt + (counting ? LINKS_AT + linkEach * rows + PAUSE : 0);

  // The time of each team, when being first is what decides.
  const times =
    reason === "faster"
      ? teams.map((team) => team.firstJinxAt)
      : reason === "pointsFirst"
        ? teams.map((team) => pointsIn(team.attempts).at)
        : reason === "wordsFirst"
          ? teams.map((team) => team.attempts[0]?.at ?? null)
          : null;
  const verdictAt = clockAt + (times ? CLOCK_MS + PAUSE : 0);

  return {
    most,
    countEach,
    counting,
    links,
    rows,
    linksAt,
    linkEach,
    times,
    clockAt,
    verdictAt,
    total: Math.max(SHORTEST, verdictAt + VERDICT_MS),
  };
}
