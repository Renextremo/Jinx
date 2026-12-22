import type { ReactNode } from "react";

/*
 * Icons
 * -----
 * Every small symbol in the game, drawn as SVG so they stay sharp at any
 * size. Each icon is a tiny component:
 *
 *   <ShopIcon className="size-6" />
 *
 * Line icons use `currentColor`, which means they take the text color of
 * whatever they sit inside.
 */

type IconProps = { className?: string };

/* The shared frame for line icons: 24x24, rounded strokes. */
function LineIcon({
  className,
  children,
}: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

/* The shared frame for solid icons (the top bar): filled shapes with softly
   rounded corners. Details are drawn over them in a see-through dark. */
function SolidIcon({
  className,
  children,
}: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      fillRule="evenodd"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

/* ---- The four menu buttons ------------------------------------------------- */
export function ProfileIcon({ className }: IconProps) {
  return (
    <SolidIcon className={className}>
      {/* A wizard hat like the frog's: the tall cone flops over to the
          right at the tip, over a wide brim. */}
      <path d="M6.2 16.8C7.4 13.6 8.2 10.2 9.4 7.4C10.6 4.5 12.7 2.4 15.4 2.2C18.3 2 20.5 4.3 21.5 7.8C21.8 8.9 21.8 10 21.5 11.2C20.8 9.3 19.4 7.9 17.7 7.3C16.7 7 16 7.8 16 9C16 11.8 16.7 14.4 17.8 16.8Z" />
      <path d="M1 17.3C3.2 16.2 7.2 15.5 12 15.5S20.8 16.2 23 17.3C22.4 19.5 17.8 20.8 12 20.8S1.6 19.5 1 17.3Z" />
    </SolidIcon>
  );
}

export function FriendsIcon({ className }: IconProps) {
  return (
    <SolidIcon className={className}>
      {/* The friend behind is a little see-through */}
      <g opacity="0.62">
        <circle cx="17" cy="7.6" r="2.9" />
        <path d="M17.9 19.2h3.2c.7 0 1.1-.5 1-1.2-.4-2.8-2.3-4.4-5.2-4.5 1.1 1.2 1.6 3 1.6 4.7Z" />
      </g>
      <circle cx="8.6" cy="7.4" r="3.8" />
      <path d="M1.9 19.3c.2-3.7 2.9-5.6 6.7-5.6s6.5 1.9 6.7 5.6c0 .8-.5 1.3-1.2 1.3H3.1c-.7 0-1.2-.5-1.2-1.3Z" />
    </SolidIcon>
  );
}

export function ShopIcon({ className }: IconProps) {
  return (
    <SolidIcon className={className}>
      <path
        d="M8.2 10V6.8a3.8 3.8 0 0 1 7.6 0V10"
        fill="none"
        strokeWidth="2.2"
      />
      <path d="M5.9 8.4h12.2c.7 0 1.2.5 1.3 1.1l1 9.8c.1.9-.6 1.6-1.4 1.6H5c-.8 0-1.5-.7-1.4-1.6l1-9.8c.1-.6.6-1.1 1.3-1.1Z" />
      {/* The fly from the Flies counter, as a plain flat shape. The ball's
          outline has the bag's color, which keeps it apart from the wings. */}
      <g
        transform="translate(12 14.75) scale(0.56) translate(-12 -12.1)"
        fill="var(--icon-detail, #12051f80)"
        stroke="none"
      >
        <path d={FLY_WING} transform={FLY_WING_PLACE} />
        <path
          d={FLY_WING}
          transform={`translate(24 0) scale(-1 1) ${FLY_WING_PLACE}`}
        />
        <circle
          cx="12"
          cy="15.4"
          r="6.2"
          stroke="currentColor"
          strokeWidth="2"
        />
      </g>
    </SolidIcon>
  );
}

/*
 * The Missions button: a parchment scroll on two wooden rods, with a quest
 * list written on it (one done, one to go) and a red wax seal. The whole
 * button is this drawing, see ".missions-btn" in app/extras.css.
 */
export function MissionScroll({ className }: IconProps) {
  const ink = "var(--color-jinx-ink)";
  // One rod, with the parchment rolled around it. Drawn at the top, and
  // again at the bottom.
  const rod = (
    <>
      <g fill="#a8642c" stroke={ink} strokeWidth="3">
        <rect x="1.5" y="5" width="9" height="9" rx="4" />
        <rect x="65.5" y="5" width="9" height="9" rx="4" />
      </g>
      <path
        d="M3.8 7.6h3.4M68.8 7.6h3.4"
        stroke="#e2a362"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <rect
        x="7"
        y="2.5"
        width="62"
        height="14"
        rx="6.5"
        fill="#f6deA2"
        stroke={ink}
        strokeWidth="3"
      />
      <path
        d="M10 12.6c8 1.4 48 1.4 56 0"
        fill="none"
        stroke="#cf9f54"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M13 6.4h36M54 6.4h5"
        stroke="#fff6d8"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </>
  );
  return (
    <svg
      viewBox="0 0 76 80"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      {/* The sheet, with worn edges */}
      <path
        d="M10 10h56l-.8 8 1.3 6-1.6 7 1.5 8-1.2 7 1.3 8-1 14H10.500l1-9-1.700-7 1.500-7-1.300-8 1.600-7-1.700-8Z"
        fill="#efd08c"
        stroke={ink}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M12.500 17h51l-.4 4.500c-14 1.500-36 1.500-50.200 0Z"
        fill="#c9974c"
      />
      <path
        d="M13.500 33l2.500 1.500M14 49l2 -1M62 30l-2.500 1M62.500 52l-2.500-1.500"
        stroke="#c9974c"
        strokeWidth="1.800"
        strokeLinecap="round"
      />
      {/* The quest list, written with a quill */}
      <g
        className="scroll-list"
        stroke="#5a2c10"
        strokeWidth="2.700"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Writing on the left, the check (and the one to go) on the right */}
        <path d="M21 28.8c4-1.2 8 1 11.5-.2 3-.8 4.5.4 6.5 0M45 28.5l2.8 3 5.2-6.5" />
        <path d="M21 39.7c3.5-1 6.5.8 10 0 2-.5 3.5 0 5 0M46.5 39.5h5" />
      </g>
      {rod}
      <g transform="translate(0 59.500)">{rod}</g>
      {/* Wax seal */}
      <g className="scroll-seal">
        <path
          d="M61 57.200c2.400-1.200 4.200.6 5.700 1.600 1.800.5 4.200.700 4.500 3.200.200 1.900 1.900 3.300 1.200 5.400-.600 1.800-.600 3.800-2.600 4.700-1.700.700-2.700 2.800-4.900 2.500-1.900-.300-3.700.700-5.300-.600-1.500-1.100-3.600-1.500-4.100-3.600-.400-1.900-1.800-3.400-1-5.300.700-1.700.500-3.900 2.500-4.800 1.500-.600 2.300-2.500 4-3.100Z"
          fill="#d1283a"
          stroke={ink}
          strokeWidth="2.600"
        />
        <path
          d="M58.600 62.200c1-1.500 2.700-2.300 4.600-2.200"
          stroke="#ff8f8f"
          strokeWidth="1.900"
          strokeLinecap="round"
        />
        <path
          d="M63.500 61.900l1.300 2.800 3 .3-2.300 2 .700 3-2.700-1.600-2.700 1.600.700-3-2.300-2 3-.300Z"
          fill="#7d0f20"
        />
      </g>
    </svg>
  );
}

export function SettingsIcon({ className }: IconProps) {
  return (
    <SolidIcon className={className}>
      {/* A gear with eight teeth and a hole in the middle */}
      <path d="M10.28 5.11L10.48 2.42L13.52 2.42L13.72 5.11L15.66 5.91L17.70 4.15L19.85 6.30L18.09 8.34L18.89 10.28L21.58 10.48L21.58 13.52L18.89 13.72L18.09 15.66L19.85 17.70L17.70 19.85L15.66 18.09L13.72 18.89L13.52 21.58L10.48 21.58L10.28 18.89L8.34 18.09L6.30 19.85L4.15 17.70L5.91 15.66L5.11 13.72L2.42 13.52L2.42 10.48L5.11 10.28L5.91 8.34L4.15 6.30L6.30 4.15L8.34 5.91ZM15.1 12A3.1 3.1 0 1 0 8.9 12A3.1 3.1 0 1 0 15.1 12Z" />
    </SolidIcon>
  );
}

/* ---- Small helpers ---------------------------------------------------------- */
export function HomeIcon({ className }: IconProps) {
  return (
    <SolidIcon className={className}>
      <path d="M12 3.4 3 11.2c-.6.6-.3 1.5.6 1.5h1.8v6.6c0 .9.7 1.6 1.6 1.6h10c.9 0 1.6-.7 1.6-1.6v-6.6h1.8c.9 0 1.2-.9.6-1.5Z" />
    </SolidIcon>
  );
}

/* Back: an arrow pointing left. */
export function BackIcon({ className }: IconProps) {
  return (
    <SolidIcon className={className}>
      <path
        d="M19.8 12H5.2M11.4 5.4 4.8 12l6.6 6.6"
        fill="none"
        strokeWidth="3.6"
      />
    </SolidIcon>
  );
}

export function LockIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
      <path d="M8 10.5V8a4 4 0 018 0v2.5" />
    </LineIcon>
  );
}

