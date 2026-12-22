"use client";

import { useId } from "react";
import { DEFAULT_LOOK } from "../lib/catalog";
import type { Look } from "../lib/catalog";
import Frog from "./Frog";
import { INK, SIDE, TOP, design } from "./pad-designs";
import type { Side } from "./pad-designs";

/*
 * FrogPad
 * -------
 * The pad a frog stands on, in every design sold in the shop.
 *
 *   <FrogPad padId="pad-galaxy" side="left" className="actor-pad" />
 *
 * Every pad is the same shape: a flat oval (the top) on a thicker oval (the
 * side), drawn in a 240 x 70 box. Leaf pads have the outline of a real leaf
 * instead. What is painted on them is in pad-designs.tsx; the outline, the
 * shading and the moonlight are added here, so all of them match each other
 * and the lily pads in the pond.
 *
 * `plain` draws only the basic shape and colors (for its reflection).
 */
/* The shadow of a frog that looks left (it is mirrored for the others).
   `body` is the soft shape of the whole frog; `touch` is the dark part right
   under its belly, hands and feet, where no light gets in. */
const oval = (x: number, y: number, rx: number, ry: number) =>
  `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0Z`;
const SHADOW = {
  body: "M26 37C42 31 92 25 130 25C170 25 206 32 218 38C220 42 202 44 178 44C162 44 152 45 136 46.5C120 48.5 108 50.5 84 50.5C66 50.5 60 46.5 48 44C34 43 22 41 26 37Z",
  touch: [
    oval(131, 34, 33, 5), // belly
    oval(80, 45.6, 23, 2.3), // front hand
    oval(44, 40.4, 20, 1.9), // the other hand
    oval(189, 38.8, 29, 2.3), // back foot
  ].join(""),
};
const WHOLE_PAD = {
  filterUnits: "userSpaceOnUse",
  x: 0,
  y: 0,
  width: 240,
  height: 70,
  colorInterpolationFilters: "sRGB",
} as const;

export const DEFAULT_PAD = DEFAULT_LOOK.pad;

