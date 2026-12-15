import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import path from "node:path";
import { checkWord, conceptOf, wordKey } from "../words";
import type { LearnedHint } from "../words";

/*
 * learning.ts  (server only)
 * -----------
 * The frogs' memory. Every time real players reveal their words, the game
 * writes down what people said for those two clue words:
 *
 *     "water" + "fire"  ->  steam ×7, smoke ×2, dragon ×1
 *
 * Next time a bot sees "water" and "fire", it remembers what PEOPLE tend to
 * answer and leans towards that, so it guesses more like a person would.
 * It also remembers single words ("fire" often leads to "hot", "smoke"),
 * which helps with pairs nobody has played yet, and what people like to
 * open a chain with.
 *
 * Only real players teach it (never bots, or they would just teach
 * themselves), and only words that pass the word rules: no rude words, no
 * keyboard mashing. A word the built-in brain does not know (say, a new
 * movie) is only used once at least two different people have said it, so
 * one person cannot teach the frogs nonsense.
 *
 * The memory is kept in a file, data/jinx-learned.json, so it lasts when the
 * server restarts. If the file cannot be written (some hosting does not
 * allow it), the frogs still learn, but forget on restart.
 */

type Entry = {
  word: string; // how to show it (for a word the brain does not know)
  n: number; // how many times it was said (a Jinx counts double)
  people: string[]; // a few anonymous ids of who said it (to count different people)
  jinx: number; // how many times it was a Jinx
  at: number; // when it was last said
};
type Answers = Record<string, Entry>;
type Memory = {
  version: 1;
  responses: number; // every word ever learned
  pairs: Record<string, Answers>; // "idea+idea" -> answers
  links: Record<string, Answers>; // one clue idea -> answers
  openers: Answers; // first words of a chain
};

const FILE = path.join(process.cwd(), "data", "jinx-learned.json");
const SAVE_DELAY_MS = 4000; // save at most every few seconds
const MAX_ANSWERS = 40; // remembered answers per pair or word
const MAX_PAIRS = 60000; // the oldest pairs are forgotten past this
const PEOPLE_KEPT = 8;

/* ---- The memory itself (one copy, kept across hot reloads) ------------------ */
const holder = globalThis as unknown as {
  __jinxLearned?: Memory;
  __jinxSaveTimer?: unknown;
};

function memory(): Memory {
  if (!holder.__jinxLearned) {
    holder.__jinxLearned = {
      version: 1,
      responses: 0,
      pairs: {},
      links: {},
      openers: {},
    };
    try {
      const saved = JSON.parse(readFileSync(FILE, "utf8")) as Memory;
      if (saved?.version === 1) holder.__jinxLearned = saved;
    } catch {
      // No memory yet: start fresh.
    }
  }
  return holder.__jinxLearned;
}

function saveSoon() {
  if (holder.__jinxSaveTimer) return;
  holder.__jinxSaveTimer = setTimeout(() => {
    holder.__jinxSaveTimer = undefined;
    try {
      mkdirSync(path.dirname(FILE), { recursive: true });
      // Write to a spare file first, then swap it in, so a crash halfway
      // through never leaves a broken memory file behind.
      writeFileSync(`${FILE}.tmp`, JSON.stringify(memory()));
      renameSync(`${FILE}.tmp`, FILE);
    } catch {
      // Cannot save here: keep learning in memory only.
    }
  }, SAVE_DELAY_MS);
}

/* ---- Turning words into "ideas" -----------------------------------------------
   Words the brain knows are stored by meaning, so "fish", "fishes" and "pez"
   all count as the same answer. Other words are stored by spelling.          */
function ideaOf(word: string) {
  const concept = conceptOf(word);
  return concept ? concept.id : `w:${wordKey(word)}`;
}
const isKnown = (idea: string) => !idea.startsWith("w:");
const pairKey = (ideas: string[]) => [...ideas].sort().join("+");

/* An anonymous id for a player: enough to tell people apart, nothing more. */
const personOf = (token: string) =>
  createHash("sha256").update(token).digest("hex").slice(0, 10);

function remember(
  answers: Answers,
  idea: string,
  word: string,
  weight: number,
  person: string,
  jinx: boolean,
  now: number,
) {
  const entry = (answers[idea] ??= {
    word,
    n: 0,
    people: [],
    jinx: 0,
    at: now,
  });
  entry.n += weight;
  entry.at = now;
  if (jinx) entry.jinx++;
  if (!entry.people.includes(person) && entry.people.length < PEOPLE_KEPT)
    entry.people.push(person);
  // Keep each list short: forget the answers said least.
  const keys = Object.keys(answers);
  if (keys.length > MAX_ANSWERS) {
    const weakest = keys.reduce((low, key) =>
      answers[key].n < answers[low].n ? key : low,
    );
    if (weakest !== idea) delete answers[weakest];
  }
}

/*
 * Learns from one reveal.
 *   previous   the two clue words (empty for the first word of a chain)
 *   said       what each REAL player typed, with their secret token
 *   jinx       did they match?
 */