export function CheckIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M4.5 12.5l5 5 10-11" />
    </LineIcon>
  );
}

export function CopyIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1" />
      <path d="M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1" />
    </LineIcon>
  );
}

export function TrashIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13" />
    </LineIcon>
  );
}

/* ---- Flies (the currency) ----------------------------------------------------
   A fly, kept very simple: a shiny round ball with two wings.               */
const FLY_WING =
  "M11.6 11.6C6.8 12.4 1.5 10.2 1.3 6C1.1 2.8 4.6 1.7 7.4 3.6C9.9 5.3 11.6 8.4 11.6 11.6Z";
const FLY_WING_PLACE =
  "translate(11.2 12) rotate(-13) scale(0.94) translate(-11.6 -11.6)";

export function FlyIcon({ className }: IconProps) {
  const wing = (
    <g transform={FLY_WING_PLACE}>
      <path
        d={FLY_WING}
        fill="#a9d3f5"
        stroke="#12051f"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* The lit part, two fine veins and a glint */}
      <path
        d="M10.4 9.6C7.6 9.4 3.4 8.4 2.4 5.6C2.3 3.4 4.8 2.9 6.9 4.4C8.7 5.7 10 7.6 10.4 9.6Z"
        fill="#e9f7ff"
      />
      <path
        d="M10.6 10.6C8.4 8.6 6.4 6.6 4 5.4M8.4 8.7C6.8 8.7 5.2 8.3 3.9 7.5"
        fill="none"
        stroke="#7fb2de"
        strokeWidth="0.55"
        strokeLinecap="round"
      />
    </g>
  );
  return (
    <svg viewBox="-0.8 0.2 25.6 25.6" className={className} aria-hidden="true">
      {wing}
      <g transform="translate(24 0) scale(-1 1)">{wing}</g>
      {/* The ball: dark below, lit from above, with a shine */}
      <circle
        cx="12"
        cy="15.4"
        r="6.3"
        fill="#2b2a45"
        stroke="#12051f"
        strokeWidth="1.5"
      />
      <path
        d="M6.6 14.6A5.5 5.5 0 0 1 17.4 14.6C17.2 17 14.8 18.3 12 18.3S6.8 17 6.6 14.6Z"
        fill="#47466b"
      />
      <path
        d="M7.5 13.7A4.8 4.8 0 0 1 16.5 13.7C16 15.2 14.2 15.9 12 15.9S8 15.2 7.5 13.7Z"
        fill="#66659a"
      />
      <path
        d="M8 18.9A5.4 5.4 0 0 0 16 18.9"
        fill="none"
        stroke="#8f83d6"
        strokeWidth="0.8"
        strokeLinecap="round"
      />
      <ellipse
        cx="9.9"
        cy="12.5"
        rx="1.7"
        ry="1.05"
        transform="rotate(-28 9.9 12.5)"
        fill="#fff"
      />
      <circle cx="12.6" cy="11.4" r="0.5" fill="#fff" opacity="0.8" />
    </svg>
  );
}

