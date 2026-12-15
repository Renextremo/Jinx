import type { CSSProperties } from "react";
import Link from "next/link";
import { BookIcon } from "./components/Icons";
import Logo from "./components/Logo";
import PlayMenu from "./components/PlayMenu";
import T from "./components/T";

/*
 * Homepage  (the page at "/")
 * ---------------------------
 * From top to bottom: the JINX! logo, the
 * tagline, the PLAY button and How to play.
 *
 * This is a Server Component. The only interactive part, the PLAY button, is
 * its own Client Component (PlayMenu), so the rest of the page stays as
 * simple HTML.
 *
 * `rise` is an animation class from globals.css. Each part gets a slightly
 * later `--delay`, so they appear one after another when the page loads.
 */

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-[clamp(0.5rem,2.5vh,1.75rem)] px-4 pt-[5vh] pb-5 text-center">
      {/* Logo. Screen readers read the hidden text instead of the drawing. */}
      <h1 className="rise relative" style={{ "--delay": "0.05s" } as CSSProperties}>
        <span className="sr-only">JINX!</span>
        <span className="logo-halo" aria-hidden="true" />
        <span className="logo-wrap">
          <Logo />
        </span>
      </h1>

      {/* Tagline, with a hand-drawn underline under "croak" */}
      <p
        className="rise -mt-6 font-hand text-[clamp(1.7rem,5.4vw,2.9rem)] leading-none text-white [text-shadow:0_3px_0_#12051f]"
        style={{ "--delay": "0.3s" } as CSSProperties}
      >
        <T k="home.taglineStart" />{" "}
        <span className="relative inline-block text-jinx-yellow">
          <T k="home.taglineWord" />
          <svg
            className="squiggle absolute -bottom-[0.28em] left-[-4%] h-[0.3em] w-[108%] overflow-visible"
            viewBox="0 0 120 14"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M3 9C14 3 22 12 33 7S52 3 62 8s20 3 30-1 14 1 25 2"
              fill="none"
              stroke="#ffe14d"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </svg>
        </span>{" "}
        <T k="home.taglineEnd" />
      </p>

      {/* PLAY, then the CASUAL / RANKED lily pads */}
      <div className="rise w-full" style={{ "--delay": "0.55s" } as CSSProperties}>
        <PlayMenu />
      </div>

      {/* How to play, right under PLAY */}
      <div className="rise" style={{ "--delay": "0.7s" } as CSSProperties}>
        <Link href="/how" className="btn btn-dark">
          <BookIcon /> <T k="nav.how" />
        </Link>
      </div>
    </main>
  );
}
