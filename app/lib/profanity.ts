/*
 * profanity.ts
 * ------------
 * Keeps JINX! friendly. Decides whether a word, name or chat message is
 * offensive, including the usual tricks people use to sneak words past a
 * filter:
 *
 *   spacing and symbols      "f u c k", "f.u.c.k", "knee gers"
 *   numbers for letters      "5h1t", "b1tch", "@ss"
 *   stretched letters        "fuuuuck"
 *   spelling by sound        "phuck", "fook", "kneegers", "sheeit"
 *
 * How: every word is turned into a "sound key" (roughly how it is
 * pronounced), and the same is done to a list of banned words. If the sound
 * keys match, or nearly match, the word is blocked.
 *
 * Innocent words that sound close to a banned one ("class", "grass",
 * "tiger", "bigger", "Nigeria") are protected by the rules below and by the
 * allowlist.
 *
 * This file runs in the browser (for a quick message) AND on the server
 * (where it is enforced, so it cannot be skipped).
 */

/* Serious words: blocked even when spelled differently, sounded out or
   hidden inside a longer word. */
const SEVERE = [
  // English
  "nigger",
  "nigga",
  "niggah",
  "faggot",
  "fagot",
  "retard",
  "retarded",
  "chink",
  "kike",
  "wetback",
  "tranny",
  "dyke",
  "raghead",
  "towelhead",
  "beaner",
  "cunt",
  "fuck",
  "fucker",
  "motherfucker",
  "fucking",
  "shit",
  "bullshit",
  "bitch",
  "biatch",
  "nibba",
  "nibber",
  "whore",
  "slut",
  "rapist",
  "hitler",
  "pedophile",
  "molest",
  "pussy",
  "penis",
  "vagina",
  "dildo",
  "porn",
  "porno",
  "boobs",
  "asshole",
  "bastard",
  "blowjob",
  "handjob",
  "horny",
  "suicide",
  // Spanish
  "pendejo",
  "pendeja",
  "mierda",
  "verga",
  "chingar",
  "chingada",
  "chinga",
  "culero",
  "marica",
  "maricon",
  "zorra",
  "coño",
  "gilipollas",
  "cabron",
  "mamada",
  "panocha",
  "cojones",
  "malparido",
  "hijueputa",
];

/* Words that are only a problem on their own, because the same letters
   appear inside innocent words ("dick" in "predict", "cum" in "document",
   "spic" in "spike", "ass" in "class"). Plurals are caught too. */
const WHOLE_WORD_ONLY = [
  "ass",
  "arse",
  "fag",
  "tit",
  "tits",
  "hoe",
  "piss",
  "damn",
  "crap",
  "wtf",
  "stfu",
  "dick",
  "cock",
  "cum",
  "sex",
  "sexy",
  "jizz",
  "coon",
  "spic",
  "gook",
  "nazi",
  "rape",
  "pedo",
  "puta",
  "puto",
  "polla",
  "culo",
  "pito",
  "joto",
  "hdp",
  "pene",
  "nude",
  "nudes",
  "naked",
];

/* The worst slurs are also caught with the vowels swapped around
   ("nagger", "fuggot"), as whole words. */
const ANY_VOWELS = ["nigger", "nigga", "faggot", "retard"];

/* Real, innocent words that sound like something on the lists above. */
/* Real names and titles that only sound or look like something rude. The
   whole text has to be exactly this. */
const plainName = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[^a-z ]/g, "")
    .replace(/\s+/g, " ")
    .trim();
const FAMOUS = new Set([
  "spy x family",
  "quentin tarantino",
  "hannibal",
  "hannibal lecter",
  "cannibal",
  "canibal",
  "beanie babies",
  "puss in boots",
  "moby dick",
  "area cincuenta y uno",
  "violet evergarden",
  "calibre cincuenta",
  "bersuit vergarabat",
  "sofia vergara",
  "courteney cox",
  "lex luthor",
  "dick dastardly",
  "sora",
  "fuecoco",
]);