/* ---- Game ---------------------------------------------------------------------- */

/* The star from the frog's hat: a gold rim, yellow, and a lit middle. Same
   shape and colors as `star` in scripts/prepare-clothes.mjs. */
const HAT_STAR =
  "M0 -1L0.27 -0.372L0.951 -0.309L0.437 0.142L0.588 0.809L0 0.46L-0.588 0.809L-0.437 0.142L-0.951 -0.309L-0.27 -0.372Z";

export function HatStarIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="-1.1 -1.195 2.2 2.2"
      className={className}
      aria-hidden="true"
      strokeLinejoin="round"
    >
      <path d={HAT_STAR} fill="#ffe31f" stroke="#d79a00" strokeWidth="0.13" />
      <path
        d={HAT_STAR}
        transform="translate(-0.03 -0.04) scale(0.56)"
        fill="#fff58f"
        stroke="#fff58f"
        strokeWidth="0.16"
      />
    </svg>
  );
}

export function DoorIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M14 4H6v16h8" />
      <path d="M11 12h10M17.5 8.5L21 12l-3.5 3.5" />
    </LineIcon>
  );
}

/* The "Enter" key arrow: down, then back to the left. */
export function EnterIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M19 5v6a3 3 0 01-3 3H6" />
      <path d="M10 9.5L5.5 14l4.5 4.5" />
    </LineIcon>
  );
}

/* Skip ahead: two arrows and a bar, like a "next track" button. */
export function SkipIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M4 6l7 6-7 6zM11 6l7 6-7 6z" />
      <path d="M20 5v14" />
    </LineIcon>
  );
}

/* A gold trophy cup with an ink line: a rim, the cup with a star on it and
   two handles, a stem, and a base on a dark wooden plinth. */
