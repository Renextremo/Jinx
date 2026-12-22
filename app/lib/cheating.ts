/*
 * cheating.ts
 * -----------
 * Catches players who use their turn to tell their teammate what to write
 * next: "say moon", "type moon", "the next word is moon", "di luna",
 * "escribe luna"... In English and Spanish, whatever language they play in.
 *
 * The word is turned down before anyone else sees it, so the hint never
 * arrives. A word like "say" on its own is a fair guess and is left alone.
 *
 * Common ways around it are covered too: "saaay moon", "s4y moon",
 * "say-moon", "s a y moon" and "saymoon".
 */

/* "Look" letters that stand in for real ones: "s4y" is "say". */
const LOOKALIKES: Record<string, string> = {
  "0": "o",
  "1": "i",
  "3": "e",
  "4": "a",
  "5": "s",
  "7": "t",
  "@": "a",
  $: "s",
};

/* "sayyy" and "say" become the same. The lists below go through this too. */
const squash = (text: string) => text.replace(/(.)\1+/g, "$1");
const words = (list: string) => new Set(list.split(/\s+/).map(squash));

/* Lowercase words without accents or symbols. */
function plainWords(text: string) {
  return (
    text
      .toLowerCase()
      .replace(/[013457@$]/g, (sign) => LOOKALIKES[sign])
      .normalize("NFD")
      .replace(/[\u0300-\u036f'\u2018\u2019`\u00b4]/g, "")
      .replace(/[^a-z]+/g, " ")
      .trim()
      // Letters spelled out one by one: "s a y" is "say".
      .replace(/\b[a-z](?: [a-z]\b)+/g, (run) => run.replace(/ /g, ""))
      .split(" ")
      .filter(Boolean)
  );
}

/* Words that can come before the order: "ok now just say moon". */
const FILLERS = words(
  `ok okay now just please pls plz lets let us both you u we i im ill go to
   gonna going should must can have next then and so hey yo bro
   ahora solo porfa porfavor por favor vamos vamo a tu yo los dos hay que
   tienes tenemos debes puedes voy luego y oye ya entonces`,
);

/* Orders that give the next word away wherever they start the guess. */
const ORDERS = words(
  `say says saying sey sya type typing write writing guess repeat
   di dime digan digamos digo diga decime deci dilo digas
   escribe escribi escriban escribamos escriba escribes
   pon ponle pongan pongamos poner adivina repite repitan`,
);

/* These also start plenty of fair guesses ("pick up truck"), so the fair
   ones are listed in FAIR below. */
const CHOICES = words("put try pick choose use elige elijan escoge");

/* Only an order after a filler: "vamos a decir luna" is, "decir adiós" is
   just a guess. */
const AFTER_FILLER = words("decir escribir");

/* Real phrases that look like orders. */
const FAIR = [
  /^(never say never|simon says)$/,
  /^guess (who|what|work)$/,
  /^type (writer|face|set|[abcdo]|one|two)$/,
  /^write (off|up|down|in)$/,
  /^pick (up|up truck|up line|me up|axe?|pocket|nose)$/,
  /^put (put|put golf|out|off|on|away|down|up)$/,
  /^try (hard|out|again)$/,
  /^use (less|full|up)$/,
  /^adivina quien$/,
  /^di (caprio|maria|stefano|marzio)$/,
];

/* "next word moon", "the word is moon", "la palabra es luna". */
const ANNOUNCED =
  /\b(?:word|answer|palabra|respuesta)(?: (?:siguiente|proxima))? (?:is|es|will be|sera|should be) ./;
const NEXT_WORD =
  /\b(?:next word|(?:siguiente|proxima) palabra|palabra siguiente) ./;

/*
 * Is this guess really an order to a teammate?
 *
 * `isKnown` says whether the game knows a word. It is used for orders glued
 * to a word ("saymoon"), so "sayonara" stays a fair guess.
 */
export function tellsTheWord(
  text: string,
  isKnown: (word: string) => boolean,
): boolean {
  const typed = plainWords(text);
  const parts = typed.map(squash);
  const phrase = typed.join(" ");
  if (!phrase || FAIR.some((rule) => rule.test(phrase))) return false;
  if (ANNOUNCED.test(phrase) || NEXT_WORD.test(phrase)) return true;

  let start = 0;
  while (start < parts.length - 1 && FILLERS.has(parts[start])) start++;
  const order = parts[start];
  if (start < parts.length - 1) {
    if (ORDERS.has(order) || CHOICES.has(order)) return true;
    if (start > 0 && AFTER_FILLER.has(order)) return true;
  }
  // "moon say it", "luna dilo", "you say moon": "say" in any spot but alone.
  if (parts.length > 1 && (parts.includes("say") || parts.includes("dilo")))
    return true;

  // Glued together: "saymoon", "escribeluna".
  const glued = /^(?:sa+y+|escribe+)(.{3,})$/.exec(typed[start] ?? "");
  return !!glued && !isKnown(text) && isKnown(glued[1]);
}
