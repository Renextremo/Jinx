import type { CSSProperties, Ref } from "react";
import Link from "next/link";
import type { MessageKey } from "../lib/messages";
import T, { ChunkyT } from "./T";

/*
 * LilyPad
 * -------
 * A lily pad you can click. It is a link, so clicking it goes to another
 * page (`href`).
 *
 * The pad is an SVG drawing made of a few stacked shapes: rings on the
 * water, a darker side for thickness, the top of the leaf, some veins, and a
 * highlight. The label is normal text laid over the drawing.
 *
 * `tone` picks the colors: "green" for CASUAL, "red" for RANKED (the same
 * colors as those pages' skies).
 */

const INK = "#12051f";

const TONES = {
  green: {
    top: "#4fc46a",
    topShade: "#3fae59",
    side: "#22803c",
    vein: "#36a050",
    shine: "#c8f5d2",
  },
  red: {
    top: "#e0414f",
    topShade: "#c93342",
    side: "#8e1a28",
    vein: "#b52a38",
    shine: "#ffc2c8",
  },
};

/* The outline of the leaf. Close to an oval, but slightly uneven on purpose
   so it looks drawn by hand.                                                */
const LEAF =
  "M121 10C175 7 229 31 228 70C227 109 176 131 118 130C61 129 12 106 13 68C14 32 66 13 121 10Z";

type LilyPadProps = {
  href: string;
  label: MessageKey; // which text from messages.ts to show on the pad
  note: MessageKey; // small handwritten line under the pad
  tone: keyof typeof TONES;
  tilt?: number; // how many degrees it leans when hovered
  delay?: number; // seconds, so the two pads do not bob in step
  ref?: Ref<HTMLAnchorElement>;
  style?: CSSProperties;
  className?: string;
};

export default function LilyPad({
  href,
  label,
  note,
  tone,
  tilt = -3,
  delay = 0,
  ref,
  style,
  className = "",
}: LilyPadProps) {
  const colors = TONES[tone];

  return (
    <Link
      ref={ref}
      href={href}
      className={`pad ${className}`}
      style={
        {
          "--tilt": `${tilt}deg`,
          "--bob-delay": `${delay}s`,
          ...style,
        } as CSSProperties
      }
    >
      <span className="pad-body">
        {/* Rings spreading out on the water */}
        <svg className="pad-water" viewBox="0 0 240 150" aria-hidden="true">
          <ellipse className="pad-ripple" cx="120" cy="84" rx="112" ry="60" />
          <ellipse
            className="pad-ripple"
            style={{ animationDelay: `${delay + 1.8}s` }}
            cx="120"
            cy="84"
            rx="112"
            ry="60"
          />
        </svg>

        <span className="pad-float">
          <span className="pad-top">
            <svg className="pad-art" viewBox="0 0 240 150" aria-hidden="true">
              {/* Side of the leaf: the same shape, pushed down */}
              <path
                d={LEAF}
                transform="translate(0 13)"
                fill={colors.side}
                stroke={INK}
                strokeWidth="6"
                strokeLinejoin="round"
              />
              {/* Top of the leaf */}
              <path
                d={LEAF}
                fill={colors.top}
                stroke={INK}
                strokeWidth="6"
                strokeLinejoin="round"
              />

              {/* A darker patch along the bottom edge, for a flat cartoon shadow */}
              <path
                d="M19 86C52 116 96 124 122 124C160 124 200 112 222 86C214 112 172 128 118 127C68 126 28 110 19 86Z"
                fill={colors.topShade}
              />

              {/* The crease where a real lily pad has its gap. Ours is filled in. */}
              <path
                d="M120 70L216 50"
                fill="none"
                stroke={colors.side}
                strokeWidth="4"
                strokeLinecap="round"
                opacity="0.75"
              />

              {/* Short veins running out from the middle */}
              <g
                stroke={colors.vein}
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              >
                <path d="M120 70L58 55" />
                <path d="M120 70L68 95" />
                <path d="M120 70L114 108" />
                <path d="M120 70L167 98" />
                <path d="M120 70L152 33" />
                <path d="M120 70L93 33" />
              </g>

              {/* Highlights along the top edge */}
              <path
                d="M30 54C44 32 82 21 112 20"
                fill="none"
                stroke={colors.shine}
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M126 19.5L138 20"
                fill="none"
                stroke={colors.shine}
                strokeWidth="5"
                strokeLinecap="round"
              />

              {/* Two drops of water */}
              <ellipse
                cx="196"
                cy="78"
                rx="7"
                ry="4.5"
                fill="#ffffff"
                opacity="0.5"
              />
              <ellipse
                cx="184"
                cy="88"
                rx="3.5"
                ry="2.4"
                fill="#ffffff"
                opacity="0.4"
              />
            </svg>

            <span className="pad-label">
              <ChunkyT k={label} sheenDelay={delay * 2} />
            </span>
          </span>
        </span>
      </span>

      <span className="pad-note">
        <T k={note} />
      </span>
    </Link>
  );
}