export function learnFrom(
  previous: string[],
  said: { word: string; token: string }[],
  jinx: boolean,
  now = Date.now(),
) {
  const mind = memory();
  const clueIdeas = previous.map(ideaOf);
  const weight = jinx ? 2 : 1;
  let learned = false;

  for (const { word, token } of said) {
    const clean = word.trim();
    if (checkWord(clean, []) !== null) continue; // only real, friendly words
    const idea = ideaOf(clean);
    if (clueIdeas.includes(idea)) continue; // just repeating a clue
    const person = personOf(token);
    const shown = conceptOf(clean)?.en ?? clean.toLowerCase();

    if (clueIdeas.length === 0) {
      remember(mind.openers, idea, shown, weight, person, jinx, now);
    } else {
      const key = pairKey(clueIdeas);
      remember(
        (mind.pairs[key] ??= {}),
        idea,
        shown,
        weight,
        person,
        jinx,
        now,
      );
      for (const clue of new Set(clueIdeas)) {
        remember(
          (mind.links[clue] ??= {}),
          idea,
          shown,
          weight,
          person,
          jinx,
          now,
        );
      }
    }
    mind.responses++;
    learned = true;
  }

  if (!learned) return;
  // Very old, rarely played pairs are forgotten once the memory is full.
  const pairKeys = Object.keys(mind.pairs);
  if (pairKeys.length > MAX_PAIRS) {
    const lastSaid = (key: string) =>
      Math.max(...Object.values(mind.pairs[key]).map((entry) => entry.at));
    pairKeys.sort((a, b) => lastSaid(a) - lastSaid(b));
    for (const key of pairKeys.slice(0, pairKeys.length - MAX_PAIRS))
      delete mind.pairs[key];
  }
  saveSoon();
}

/*
 * What people tend to say after these clue words, best first. Each hint has
 * a weight: roughly how sure the frogs are that a person would say it
 * (0 = no idea, 1 = most people do).
 */
export function learnedHints(
  previous: string[],
  used: string[],
  language: "en" | "es",
): LearnedHint[] {
  const mind = memory();
  const usedIdeas = new Set(used.map(ideaOf));
  const trusted = (idea: string, entry: Entry) =>
    !usedIdeas.has(idea) && (isKnown(idea) || entry.people.length >= 2);
  const show = (idea: string, entry: Entry) =>
    isKnown(idea)
      ? (conceptOf(entry.word)?.[language] ?? entry.word)
      : entry.word;
  const total = (answers: Answers) =>
    Object.values(answers).reduce((sum, entry) => sum + entry.n, 0);

  // How sure we are of each answer: its share of everything said, trusted
  // more the more people have answered.
  const shares = (answers: Answers | undefined, fullAt: number) => {
    const result = new Map<string, number>();
    if (!answers) return result;
    const all = total(answers);
    if (!all) return result;
    for (const [idea, entry] of Object.entries(answers)) {
      result.set(idea, (entry.n / all) * Math.min(1, all / fullAt));
    }
    return result;
  };

  const sure = new Map<string, number>();
  const entries = new Map<string, Entry>();

  if (previous.length === 0) {
    for (const [idea, value] of shares(mind.openers, 8)) sure.set(idea, value);
    for (const [idea, entry] of Object.entries(mind.openers))
      entries.set(idea, entry);
  } else {
    const clueIdeas = previous.map(ideaOf);
    // 1. The exact same two words: the best evidence there is.
    const exactAnswers = mind.pairs[pairKey(clueIdeas)];
    const exact = shares(exactAnswers, 4);
    for (const [idea, entry] of Object.entries(exactAnswers ?? {}))
      entries.set(idea, entry);
    // 2. What people say after each word on its own. A word that comes up
    //    for BOTH clues is a good bridge; one that fits only one is weak.
    const sides = clueIdeas.map((clue) => {
      for (const [idea, entry] of Object.entries(mind.links[clue] ?? {}))
        entries.set(idea, entry);
      return shares(mind.links[clue], 6);
    });
    for (const idea of entries.keys()) {
      const parts = sides.map((side) => side.get(idea) ?? 0);
      const bridge = parts.every((part) => part > 0)
        ? Math.sqrt(parts.reduce((product, part) => product * part, 1)) * 0.8
        : Math.max(...parts) * 0.15;
      sure.set(idea, (exact.get(idea) ?? 0) + 0.5 * bridge);
    }
  }

  const hints: LearnedHint[] = [];
  for (const [idea, weight] of sure) {
    const entry = entries.get(idea)!;
    if (weight < 0.02 || !trusted(idea, entry)) continue;
    hints.push({ text: show(idea, entry), weight: Math.min(1.5, weight) });
  }
  return hints.sort((a, b) => b.weight - a.weight).slice(0, 15);
}

/* How much the frogs have learned so far (for a little stat on the site). */
export function learnedCount() {
  return memory().responses;
}
