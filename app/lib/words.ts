import { tellsTheWord } from "./cheating";
import {
  isOffensive,
  learnWordShapes,
  looksLikeAWord,
  maskOffensive,
} from "./profanity";
import { ALIASES, COMPOUNDS, EVERYDAY, POP } from "./word-data";
import {
  POP_ALIASES,
  POP_KINDS,
  POP_NUMBERS,
  POP_TOPICS,
  POP_WORDS,
} from "./word-data-pop";
import { KINDS, WORLD } from "./word-data-world";

/*
 * words.ts
 * --------
 * The word "brain" used by computer-controlled frogs (bots), plus the rules
 * for checking, comparing and autocorrecting words.
 *
 * How the brain works
 * -------------------
 * Words are grouped into topics (see word-data.ts). Every topic has a name
 * (like "ocean") and a list of words that go with it (fish, wave, sand...).
 * A word can be in many topics: "sun" is in "summer", "sky" and "space".
 *
 * When a bot needs a word that connects two earlier words, it scores every
 * word it knows by how well it links to BOTH of them, and it loves a topic
 * that contains both: "fire" + "fly" -> "firefly", "wizard" + "glasses" ->
 * "Harry Potter", "fish" + "sand" -> "beach". That is what people do too.
 *
 * Being forgiving
 * ---------------
 * Two words count as the same when they mean the same thing: capitals,
 * accents, plurals, "the"/"a" in front, small typos, synonyms ("sofa" =
 * "couch") and English vs Spanish ("fish" = "pez") are all ignored.
 */

/* ---- Turning words into comparable keys ----------------------------------- */

/* Little words in front that do not change the meaning: "the moon" = "moon". */
const ARTICLES = /^(the|a|an|el|la|los|las|lo|un|una|unos|unas)\s+/i;

/* Turns any word into a simple "key" so small differences do not matter:
   lowercase, no accents, no spaces or symbols, and plurals made singular.
   "Las Árboles" and "arbol" both become "arbol".                          */