export function TrophyIcon({ className }: IconProps) {
  const INK = "var(--color-jinx-ink)";
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <g strokeLinecap="round" strokeLinejoin="round">
        <path d="M6.2 5.7H3.5v1.4c0 2.4 1.8 4.3 4.1 4.6M17.8 5.7h2.7v1.4c0 2.4-1.8 4.3-4.1 4.6" fill="none" stroke={INK} strokeWidth="3.4" />
        <path d="M6.2 5.7H3.5v1.4c0 2.4 1.8 4.3 4.1 4.6M17.8 5.7h2.7v1.4c0 2.4-1.8 4.3-4.1 4.6" fill="none" stroke="#f5b323" strokeWidth="1.5" />
        <path d="M10.6 14.2h2.8l.6 3.4h-4Z" fill="#e3971a" stroke={INK} strokeWidth="1.1" />
        <path d="M6.6 18c0-.6.5-1 1-1h8.8c.6 0 1 .4 1 1v1H6.6Z" fill="#f5b323" stroke={INK} strokeWidth="1.1" />
        <path d="M5.6 19.1h12.8c.4 0 .7.3.7.7v1.3H4.9v-1.3c0-.4.3-.7.7-.7Z" fill="#b8661a" stroke={INK} strokeWidth="1.1" />
        <path d="M6.1 3.8h11.8v4.6c0 3.6-2.6 6.4-5.9 6.4s-5.9-2.8-5.9-6.4Z" fill="#ffc93c" stroke={INK} strokeWidth="1.2" />
        <path d="M15.7 4.4h1.6v4c0 2.8-1.7 5.1-4.1 5.8 1.6-1.4 2.5-3.5 2.5-5.8Z" fill="#e3971a" />
        <path d="M7.9 5v3.2c0 1.4.4 2.6 1.1 3.5" fill="none" stroke="#fff3b0" strokeWidth="1" />
        <path d="M5.4 2.3h13.2c.4 0 .7.3.7.7v.9c0 .4-.3.7-.7.7H5.4c-.4 0-.7-.3-.7-.7V3c0-.4.3-.7.7-.7Z" fill="#ffd95c" stroke={INK} strokeWidth="1.1" />
        <path d="M12 6.3l.8 1.6 1.7.2-1.3 1.2.4 1.7-1.6-.9-1.6.9.4-1.7-1.3-1.2 1.7-.2Z" fill="#fff3b0" stroke="#c9841a" strokeWidth=".5" />
      </g>
    </svg>
  );
}

export function SwordsIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M4 4l9.5 9.5M4 4h3.5L15 11.5M4 4v3.5l7.5 7.5" />
      <path d="M20 4l-6 6M20 4h-3l-3 3M20 4v3l-3 3" />
      <path d="M12.5 15.5l-4 4M8.5 11.5l-4 4M3.5 16.5l4 4M15.5 12.5l4 4M20.5 16.5l-4 4" />
    </LineIcon>
  );
}

/* An eye: people watching. */
export function EyeIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z" />
      <circle cx="12" cy="12" r="2.6" />
    </LineIcon>
  );
}

/* A friendly robot head: antenna, square face, two eyes and a smile. */
export function RobotIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M12 3.5v3" />
      <circle cx="12" cy="3" r="0.6" fill="currentColor" />
      <rect x="4.5" y="6.5" width="15" height="12" rx="3.5" />
      <path d="M2.5 11v3.5M21.5 11v3.5" />
      <circle cx="9" cy="11.5" r="1" fill="currentColor" />
      <circle cx="15" cy="11.5" r="1" fill="currentColor" />
      <path d="M9.5 15h5" />
    </LineIcon>
  );
}

export function PlusIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M12 5v14M5 12h14" />
    </LineIcon>
  );
}

export function MinusIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M5 12h14" />
    </LineIcon>
  );
}

export function DiceIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <path
        d="M8.5 8.5h.01M15.5 8.5h.01M12 12h.01M8.5 15.5h.01M15.5 15.5h.01"
        strokeWidth="3.2"
      />
    </LineIcon>
  );
}

export function SpeakerIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M4 9.5h4l5-4v13l-5-4H4z" />
      <path d="M16.5 9a4 4 0 010 6M19 6.5a7.5 7.5 0 010 11" />
    </LineIcon>
  );
}

export function BookIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M4 5.5A2.5 2.5 0 016.5 3H20v15H6.5A2.5 2.5 0 004 20.5z" />
      <path d="M4 20.5A2.5 2.5 0 006.5 23H20v-5" />
    </LineIcon>
  );
}

export function SendIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M4 12l16-8-6 16-2.5-6.5z" />
      <path d="M11.5 13.5L20 4" />
    </LineIcon>
  );
}
