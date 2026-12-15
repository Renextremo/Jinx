import type { CSSProperties } from "react";

/*
 * ChunkyText
 * ----------
 * White, shiny text with a thick cartoon outline. Used on every button.
 *
 * The look comes from the `.chunky` rules in globals.css. Those rules need a
 * copy of the word in a `data-text` attribute, and this component fills that
 * in so the word only has to be typed once:
 *
 *   <ChunkyText>PLAY</ChunkyText>
 *
 * `sheenDelay` (seconds) offsets the shine, so two labels next to each other
 * do not flash at the exact same moment.
 */
export default function ChunkyText({
  children,
  sheenDelay = 0,
}: {
  children: string;
  sheenDelay?: number;
}) {
  return (
    <span
      className="chunky"
      data-text={children}
      style={{ "--sheen-delay": `${sheenDelay}s` } as CSSProperties}
    >
      {children}
    </span>
  );
}
