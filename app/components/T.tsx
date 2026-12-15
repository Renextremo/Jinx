import { MESSAGES, fill } from "../lib/messages";
import type { MessageKey } from "../lib/messages";
import type { Text } from "../lib/catalog";
import ChunkyText from "./ChunkyText";

/*
 * T  (short for "translate")
 * --------------------------
 * Shows a piece of text in the player's language.
 *
 *   <T k="shop.buy" />                        text from messages.ts
 *   <T k="common.level" values={{ n: 4 }} />  with a value dropped in
 *   <T text={item.name} />                    text from the catalog
 *
 * How it works: it puts BOTH languages on the page, each in its own <span>,
 * and CSS hides the one that is not in use (see "Languages" in globals.css).
 * Because the choice is made by CSS, the right language is there from the
 * very first moment the page appears, with no flash of the wrong one.
 */

type TProps =
  | {
      k: MessageKey;
      text?: undefined;
      values?: Record<string, string | number>;
    }
  | { text: Text; k?: undefined; values?: Record<string, string | number> };

/* Looks up both versions of a text. */
function both({ k, text, values }: TProps) {
  const source: Text = k ? MESSAGES[k] : text;
  return { en: fill(source.en, values), es: fill(source.es, values) };
}

export default function T(props: TProps) {
  const { en, es } = both(props);
  return (
    <>
      <span data-lang="en">{en}</span>
      <span data-lang="es" lang="es">
        {es}
      </span>
    </>
  );
}

/* The same idea, but in the shiny outlined button lettering. */
export function ChunkyT({
  sheenDelay,
  ...props
}: TProps & { sheenDelay?: number }) {
  const { en, es } = both(props);
  return (
    <>
      <span data-lang="en">
        <ChunkyText sheenDelay={sheenDelay}>{en}</ChunkyText>
      </span>
      <span data-lang="es" lang="es">
        <ChunkyText sheenDelay={sheenDelay}>{es}</ChunkyText>
      </span>
    </>
  );
}