export function wordKey(word: string) {
  let key = word
    .trim()
    .replace(ARTICLES, "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // remove accents
    .replace(/[^a-z]/g, ""); // keep letters only
  if (key.length > 4 && key.endsWith("ies"))
    key = key.slice(0, -3) + "y"; // berries -> berry
  else if (key.length > 4 && key.endsWith("ces"))
    key = key.slice(0, -3) + "z"; // luces -> luz
  else if (key.length > 4 && key.endsWith("es")) key = key.slice(0, -2);
  else if (key.length > 3 && key.endsWith("s") && !key.endsWith("ss"))
    key = key.slice(0, -1);
  return key;
}

/* Which keys sit next to each other on a keyboard. A real typo usually
   hits a neighbouring key ("pizxa"), while a different letter far away
   usually means a different word ("horse" vs "house").                    */
const KEYBOARD = ["qwertyuiop", "asdfghjklñ", "zxcvbnm"];
const KEY_SPOT = new Map<string, [number, number]>();
KEYBOARD.forEach((row, y) =>
  [...row].forEach((letter, x) => KEY_SPOT.set(letter, [x + y * 0.5, y])),
);
function neighbours(a: string, b: string) {
  const spotA = KEY_SPOT.get(a);
  const spotB = KEY_SPOT.get(b);
  if (!spotA || !spotB) return false;
  return (
    Math.abs(spotA[0] - spotB[0]) <= 1 && Math.abs(spotA[1] - spotB[1]) <= 1
  );
}

/* How many typos turn one key into the other: a missing or extra letter,
   two letters swapped, or a neighbouring key hit by mistake each count as
   one. Any other changed letter counts as two, so it is never "a typo".
   Stops early once the count passes `limit`.                              */
function distance(a: string, b: string, limit: number) {
  if (Math.abs(a.length - b.length) > limit) return limit + 1;
  const rows: number[][] = [];
  for (let i = 0; i <= a.length; i++) {
    rows.push([i]);
    let best = i;
    for (let j = 1; j <= b.length; j++) {
      if (i === 0) {
        rows[0][j] = j;
        continue;
      }
      const same = a[i - 1] === b[j - 1];
      const swap = same ? 0 : neighbours(a[i - 1], b[j - 1]) ? 1 : 2;
      let value = Math.min(
        rows[i - 1][j] + 1,
        rows[i][j - 1] + 1,
        rows[i - 1][j - 1] + swap,
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        value = Math.min(value, rows[i - 2][j - 2] + 1); // two letters swapped
      }
      rows[i][j] = value;
      best = Math.min(best, value);
    }
    if (i > 0 && best > limit) return limit + 1;
  }
  return rows[a.length][b.length];
}

/* How many typos a word of this length may have and still be recognized. */
const typoLimit = (length: number) => (length >= 8 ? 2 : length >= 4 ? 1 : 0);

/* ---- Building the brain from word-data.ts ---------------------------------- */

export type Concept = { id: string; en: string; es: string };
type Kind = "everyday" | "pop" | "compound" | "world";

const concepts = new Map<string, Concept>(); // id -> concept
/* Spellings are kept per language, because a few mean different things in
   each: "pie" is a dessert in English and a foot in Spanish. A word is
   looked up in one language first, then in the other.
     byKey   word key -> concept id
     byForm  exact spelling (plurals kept) -> concept id                  */
type Lang = "en" | "es";
const spellings: Record<
  Lang,
  { byKey: Map<string, string>; byForm: Map<string, string> }
> = {
  en: { byKey: new Map(), byForm: new Map() },
  es: { byKey: new Map(), byForm: new Map() },
};
function idByKey(key: string, language: Lang = "en") {
  const other = language === "en" ? "es" : "en";
  return spellings[language].byKey.get(key) ?? spellings[other].byKey.get(key);
}

/* A spelling with only capitals, accents, spaces and "the" removed. Unlike
   wordKey it keeps plurals, so "glasses" (to see with) and "glass" (a cup
   or window) can be told apart when both are known words.               */
function exactForm(word: string) {
  return word
    .trim()
    .replace(ARTICLES, "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // remove accents
    .replace(/[^a-z]/g, "");
}
const topicsOf = new Map<string, Set<string>>(); // concept id -> topic ids it belongs to
const membersOf = new Map<string, string[]>(); // topic id -> concept ids in it
const kindOf = new Map<string, Kind>(); // topic id -> which list it came from
const kinds = new Map<string, Set<string>>(); // a kind of thing ("bird") -> its members

const popKinds: Set<string>[] = []; // the lines of POP_KINDS
const popNames = new Set<string>(); // ids that came from word-data-pop.ts

function remember(form: string, id: string, language: Lang) {
  const table = spellings[language];
  const key = wordKey(form);
  if (key && !table.byKey.has(key)) table.byKey.set(key, id);
  const exact = exactForm(form);
  if (exact && !table.byForm.has(exact)) table.byForm.set(exact, id);
}

let sharing = false; // are the pop culture lists being read?
/* "sasuke" -> "sasuke uchiha", so both are one person in every list. */
const nicknames = new Map(
  POP_ALIASES.trim()
    .split("\n")
    .flatMap((line) => {
      const [head, rest = ""] = line.split(":");
      return rest
        .split(",")
        .map((alias) => [wordKey(alias), head.trim()] as const);
    }),
);
function addConcept(pair: string) {
  const [en, es = en] = pair.split("|").map((part) => part.trim());
  // The pop culture lists share their words with the others: "doctor" there
  // is the same doctor as everywhere else.
  const fullName = sharing && nicknames.get(wordKey(en));
  if (fullName && fullName !== en) return addConcept(fullName);
  if (sharing && !concepts.has(en)) {
    const { byForm, byKey } = spellings.en;
    const known = byForm.get(exactForm(en)) ?? byKey.get(wordKey(en));
    if (known) {
      remember(es, known, "es");
      return known;
    }
  }
  const id = wordKey(en) ? en : es;
  if (!concepts.has(id)) concepts.set(id, { id, en, es });
  remember(en, id, "en");
  remember(es, id, "es");
  return id;
}

function learn(kind: Kind, block: string) {
  const before = new Set(concepts.keys());
  for (const line of block.trim().split("\n")) {
    const [head, list = ""] = line.split(":");
    const topic = addConcept(head);
    const members = list
      .split(",")
      .filter((item) => item.trim())
      .map(addConcept);
    const all = [
      ...new Set([topic, ...(membersOf.get(topic) ?? []), ...members]),
    ];
    membersOf.set(topic, all);
    if (block === POP_KINDS) popKinds.push(new Set(members));
    if (!kindOf.has(topic)) kindOf.set(topic, kind);
    // KINDS lines also say what each word IS (an owl is a bird).
    if (block === KINDS || block === POP_KINDS)
      kinds.set(topic, new Set([...(kinds.get(topic) ?? []), ...members]));
    for (const id of all) {
      if (!topicsOf.has(id)) topicsOf.set(id, new Set());
      topicsOf.get(id)!.add(topic);
    }
  }
  if (block === POP_TOPICS || block === POP_KINDS)
    for (const id of concepts.keys()) if (!before.has(id)) popNames.add(id);
}

for (const [kind, block] of [
  ["everyday", EVERYDAY],
  ["pop", POP],
  ["compound", COMPOUNDS],
  // General knowledge (word-data-world.ts). Loaded last, so it adds to the
  // topics above without changing which words they list first.
  ["world", WORLD],
  ["world", KINDS],
] as const)
  learn(kind, block);

// Other ways of saying a word. Only used where they do not clash. If the
// main word is not known yet, it becomes a word of its own.
for (const line of ALIASES.trim().split("\n")) {
  const [head, rest = ""] = line.split(":");
  const [english = "", spanish = ""] = rest.split("|");
  let id = idByKey(wordKey(head));
  if (!id) {
    const firstSpanish = spanish.split(",")[0]?.trim() || head.trim();
    id = addConcept(`${head.trim()}|${firstSpanish}`);
  }
  for (const alias of english.split(",")) remember(alias, id, "en");
  for (const alias of spanish.split(",")) remember(alias, id, "es");
}

// Shows, games, singers, characters... (word-data-pop.ts). Loaded after the
// aliases, so "mother" in those lists is the "mom" the game already knows.
sharing = true;
for (const pair of POP_WORDS.split(",")) addConcept(pair);
learn("pop", POP_TOPICS);
learn("pop", POP_KINDS);
for (const line of POP_ALIASES.trim().split("\n")) {
  const [head, rest = ""] = line.split(":");
  const id = addConcept(head);
  for (const alias of rest.split(",")) {
    remember(alias, id, "en");
    remember(alias, id, "es");
  }
}

/* Names with numbers in them ("R2-D2", "50 Cent", "007"). Everything else in
   the brain is letters only, so these are looked up apart. */
const numberKey = (word: string) =>
  /\d/.test(word)
    ? word
        .toLowerCase()
        .normalize("NFD")
        .replace(/[^a-z0-9]/g, "")
    : "";
const numberNames = new Map<string, string>(); // "r2d2" -> concept id
for (const line of POP_NUMBERS.trim().split("\n")) {
  const [typed, name] = line.split("=");
  numberNames.set(numberKey(typed), addConcept(name));
}

/* Is this a known name with numbers in it? Those may keep their numbers. */
export const isNumberName = (word: string) => numberNames.has(numberKey(word));

const ALL_IDS = [...concepts.keys()];
const OPENERS = [...membersOf.keys()].filter(
  (id) => kindOf.get(id) === "everyday",
);

/* Every known spelling, for autocorrect: key -> how to show it. */
const SPELLINGS: { key: string; en: string; es: string }[] = [];
for (const table of [spellings.en, spellings.es]) {
  for (const [key, id] of table.byKey) {
    const concept = concepts.get(id)!;
    // Short names are too easy to hit by accident: "stem" is not "Steam".
    if (popNames.has(id) && key.length < 7) continue;
    SPELLINGS.push({ key, en: concept.en, es: concept.es });
  }
}

/* Teach the "is this a real word?" check what real words look like, using
   the words the brain knows in both languages. (Not the pop culture names:
   "nfl" and "dvsn" would make it believe that keyboard mashing is fine.) */
learnWordShapes(
  [...concepts.values()]
    .filter((concept) => !popNames.has(concept.id))
    .flatMap((concept) => [concept.en, concept.es]),
);

/* Finds what a typed word means, if the brain knows it exactly. */
export function conceptOf(
  word: string,
  language: Lang = "en",
): Concept | undefined {
  const other = language === "en" ? "es" : "en";
  const exact = exactForm(word);
  const key = wordKey(word);
  const id =
    numberNames.get(numberKey(word)) ??
    spellings[language].byForm.get(exact) ??
    spellings[language].byKey.get(key) ??
    spellings[other].byForm.get(exact) ??
    spellings[other].byKey.get(key);
  return id ? concepts.get(id) : undefined;
}

/* ---- Autocorrect --------------------------------------------------------------- */

/*
 * Takes out symbols that were hit by accident, since no word needs them.
 * Letters, spaces, hyphens and apostrophes stay. Numbers are only dropped at
 * the ends: one in the middle ("h3llo") probably stands for a letter, so
 * removing it would leave a different word.
 *
 *   dropSymbols("grease]")  -> "grease"
 *   dropSymbols("gre]ase")  -> "grease"
 */
export function dropSymbols(word: string): string {
  return word
    .normalize("NFC")
    .replace(/[\u2018\u2019`\u00b4]/g, "'") // curly apostrophes, as phones type them
    .replace(/[^\p{L}\p{N}\s'-]/gu, "")
    .replace(/^[^\p{L}]+|[^\p{L}]+$/gu, "")
    .replace(/\s+/g, " ");
}

/*
 * If a word looks like a typo of a word the brain knows, gives back the
 * fixed spelling (in the language the player is using). Gives back null if
 * the word is already fine or nothing close enough is known.
 *
 *   autocorrect("pizzza", "en")  -> "pizza"
 *   autocorrect("elefnte", "es") -> "elefante"
 */
export function autocorrect(
  word: string,
  language: "en" | "es" = "en",
): string | null {
  const clean = word.trim();
  if (!clean || conceptOf(clean)) return null;
  const key = wordKey(clean);
  const limit = typoLimit(key.length);
  if (limit === 0) return null;

  let best: (typeof SPELLINGS)[number] | null = null;
  let bestDistance = limit + 1;
  for (const spelling of SPELLINGS) {
    if (Math.abs(spelling.key.length - key.length) > limit) continue;
    // Typos rarely change the first letter, so that is required to match.
    if (spelling.key[0] !== key[0]) continue;
    // In short words, dropping a letter too easily turns one real word into
    // another ("plase" is probably "please", not "pase"), so short words are
    // only ever lengthened or fixed, never shortened.
    if (key.length <= 5 && spelling.key.length < key.length) continue;
    const d = distance(key, spelling.key, limit);
    if (d < bestDistance) {
      bestDistance = d;
      best = spelling;
    }
  }
  if (!best) return null;

  // Show the fix in the same language the player seems to be typing in.
  const fixed =
    wordKey(best.es) === best.key && wordKey(best.en) !== best.key
      ? best.es
      : best.en;
  const preferred =
    language === "es" && wordKey(best.es) === best.key ? best.es : fixed;
  return clean[0] === clean[0].toUpperCase() &&
    clean[0] !== clean[0].toLowerCase()
    ? preferred[0].toUpperCase() + preferred.slice(1)
    : preferred;
}

/* What a word most likely means: exact, then typo-fixed. */
function meaningOf(word: string, language: Lang = "en"): string | undefined {
  const exact = conceptOf(word, language);
  if (exact) return exact.id;
  const fixed = autocorrect(word, language);
  return fixed ? conceptOf(fixed, language)?.id : undefined;
}

/* The ideas inside a word the brain cannot find whole. A made-up compound
   like "firetruck" or "moonfrog" is split into the known words inside it. */
function partsOf(word: string, language: Lang = "en"): string[] {
  const meaning = meaningOf(word, language);
  if (meaning) return [meaning];
  const key = wordKey(word);
  for (let cut = 3; cut <= key.length - 3; cut++) {
    const left = idByKey(key.slice(0, cut));
    const right = idByKey(key.slice(cut)) ?? idByKey(wordKey(key.slice(cut)));
    if (left && right) return [left, right];
  }
  // A known word of 4+ letters hidden inside it.
  for (let size = key.length - 1; size >= 4; size--) {
    for (let start = 0; start + size <= key.length; start++) {
      const inside = idByKey(key.slice(start, start + size));
      if (inside) return [inside];
    }
  }
  return [];
}

/* Is this guess telling a teammate what to write ("say moon")? Phrases the
   game knows are always fine. See cheating.ts. */
export const isCheating = (word: string) =>
  !conceptOf(word) && tellsTheWord(word, (part) => !!conceptOf(part));

/* ---- Checking a word ----------------------------------------------------- */

/* Rules for a typed word. Returns null if it is fine, or the reason it is
   not, as a key from messages.ts.                                          */
export function checkWord(word: string, usedWords: string[]) {
  const clean = word.trim();
  if (
    clean.length < 2 ||
    (clean.length === 2 && /\d/.test(clean) && !isNumberName(clean))
  )
    return "game.errShort" as const;
  if (clean.length > 24) return "game.errLong" as const;
  // Rude first, so "5h1t" gets the right message instead of "letters only".
  if (isOffensive(clean)) return "game.errRude" as const;
  if (isCheating(clean)) return "game.errCheat" as const;
  // Letters, plus the dot of "Dr. House", the & of "Tom & Jerry" and the
  // numbers of names the game knows ("R2-D2").
  if (
    !isNumberName(clean) &&
    !/^\p{L}(?:[\p{L}' -]|(?<=\p{L})\.(?=\s|\p{L}|$)|(?<=\s)&(?=\s))*$/u.test(
      clean,
    )
  )
    return "game.errLetters" as const;
  // Words the brain knows are always fine; anything else must at least
  // look like a real word, not keyboard mashing ("asdfgh").
  if (!conceptOf(clean) && !looksLikeAWord(clean))
    return "game.errNotWord" as const;
  if (usedWords.some((used) => sameWord(used, clean)))
    return "game.errUsed" as const;
  return null;
}

/* Do two words count as the same word? Very forgiving:
     - spelling, accents, capitals, plurals and "the"/"a" are ignored
     - synonyms count ("sofa" = "couch"), and English = Spanish ("fish" = "pez")
     - a small typo counts, unless both are real, different words
       ("pizzza" = "pizza", but "horse" is not "house")                     */
export function sameWord(a: string, b: string) {
  const keyA = wordKey(a);
  const keyB = wordKey(b);
  // "007" has no letters at all, so names with numbers are compared first.
  const nameA = isNumberName(a) || isNumberName(b) ? conceptOf(a)?.id : null;
  if (nameA && nameA === conceptOf(b)?.id) return true;
  if (!keyA || !keyB) return false;
  if (keyA === keyB) return true;

  const exactA = conceptOf(a)?.id;
  const exactB = conceptOf(b)?.id;
  if (exactA && exactB) return exactA === exactB;

  const limit = typoLimit(Math.min(keyA.length, keyB.length));
  if (limit > 0 && distance(keyA, keyB, limit) <= limit) return true;

  const meantA = meaningOf(a);
  const meantB = meaningOf(b);
  return !!meantA && meantA === meantB;
}

/* ---- How a bot picks a word ---------------------------------------------- */

/* How strongly two concepts are linked: the number of topics they share,
   with extra weight if one of them IS the topic.                           */
/* How much sharing this topic counts: 1 for a normal topic, less and less
   for big categories (a topic with 70 words counts a fifth). */
const TIGHT_TOPIC = 14;
function topicWeight(topic: string) {
  const size = membersOf.get(topic)?.length ?? 0;
  return size <= TIGHT_TOPIC ? 1 : TIGHT_TOPIC / size;
}

/* Two words are strongly linked when the link is worth at least this much.
   (Only sharing a huge category is not enough.) */
const STRONG_LINK = 0.5;

function link(a: string, b: string) {
  if (a === b) return 0;
  const topicsA = topicsOf.get(a);
  const topicsB = topicsOf.get(b);
  if (!topicsA || !topicsB) return 0;
  let score = 0;
  // Each shared topic counts, but only up to two: close cousins like "ice"
  // and "snow" share lots of topics, and that should not make "ice" the
  // answer to anything snowy.
  // Sharing a small, tight topic says a lot ("ice" and "snow" in "cold").
  // Sharing a huge category says little: a lion and an oyster are both
  // "animal", but nobody thinks of one when they hear the other.
  let shared = 0;
  // A show or a game only links words to its own names: "dog" and "moon" are
  // not related just because the same cartoon has both.
  const names = popNames.has(a) || popNames.has(b);
  for (const topic of topicsA)
    if (topicsB.has(topic) && (names || !popNames.has(topic)))
      shared += topicWeight(topic);
  score += Math.min(shared, 2);
  if (membersOf.has(a) && topicsB.has(a)) score += 1.5; // b belongs to topic a
  if (membersOf.has(b) && topicsA.has(b)) score += 1.5; // a belongs to topic b
  return score;
}

/* Every word that shares at least one topic with this one. */
const neighbourCache = new Map<string, Set<string>>();
function neighboursOf(id: string) {
  let found = neighbourCache.get(id);
  if (found) return found;
  found = new Set<string>();
  for (const topic of topicsOf.get(id) ?? []) {
    const members = membersOf.get(topic) ?? [];
    // Huge categories are skipped: they would make everything a neighbour.
    if (members.length > 30) continue;
    for (const member of members) if (member !== id) found.add(member);
  }
  neighbourCache.set(id, found);
  return found;
}

/* How related two words are, even when they share no topic directly:
   words with several friends in common still count a little.            */
function relatedness(x: string, candidate: string) {
  const direct = link(x, candidate);
  if (direct > 0) return direct;
  const near = neighboursOf(x);
  let shared = 0;
  for (const id of neighboursOf(candidate)) {
    if (near.has(id) && ++shared >= 6) break;
  }
  return shared >= 2 ? shared * 0.09 : 0;
}

/* Describing words (see the note in rankAnswers). */
const PROPERTIES = new Set([
  "round",
  "big",
  "small",
  "wet",
  "cold",
  "hot",
  "sweet",
  "sour",
  "fast",
  "scary",
  "funny",
  "happy",
  "sad",
  "dark",
  "light",
]);

/* Words that belong to many topics are everyday words people reach for. */
const popularity = (id: string) =>
  1 + 0.1 * Math.log1p(topicsOf.get(id)?.size ?? 0);

/* The words people say most often to start a chain. A sharp teammate opens
   with one of these, because matching on the very first word is likeliest
   with the most common words.                                             */
const COMMON_OPENERS = [
  "water",
  "sun",
  "love",
  "dog",
  "cat",
  "apple",
  "moon",
  "star",
  "fire",
  "tree",
  "music",
  "pizza",
  "house",
  "car",
  "book",
  "ball",
  "fish",
  "flower",
  "rain",
  "snow",
  "ocean",
  "cake",
  "money",
  "phone",
  "frog",
  "school",
  "heart",
  "bird",
  "red",
  "blue",
].filter((id) => concepts.has(id));

type Pick = { text: string };

export type Candidate = { id: string; word: string; score: number };

/* Something real players often answered for these clue words (from the
   frogs' memory, app/lib/game/learning.ts). weight: 0 = a guess, 1 = most
   people say it.                                                           */
export type LearnedHint = { text: string; weight: number };

/* How much the frogs trust what people said, compared with their own word
   map. At 2.5, an answer most people give beats the map's favourite. */
const PEOPLE_TRUST = 2.5;
// Both bots often solve exactly the same clues. Reuse the map calculation,
// while blending the current learned answers afresh on every request.
const rankedCache = new Map<string, Candidate[]>();
const RANKED_CACHE_LIMIT = 48;

/*
 * Ranks every word the brain knows as an answer to the two earlier words,
 * best first. This is the bot's whole "thinking":
 *
 *   - A word must relate to BOTH earlier words. One that fits only one of
 *     them ("water" + "dragon" -> "fire") is nearly worthless.
 *   - The two links are combined so that a weak link on either side drags
 *     the score down. Balanced answers win.
 *   - A topic holding both words is the jackpot ("sun" + "flower" ->
 *     "sunflower", "water" + "dragon" -> "sea serpent").
 *   - Everyday words and well-known topics get a small boost, because the
 *     goal is to say what the OTHER player will most likely say.
 */
export function rankAnswers(
  previous: string[],
  used: string[],
  language: "en" | "es" = "en",
  hints: LearnedHint[] = [],
) {
  const key = JSON.stringify([previous, used, language]);
  let ranked = rankedCache.get(key);
  if (!ranked) {
    ranked = rankFromMap(previous, used, language);
    rankedCache.set(key, ranked);
    if (rankedCache.size > RANKED_CACHE_LIMIT)
      rankedCache.delete(rankedCache.keys().next().value!);
  }
  return blendHints(
    ranked.map((entry) => ({ ...entry })),
    used,
    language,
    hints,
  );
}

/*
 * Mixes in what real people answered: answers they often give move up the
 * list, and an answer the word map had not thought of at all is added.
 */
function blendHints(
  ranked: Candidate[],
  used: string[],
  language: "en" | "es",
  hints: LearnedHint[],
) {
  if (hints.length === 0) return ranked;
  const best = ranked[0]?.score ?? 1;
  const byId = new Map(ranked.map((entry) => [entry.id, entry]));
  for (const hint of hints) {
    if (used.some((word) => sameWord(word, hint.text))) continue;
    const concept = conceptOf(hint.text);
    const id = concept ? concept.id : `learned:${wordKey(hint.text)}`;
    const extra = best * PEOPLE_TRUST * hint.weight;
    const entry = byId.get(id);
    if (entry) entry.score += extra;
    else {
      const added = {
        id,
        word: concept ? concept[language] : hint.text,
        score: extra,
      };
      byId.set(id, added);
      ranked.push(added);
    }
  }
  return ranked.sort((a, b) => b.score - a.score);
}

/* The word map's own ranking, before anything learned from people. */
function rankFromMap(
  previous: string[],
  used: string[],
  language: "en" | "es",
) {
  const usedKeys = new Set(used.map(wordKey));
  const usedIdeas = new Set(
    used.map((word) => meaningOf(word, language)).filter(Boolean),
  );
  const usable = (id: string) => {
    const concept = concepts.get(id)!;
    return (
      !usedIdeas.has(id) &&
      !usedKeys.has(wordKey(concept.en)) &&
      !usedKeys.has(wordKey(concept.es))
    );
  };

  // What each earlier word means. A word the brain does not know is split
  // into known parts if possible ("firetruck" -> fire, truck).
  const groups = previous
    .map((word) => partsOf(word, language))
    .filter((group) => group.length);
  const ranked: Candidate[] = [];
  if (groups.length === 0) return ranked;

  // The clue words themselves, to spot lazy answers that just repeat one.
  const clueKeys = new Set(previous.map(wordKey).filter(Boolean));
  const repeatsClues = (id: string) => {
    const concept = concepts.get(id)!;
    const parts = new Set(
      [...concept.en.split(" "), ...concept.es.split(" ")].map(wordKey),
    );
    let count = 0;
    for (const key of clueKeys) if (parts.has(key)) count++;
    return count;
  };

  for (const id of ALL_IDS) {
    if (!usable(id)) continue;
    const sides = groups.map((group) =>
      Math.max(...group.map((idea) => relatedness(idea, id))),
    );
    let score: number;
    if (sides.every((side) => side > 0)) {
      // Geometric mean: both links have to be good for the score to be good.
      score = Math.pow(
        sides.reduce((product, side) => product * side, 1),
        1 / sides.length,
      );
      if (groups.length > 1) score *= 2;
      // A word DIRECTLY tied to every earlier word (not just through a
      // friend of a friend) is a real bridge: "water" + "cat" -> "fish".
      const direct = groups.every((group) =>
        group.some((idea) => link(idea, id) >= STRONG_LINK),
      );
      if (groups.length > 1 && direct) score *= 2.5;
      // One clue names a kind of thing and this answer is one of them,
      // tied to the other clue: "bird" + "night" -> "owl", "job" + "teeth"
      // -> "dentist". That is how people answer a category clue.
      const oneOfAKind =
        groups.length > 1 &&
        groups.some(
          (group, index) =>
            group.some((idea) => kinds.get(idea)?.has(id)) &&
            groups.every(
              (other, otherIndex) =>
                otherIndex === index ||
                other.some((idea) => link(idea, id) >= STRONG_LINK),
            ),
        );
      if (oneOfAKind) score *= 1.8;
      const members = membersOf.get(id);
      if (members && groups.length > 1) {
        const holdsAll = groups.every((group) =>
          group.some((idea) => members.includes(idea)),
        );
        if (holdsAll) {
          score *= 3;
          // Topics list their most typical words first ("melt: ice, fire,
          // snow..."). The earlier the clues appear, the more obvious the
          // link, so "melt" beats "temperature" for fire + ice.
          const typical =
            groups.reduce((sum, group) => {
              const spot = Math.min(
                ...group.map((idea) => {
                  const at = members.indexOf(idea);
                  return at === -1 ? members.length : at;
                }),
              );
              return sum + (1 - spot / members.length);
            }, 0) / groups.length;
          score *= 0.85 + 0.3 * typical;
        }
      }
    } else {
      // Fits only some of the earlier words. Kept only as a last resort.
      score = Math.max(...sides) * 0.08;
    }
    if (score <= 0) continue;
    // Everyday topic words are what most people reach for. Pop culture wins
    // only when it really is the obvious answer ("wizard" + "glasses").
    if (membersOf.has(id))
      score *=
        kindOf.get(id) === "everyday"
          ? 1.25
          : kindOf.get(id) === "pop"
            ? 0.95
            : kindOf.get(id) === "world"
              ? 1.2
              : 1.1;
    score *= popularity(id);
    // A phrase that just repeats a clue ("star" + "sky" -> "shooting star")
    // is less likely than a fresh word ("night"). Joined-up words like
    // "sunflower" are not affected.
    const repeats = repeatsClues(id);
    if (repeats === 1) score *= 0.6;
    else if (repeats > 1) score *= 0.3;
    // Naming the category of two colors ("color") is a non-answer; people
    // name something that IS both colors ("black" + "white" -> "zebra").
    if (id === "color") score *= 0.4;
    // Describing words ("small", "round", "wet") are topics too, which makes
    // them easy to over-score. People prefer a concrete thing when one fits
    // ("baby" + "bottle" -> "milk", not "small").
    if (PROPERTIES.has(id)) score *= 0.6;
    // People say short, plain words before long names: on a near tie,
    // "steam" beats "Avatar the Last Airbender".
    const length = concepts.get(id)!.en.split(" ").length;
    score /= 1 + 0.12 * (length - 1);
    ranked.push({ id, word: concepts.get(id)![language], score });
  }
  return ranked.sort((a, b) => b.score - a.score);
}

/*
 * Picks the next word for a bot.
 *
 *   previous   the two words of the last attempt ([] for the very first)
 *   used       every word already said in this chain (cannot repeat)
 *   language   which language the bot speaks
 *   skill      0 to 1. At 1 (a teammate) the bot nearly always gives its
 *              best answer. Lower skill (an easy opponent) wanders, and is
 *              sometimes distracted by just one of the two words.
 *   random     a random number function (0 to 1)
 *   hints      what real people tend to answer here (see learning.ts)
 */
export function botPick(
  previous: string[],
  used: string[],
  language: "en" | "es",
  skill: number,
  random: () => number,
  hints: LearnedHint[] = [],
): Pick {
  const usedKeys = new Set(used.map(wordKey));
  const fresh = (id: string) => {
    const concept = concepts.get(id)!;
    return (
      !usedKeys.has(wordKey(concept.en)) && !usedKeys.has(wordKey(concept.es))
    );
  };
  const say = (id: string) => ({ text: concepts.get(id)![language] });
  const pickFrom = <T>(items: T[]) =>
    items[Math.floor(random() * items.length)];

  // First word of a chain: often open the way people like to open.
  if (
    previous.length === 0 &&
    hints.length &&
    random() < (skill >= 0.9 ? 0.6 : 0.35)
  ) {
    const total = hints.reduce((sum, hint) => sum + hint.weight, 0);
    let roll = random() * total;
    for (const hint of hints) {
      roll -= hint.weight;
      if (roll <= 0) return { text: hint.text };
    }
  }

  const ranked = rankAnswers(
    previous,
    used,
    language,
    previous.length ? hints : [],
  );

  // Nothing to go on (the first word of a chain): open with a common word.
  if (ranked.length === 0) {
    const common = COMMON_OPENERS.filter(fresh);
    if (skill >= 0.9 && common.length)
      return say(pickFrom(common.slice(0, 12)));
    const openers = (random() < 0.5 ? common : OPENERS.filter(fresh)).filter(
      fresh,
    );
    return say(pickFrom(openers.length ? openers : ALL_IDS));
  }

  // An easy opponent sometimes only thinks about one of the two words.
  if (random() < (1 - skill) * 0.5) {
    const groups = previous
      .map((word) => partsOf(word, language))
      .filter((group) => group.length);
    const idea = pickFrom(pickFrom(groups));
    const near = [...neighboursOf(idea)].filter(fresh);
    if (near.length) return say(pickFrom(near));
  }

  // Otherwise pick among the best answers. Sharper bots stick to the top.
  // A teammate (skill 1) almost always says the most obvious answer, so you
  // can count on it; weaker bots wander more.
  const sharpness = skill >= 0.95 ? 32 : 1.5 + skill * 4.5;
  const top = ranked.slice(0, 40);
  const weights = top.map((entry) => Math.pow(entry.score, sharpness));
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  let roll = random() * total;
  for (let i = 0; i < top.length; i++) {
    roll -= weights[i];
    if (roll <= 0) return { text: top[i].word };
  }
  return { text: top[0].word };
}

/* ---- How close was a miss? ------------------------------------------------
   After a miss, the game says how related the two words were:
     2 = hot (they share a topic, or one IS the other's topic)
     1 = warm (at least three other words link to both of them)
     0 = cold
     null = the brain does not know one of the words                       */
export function closeness(a: string, b: string): 0 | 1 | 2 | null {
  const ideasA = partsOf(a);
  const ideasB = partsOf(b);
  if (!ideasA.length || !ideasB.length) return null;
  let bestBridges = 0;
  for (const ca of ideasA) {
    for (const cb of ideasB) {
      if (ca === cb || link(ca, cb) >= STRONG_LINK) return 2;
      let bridges = 0;
      for (const id of ALL_IDS) {
        if (
          id !== ca &&
          id !== cb &&
          link(ca, id) >= STRONG_LINK &&
          link(id, cb) >= STRONG_LINK
        )
          bridges++;
        if (bridges >= 3) break;
      }
      bestBridges = Math.max(bestBridges, bridges);
    }
  }
  if (bestBridges >= 3) return 1;
  // Two singers, two superheroes, two brands... are at least warm.
  return ideasA.some((ca) =>
    ideasB.some((cb) =>
      popKinds.some((members) => members.has(ca) && members.has(cb)),
    ),
  )
    ? 1
    : 0;
}

/* ---- Keeping it friendly ----------------------------------------------------
   The real work happens in profanity.ts. These two names are kept so the
   rest of the game does not need to change.                                */
export const isRude = isOffensive;
export const cleanText = maskOffensive;
