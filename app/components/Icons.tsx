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

/* ---- The four menu buttons ------------------------------------------------- */
export function ProfileIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <circle cx="12" cy="8" r="4.2" />
      <path d="M4 21c.6-4.4 3.7-6.6 8-6.6s7.4 2.2 8 6.6" />
    </LineIcon>
  );
}

export function FriendsIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <circle cx="8.5" cy="8.5" r="3.5" />
      <path d="M2 20c.5-3.7 3-5.5 6.5-5.5s6 1.8 6.5 5.5" />
      <circle cx="17" cy="7" r="2.8" />
      <path d="M17.5 13c2.7.2 4.2 1.8 4.6 4.5" />
    </LineIcon>
  );
}

export function ShopIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M5 8h14l1.2 12.5H3.8z" />
      <path d="M8.5 11V7a3.5 3.5 0 017 0v4" />
    </LineIcon>
  );
}

export function SettingsIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" />
    </LineIcon>
  );
}

/* ---- Small helpers ---------------------------------------------------------- */
export function HomeIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M3.5 11.5L12 4l8.5 7.5" />
      <path d="M6 10v10h12V10" />
    </LineIcon>
  );
}

/* Back: an arrow pointing left. */
export function BackIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M20 12H5" />
      <path d="M11 5.5L4.5 12l6.5 6.5" />
    </LineIcon>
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

export function ShareIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <circle cx="6" cy="12" r="2.6" />
      <circle cx="18" cy="5.5" r="2.6" />
      <circle cx="18" cy="18.5" r="2.6" />
      <path d="M8.3 10.8l7.4-4M8.3 13.2l7.4 4" />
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

/* ---- Ways to send an invite --------------------------------------------------
   Simple hand-drawn symbols for each app, not the apps' official logos.     */
export function WhatsAppIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M4 20l1.3-4.2A8.2 8.2 0 1112 20.2a8.2 8.2 0 01-3.9-1z" />
      <path d="M9 8.5c0 3.5 3 6.5 6.5 6.5" />
    </LineIcon>
  );
}

export function InstagramIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="3.8" />
      <path d="M17 7h.01" />
    </LineIcon>
  );
}

export function DiscordIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M7 6.5c3-1.3 7-1.3 10 0 1.8 2.8 2.8 6 2.5 10-1.3 1-2.7 1.7-4.3 2l-1-2c-1.4.4-3 .4-4.4 0l-1 2c-1.6-.3-3-1-4.3-2-.3-4 .7-7.2 2.5-10z" />
      <path d="M9.5 12.5h.01M14.5 12.5h.01" />
    </LineIcon>
  );
}

export function TelegramIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M21 4L3 11l6 2.2L11 20l3.2-4.3L18.5 19z" />
      <path d="M9 13.2L21 4" />
    </LineIcon>
  );
}

export function MessageIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M4 5.5h16v11H10l-4.5 3.5v-3.5H4z" />
    </LineIcon>
  );
}

export function MailIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
      <path d="M3.5 7.5L12 13l8.5-5.5" />
    </LineIcon>
  );
}

/* ---- Flies (the currency) ----------------------------------------------------
   A little cartoon fly, in full color.                                      */
export function FlyIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <g stroke="#12051f" strokeWidth="1.6" strokeLinejoin="round">
        <ellipse
          cx="7"
          cy="9"
          rx="5.5"
          ry="3.6"
          transform="rotate(-28 7 9)"
          fill="#e7f6ff"
        />
        <ellipse
          cx="17"
          cy="9"
          rx="5.5"
          ry="3.6"
          transform="rotate(28 17 9)"
          fill="#e7f6ff"
        />
        <ellipse cx="12" cy="14.5" rx="4.2" ry="5.5" fill="#3a3a4c" />
        <circle cx="12" cy="8.5" r="3.3" fill="#3a3a4c" />
      </g>
      <circle cx="10.6" cy="8" r="1.3" fill="#ffe14d" />
      <circle cx="13.4" cy="8" r="1.3" fill="#ffe14d" />
      <path
        d="M9 14.5h6M9.5 17h5"
        stroke="#6b6b85"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* ---- Game ---------------------------------------------------------------------- */

/* The five-pointed star from the frog's hat, in full color. */
export function HatStarIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 1.6l3 6.9 7.4.7-5.6 5 1.7 7.3L12 17.6l-6.5 3.9 1.7-7.3-5.6-5 7.4-.7z"
        fill="#ffe14d"
        stroke="#12051f"
        strokeWidth="1.6"
        strokeLinejoin="round"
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

export function TrophyIcon({ className }: IconProps) {
  return (
    <LineIcon className={className}>
      <path d="M7 4h10v5a5 5 0 01-10 0z" />
      <path d="M7 6H4v1.5A3.5 3.5 0 007.5 11M17 6h3v1.5a3.5 3.5 0 01-3.5 3.5" />
      <path d="M12 14v4M8 21h8M9.5 18h5" />
    </LineIcon>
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
