"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import type { Look } from "../lib/catalog";
import {
  FROG_HEIGHT,
  FROG_WIDTH,
  isOriginalLook,
  paintFrog,
} from "../lib/frog-paint";

/*
 * Frog
 * ----
 * Shows the frog wearing a "look" (a color, a hat and a costume).
 *
 *   <Frog look={player.look} className="w-40" />
 *
 * If the look is the original one, it simply shows a ready-made picture. Otherwise it
 * paints the color, robe and hat onto a <canvas> (see app/lib/frog-paint.ts).
 *
 * `detail` is how sharp to paint: 1 is full size, 0.4 is plenty for small
 * cards and paints much faster.
 */
export default function Frog({
  look,
  className = "",
  detail = 1,
}: {
  look: Look;
  className?: string;
  detail?: number;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const { skin, hat, costume } = look;
  const original = isOriginalLook(look);

  // Repaint whenever the look changes. An effect runs after the component is
  // on the page, which is when the <canvas> exists to draw on.
  useEffect(() => {
    if (original || !canvas.current) return;
    paintFrog(canvas.current, { skin, hat, costume }, detail).catch(() => {
      // The pictures failed to load. The canvas just stays empty.
    });
  }, [original, skin, hat, costume, detail]);

  if (original) {
    return (
      <Image
        src="/frog/frog-classic.png"
        alt=""
        width={FROG_WIDTH}
        height={FROG_HEIGHT}
        className={`h-auto ${className}`}
        draggable={false}
      />
    );
  }

  return (
    <canvas
      ref={canvas}
      width={Math.round(FROG_WIDTH * detail)}
      height={Math.round(FROG_HEIGHT * detail)}
      className={`h-auto ${className}`}
      style={{ aspectRatio: `${FROG_WIDTH} / ${FROG_HEIGHT}` }}
      aria-hidden="true"
    />
  );
}
