import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import { Caveat_Brush, Lilita_One, Nunito } from "next/font/google";
import NavLoader from "./components/NavLoader";
import NightSky from "./components/NightSky";
import PondAmbience from "./components/PondAmbience";
import PondScene from "./components/PondScene";
import SkyTheme from "./components/SkyTheme";
import Toaster from "./components/Toaster";
import TopBar from "./components/TopBar";
import "./globals.css";
import "./ui.css";
import "./game.css";
import "./extras.css";

/*
 * Root layout
 * -----------
 * Every page in the app is wrapped in this file. Anything placed here (the
 * fonts, the starry sky, the top bar) shows up on every page automatically.
 */

/* Fonts. next/font downloads each one when the site is built and serves it
   from our own site, so pages load fast. Each font is stored in a CSS
   variable, which globals.css then gives a friendlier name.                 */
const lilita = Lilita_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-lilita", // chunky letters: logo and buttons
});

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito", // rounded, easy to read: normal text
});

const caveat = Caveat_Brush({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-caveat", // brush handwriting: tagline and little notes
});

/* Shown in the browser tab and when the link is shared. */
export const metadata: Metadata = {
  // The site's address, used to build full links to the share picture.
  // When the game goes online, set NEXT_PUBLIC_SITE_URL to its real address.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "JINX! — Great minds croak alike",
    template: "%s · JINX!",
  },
  description:
    "A magical party word game. Think of a word in secret, reveal together, and keep going until your minds meet.",
};

/* The color phones use for the browser bar around the page. */
export const viewport: Viewport = {
  themeColor: "#150828",
};

/*
 * A tiny script that runs before anything is drawn. It reads the saved
 * settings and writes them onto the <html> tag: the language, low power
 * mode and colorblind mode. Doing this first means the page appears in the
 * right language straight away, instead of flashing English for a moment.
 *
 * The key "jinx-save-v1" must match STORAGE_KEY in app/lib/player.ts.
 */
const APPLY_SETTINGS_EARLY = `
try {
  var settings = (JSON.parse(localStorage.getItem("jinx-save-v1") || "{}").settings) || {};
  var root = document.documentElement;
  if (settings.language === "es") root.lang = "es";
  root.dataset.lowPower = String(!!settings.lowPower);
  root.dataset.colorblind = String(!!settings.colorblind);
} catch (error) {}
// Which page this is (see SkyTheme.tsx), so the right scene (sky or pond)
// shows from the very first paint.
var section = location.pathname.split("/")[1];
document.documentElement.dataset.page = section || "home";
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    /*
     * suppressHydrationWarning: when the page loads, React compares the HTML
     * the server sent with what it expects. Here the <html> tag is changed
     * on purpose before React starts (by the script above), and browser
     * extensions often add their own attributes to it too. This tells React
     * that differences on this ONE tag are expected and not a bug.
     */
    <html
      lang="en"
      className={`${lilita.variable} ${nunito.variable} ${caveat.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="relative min-h-dvh">
        <script dangerouslySetInnerHTML={{ __html: APPLY_SETTINGS_EARLY }} />
        <NightSky />
        {/* The night pond behind Casual and Ranked (hidden below the
            screen elsewhere), and the speed lines of the dive to it. */}
        <PondScene />
        <div className="dive-streaks" aria-hidden="true" />
        {/* z-10 keeps the page content above the sky. */}
        <div className="relative z-10 flex min-h-dvh flex-col">
          {/* The top bar reads the page address. On pages whose address is
              only known when someone visits (like /room/CODE), Next.js
              needs a placeholder to show for that first instant.          */}
          <Suspense fallback={<header className="topbar min-h-[4.4rem]" />}>
            <TopBar />
            <SkyTheme />
            <PondAmbience />
          </Suspense>
          {children}
        </div>
        <Toaster />
        {/* The loading screen between pages. It reads the page address, so
            like the top bar it waits inside a Suspense boundary. */}
        <Suspense fallback={null}>
          <NavLoader />
        </Suspense>
      </body>
    </html>
  );
}