const ALLOWED = [
  "nigeria",
  "snigger",
  "tiger",
  "bigger",
  "digger",
  "trigger",
  "ginger",
  "finger",
  "dickens",
  "cocktail",
  "cockpit",
  "peacock",
  "hancock",
  "scunthorpe",
  "class",
  "grass",
  "glass",
  "pass",
  "bass",
  "mass",
  "assassin",
  "passion",
  "classic",
  "grape",
  "drape",
  "therapist",
  "shitake",
  "shiitake",
  "cucumber",
  "document",
  "succumb",
  "titanic",
  "title",
  "titan",
  "spice",
  "spicy",
  "pussycat",
  "sussex",
  "essex",
  "analysis",
  "manager",
  "cocoa",
  "coconut",
  "computer",
  "computadora",
  "disputa",
  "reputation",
  "deputy",
  "pollo",
  "pollito",
  "culebra",
  "culpa",
  "cultura",
  "piton",
  "verano",
  "mama",
  "zorro",
  "marisco",
  "marina",
  "chinchilla",
  "wore",
  "swore",
  "worn",
  "bitcoin",
  "scrape",
  "therapy",
  "sheet",
  "sheets",
  "teeth",
  "cuento",
  "cuentos",
  "molesto",
  "molesta",
  "molestar",
  "hornear",
  "shuttle",
  "shiitake",
  "whoa",
  "peas",
  "pea",
  "speak",
  "speaks",
  "speaker",
  "arce",
  "cuello",
  "cuellos",
  "cuenta",
  "cuentas",
  "encuentro",
  "cuentagotas",
];

/* ---- Turning text into a "sound key" ---------------------------------------- */

const NUMBERS_FOR_LETTERS: Record<string, string> = {
  "0": "o",
  "1": "i",
  "3": "e",
  "4": "a",
  "5": "s",
  "6": "g",
  "7": "t",
  "8": "b",
  "9": "g",
  "@": "a",
  $: "s",
  "!": "i",
  "|": "i",
  "+": "t",
  "€": "e",
  "¡": "i",
};

/* Lowercase, accents off (but ñ kept), number-letters swapped back, and
   everything that is not a letter removed, so spaces and dots cannot split
   a word. A letter typed three or more times in a row counts as two. */
function spelled(text: string) {
  return text
    .toLowerCase()
    .replace(/ñ/g, "~") // protect ñ while accents are removed
    .normalize("NFD")
    .replace(/\p{M}/gu, "") // \p{M} = accent marks
    .replace(/~/g, "ñ")
    .replace(/./g, (character) => NUMBERS_FOR_LETTERS[character] ?? character)
    .replace(/[^a-zñ]/g, "")
    .replace(/(.)\1\1+/g, "$1$1");
}

/* The same, with any doubled letter kept once ("fuuuck" -> "fuck"). */
const letters = (text: string) => spelled(text).replace(/(.)\1+/g, "$1");

/* A rough pronunciation: letters that sound alike become the same letter. */
function soundKey(text: string) {
  return spelled(text)
    .replace(/kn/g, "n") // knee -> nee
    .replace(/ph/g, "f")
    .replace(/ck/g, "k")
    .replace(/q/g, "k")
    .replace(/c(?=[eiy])/g, "s")
    .replace(/c/g, "k")
    .replace(/x/g, "ks")
    .replace(/z/g, "s")
    .replace(/wh/g, "w")
    .replace(/v(?=[^aeiou])|v$/g, "u") // "fvck" -> "fuck"
    .replace(/(ee|ea|ie|ey|y)/g, "i")
    .replace(/(oo|ue)/g, "u")
    .replace(/(?<=[aeiou])h(?![aeiou])/g, "") // silent h: "niggah" -> "niga"
    .replace(/(.)\1+/g, "$1");
}

/* The sound key with every vowel the same, so "nagger", "nugger" and
   "nigger" all look alike. */
const vowelBlind = (key: string) => key.replace(/[aeiou]+/g, "a");