export default function FrogPad({
  padId,
  side = "right",
  className = "",
  plain = false,
}: {
  padId?: string;
  side?: Side;
  className?: string;
  plain?: boolean;
}) {
  // Gradient ids must be unique on the page, and two frogs can stand on
  // the same design, so each pad makes its own.
  const uid = `pad${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const look = design(padId ?? DEFAULT_PAD, side, uid);
  const { leaf, outline = true, ink = INK, shine = 0.8 } = look;

  /* The shape of the top, painted in some way. */
  const top = (paint: React.SVGProps<SVGPathElement & SVGEllipseElement>) =>
    leaf ? (
      <g transform="translate(120 32)">
        <path d={leaf.outline} strokeLinejoin="round" {...paint} />
      </g>
    ) : (
      <ellipse {...TOP} {...paint} />
    );

  return (
    <svg
      className={`${className} ${look.className ?? ""}`}
      viewBox="0 0 240 70"
      overflow="visible"
      aria-hidden="true"
    >
      <defs>
        {look.defs}
        <clipPath id={`${uid}-top`}>
          {leaf ? (
            <path d={leaf.outline} transform="translate(120 32)" />
          ) : (
            <ellipse {...TOP} />
          )}
        </clipPath>
        <clipPath id={`${uid}-side`}>
          <ellipse {...SIDE} />
        </clipPath>
        {/* The side turns away from the light at both ends */}
        <linearGradient id={`${uid}-turn`}>
          <stop offset="0" stopColor="#0a0220" stopOpacity="0.6" />
          <stop offset="0.25" stopColor="#0a0220" stopOpacity="0" />
          <stop offset="0.7" stopColor="#0a0220" stopOpacity="0.05" />
          <stop offset="1" stopColor="#0a0220" stopOpacity="0.65" />
        </linearGradient>
        <radialGradient id={`${uid}-moon`}>
          <stop offset="0" stopColor="#f2f6ff" stopOpacity="0.42" />
          <stop offset="1" stopColor="#dfe6ff" stopOpacity="0" />
        </radialGradient>
        {/* Shadows lie flat, so they blur more sideways than in depth */}
        <filter id={`${uid}-soft`} {...WHOLE_PAD}>
          <feGaussianBlur stdDeviation="6 2.4" />
        </filter>
        <filter id={`${uid}-close`} {...WHOLE_PAD}>
          <feGaussianBlur stdDeviation="2.2 0.8" />
        </filter>
        <linearGradient id={`${uid}-lit`} x1="0.3" y1="0" x2="0.5" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.2" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.16" />
        </linearGradient>
      </defs>

      {!plain && look.under}

      {/* The thick side under the top. A leaf is thin: just its edge. */}
      {leaf ? (
        <g transform="translate(0 4.5)">
          {top({ fill: look.side, stroke: ink, strokeWidth: 2.6 })}
        </g>
      ) : outline ? (
        <>
          <ellipse {...SIDE} fill={look.side} />
          {!plain && (
            <g clipPath={`url(#${uid}-side)`}>
              {look.rim}
              <ellipse {...SIDE} fill={`url(#${uid}-turn)`} />
              {/* The shade the top casts on it */}
              <ellipse
                {...TOP}
                cy={TOP.cy + 2.4}
                fill="none"
                stroke="#0a0220"
                strokeWidth="3"
                opacity="0.25"
              />
            </g>
          )}
          <ellipse {...SIDE} fill="none" stroke={ink} strokeWidth="2.8" />
        </>
      ) : (
        plain && <ellipse {...SIDE} fill={look.side} />
      )}

      {plain ? (
        top({ fill: look.top })
      ) : (
        <g clipPath={`url(#${uid}-top)`}>
          {top({ fill: look.top })}
          {look.deco}
          {outline && !leaf && (
            <>
              {/* Darker towards the edge, which makes it look rounded */}
              <ellipse
                {...TOP}
                fill="none"
                stroke={ink}
                strokeWidth="13"
                opacity="0.1"
              />
              <ellipse
                {...TOP}
                fill="none"
                stroke={ink}
                strokeWidth="7"
                opacity="0.16"
              />
            </>
          )}
          {shine > 0 && (
            <ellipse
              cx="92"
              cy="20"
              rx="92"
              ry="17"
              fill={`url(#${uid}-moon)`}
              opacity={shine}
            />
          )}
          {/* The frog's shadow. It is multiplied with the pad, so the pad's own
              colors get darker instead of grey. */}
          <g
            transform={
              side === "left" ? "translate(240 0) scale(-1 1)" : undefined
            }
            fill="#33264f"
            style={{ mixBlendMode: "multiply" }}
          >
            <path
              d={SHADOW.body}
              filter={`url(#${uid}-soft)`}
              opacity={outline ? 0.5 : 0.34}
            />
            <path
              d={SHADOW.touch}
              filter={`url(#${uid}-close)`}
              opacity={outline ? 0.85 : 0.5}
            />
          </g>
        </g>
      )}
      {outline && (
        <>
          {top({ fill: "none", stroke: ink, strokeWidth: 2.6 })}
          {/* The far rim catches the moon */}
          {!plain && (
            <g transform="translate(2.16 2.1) scale(0.982 0.968)">
              {top({
                fill: "none",
                stroke: `url(#${uid}-lit)`,
                strokeWidth: 1.5,
              })}
            </g>
          )}
        </>
      )}
      {!plain && look.over}
    </svg>
  );
}

/*
 * FrogOnPad
 * ---------
 * A frog standing on its lily pad, for the shop and the profile page.
 *
 *   <FrogOnPad look={save.look} className="w-40" />
 */
export function FrogOnPad({
  look,
  detail = 0.5,
  className = "",
}: {
  look: Look;
  detail?: number;
  className?: string;
}) {
  return (
    <span className={`frog-on-pad ${className}`}>
      <FrogPad padId={look.pad} className="frog-on-pad-pad" />
      <span className="frog-on-pad-frog">
        <Frog look={look} detail={detail} className="w-full" />
      </span>
    </span>
  );
}