/* How many letter changes turn one key into the other. */
function changes(a: string, b: string) {
  const row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let previous = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const before = row[j];
      row[j] = Math.min(
        row[j] + 1,
        row[j - 1] + 1,
        previous + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
      previous = before;
    }
  }
  return row[b.length];
}

/* Everything prepared once, when the file loads. */
const SEVERE_KEYS = [...new Set(SEVERE.map(soundKey))];
const SEVERE_WHOLE = new Set(SEVERE_KEYS);
const WHOLE_SPELLINGS = new Set(WHOLE_WORD_ONLY.map(spelled));
const WHOLE_SOUNDS = new Set(
  WHOLE_WORD_ONLY.map(soundKey).filter((key) => key.length >= 3),
);
const ANY_VOWEL_KEYS = ANY_VOWELS.map((word) => vowelBlind(soundKey(word)));
const ALLOWED_KEYS = new Set(ALLOWED.map(letters));

/* Is this one word (or several words glued together) offensive?
   "glued" is true for a group of words; the "sounds almost the same" test is
   skipped then, because two innocent words side by side ("king arthur") can
   sound a little like anything.                                             */
function offensiveWord(text: string, glued: boolean) {
  const plain = letters(text);
  if (!plain) return false;
  if (ALLOWED_KEYS.has(plain)) return false;
  const key = soundKey(text);
  const spelling = spelled(text);

  // A short banned word on its own, with or without a plural "s".
  for (const form of [spelling, spelling.replace(/e?s$/, "")]) {
    if (WHOLE_SPELLINGS.has(form)) return true;
  }
  if (WHOLE_SOUNDS.has(key) || WHOLE_SOUNDS.has(key.replace(/s$/, "")))
    return true;

  if (SEVERE_WHOLE.has(key)) return true;
  for (const bad of SEVERE_KEYS) {
    // Hidden anywhere inside ("motherfucking", "kneegers").
    if (bad.length >= 3 && key.includes(bad)) return true;
    // Sounds almost the same, for longer words, as long as it starts with
    // the same sound ("tiger" is not caught by anything starting with "n").
    // Short words are left out: "reward" is one letter from "retard".
    if (!glued && bad.length >= 7 && key[0] === bad[0]) {
      const allowed = bad.length >= 9 ? 2 : 1;
      for (const size of [bad.length - 1, bad.length, bad.length + 1]) {
        if (size <= key.length && changes(key.slice(0, size), bad) <= allowed)
          return true;
      }
    }
  }
  // The worst slurs with any vowels ("nagger", "nugga"), with or without a
  // plural "s". It has to be the whole word: matching just the start would
  // block "nugget", "negative" and "Niagara".
  const blind = vowelBlind(key).replace(/s$/, "");
  return ANY_VOWEL_KEYS.includes(blind);
}

const isAllowedWord = (word: string) => ALLOWED_KEYS.has(letters(word));
const isTiny = (word: string) => letters(word).length <= 2; // "f", "u", "ck"

/*
 * Finds the offensive parts of a text, as lists of word positions. Single
 * words are checked, and so are neighbouring words glued together, because
 * "knee gers" is one word split in two and "f u c k" is one word spelled out.
 * Only the smallest group that spells something is kept, so the innocent
 * words around it are left alone.
 */
function offensiveGroups(words: string[]) {
  const bad = (from: number, to: number) =>
    offensiveWord(words.slice(from, to).join(""), to - from > 1);
  const groups: number[][] = [];
  for (let start = 0; start < words.length; start++) {
    for (let end = start + 1; end <= Math.min(words.length, start + 8); end++) {
      const size = end - start;
      // A real innocent word ("cuento") is never part of a glued group, and
      // long groups are only for letters spelled out one by one.
      if (size > 1 && words.slice(start, end).some(isAllowedWord)) break;
      if (size > 3 && !words.slice(start, end).every(isTiny)) break;
      if (!bad(start, end)) continue;
      if (size > 1 && (bad(start + 1, end) || bad(start, end - 1))) continue;
      // Spelled-out letters that come right after belong to it too:
      // "f u c" is caught, and the "k" after it is starred with it.
      let last = end;
      while (last < words.length && isTiny(words[last]) && bad(start, last + 1))
        last++;
      groups.push(Array.from({ length: last - start }, (_, i) => start + i));
    }
  }
  return groups;
}

/* Is this text offensive? Used for guesses and frog names. */
export function isOffensive(text: string) {
  if (FAMOUS.has(plainName(text))) return false;
  return offensiveGroups(text.split(/\s+/).filter(Boolean)).length > 0;
}

/* Replaces offensive words in a chat message with stars. */
export function maskOffensive(text: string) {
  const parts = text.split(/(\s+)/); // keeps the spaces between words
  const wordSpots = parts.flatMap((part, index) =>
    part.trim() ? [index] : [],
  );
  const hide = new Set<number>();
  for (const group of offensiveGroups(wordSpots.map((spot) => parts[spot]))) {
    for (const position of group) hide.add(wordSpots[position]);
  }
  return parts
    .map((part, index) => (hide.has(index) ? "★".repeat(part.length) : part))
    .join("");
}

/* ---- Does it look like a real word? ------------------------------------------ */

/*
 * A quick test for keyboard mashing ("asdfgh", "xkqzt"). Real words in
 * English and Spanish follow patterns of letters; the game learns those
 * patterns from its own word list (see learnWordShapes in words.ts).
 */
let pairOdds: Map<string, number> | null = null;

/* Five keys in a row on the keyboard ("asdfg", "hjkl;") are never a word. */
const KEYBOARD_RUNS = ["qwertyuiop", "asdfghjkl", "zxcvbnm"].flatMap((row) =>
  Array.from({ length: row.length - 4 }, (_, i) => row.slice(i, i + 5)),
);

export function learnWordShapes(knownWords: string[]) {
  const counts = new Map<string, number>();
  let total = 0;
  for (const word of knownWords) {
    for (const part of word.split(" ")) {
      const padded = `^${letters(part)}$`;
      for (let i = 0; i < padded.length - 1; i++) {
        const pair = padded.slice(i, i + 2);
        counts.set(pair, (counts.get(pair) ?? 0) + 1);
        total++;
      }
    }
  }
  pairOdds = new Map(
    [...counts].map(([pair, count]) => [pair, Math.log(count / total)]),
  );
}

export function looksLikeAWord(text: string) {
  const parts = text.split(/[\s.&-]+/).filter(Boolean);
  // Short pieces without vowels are fine next to a real word: "Dr House",
  // "Mr Bean", "JK Rowling", "Jay Z", "Samuel L Jackson". Alone they are not.
  const isInitials = (part: string) => /^[^\d\W_]{1,3}$/.test(part) && !/[aeiouy]/i.test(part);
  const real = parts.filter((part) => !isInitials(part));
  return (
    real.some((part) => letters(part).length > 2) || real.length === parts.length
  ) && real
    .every((part) => {
      const plain = spelled(part);
      if (plain.length < 2) return /[aeiouy]/.test(plain);
      if (/(.)\1\1/.test(part.toLowerCase())) return false; // "zzz", "aaaa"
      if (!/[aeiouy]/.test(plain)) return false; // no vowel at all
      if (/[^aeiouy]{6,}/.test(plain)) return false; // "xkcdtf"
      if (KEYBOARD_RUNS.some((run) => plain.includes(run))) return false; // "asdfg"
      if (!pairOdds) return true;
      const padded = `^${letters(part)}$`;
      let sum = 0;
      let unseen = 0;
      for (let i = 0; i < padded.length - 1; i++) {
        const odds = pairOdds.get(padded.slice(i, i + 2));
        if (odds === undefined) unseen++;
        sum += odds ?? -12;
      }
      const pairs = padded.length - 1;
      // Too many letter pairs that never appear in real words, or too
      // unusual on average: probably keyboard mashing.
      return unseen <= Math.max(1, Math.floor(pairs / 4)) && sum / pairs > -8;
    });
}
