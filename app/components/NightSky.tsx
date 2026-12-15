import type { CSSProperties } from "react";
import SkyParallax from "./SkyParallax";

/*
 * NightSky
 * --------
 * The starry purple background that sits behind every page.
 *
 * This is a Server Component: it has no buttons and no state, so it is turned
 * into plain HTML on the server and sends almost no JavaScript to the browser.
 *
 * The stars are made by code instead of typed out by hand. A "seeded" random
 * number generator is used, which means it gives the SAME numbers every time.
 * So the sky looks hand-placed and never changes between visits.
 */

type Star = {
  x: number; // left position, in % of the screen
  y: number; // top position, in % of the screen
  size: number; // in pixels
  opacity: number; // 0 (invisible) to 1 (solid)
  delay: number; // seconds before its twinkle starts
  duration: number; // seconds for one twinkle
};

/* A tiny random number generator. Same seed in, same numbers out. */
function makeRandom(seed: number) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

/* The middle of the screen holds the logo and buttons. Bigger stars stay out
   of this strip so they never sit behind text.                              */
const isInContentStrip = (x: number) => x > 25 && x < 75;

function makeStars(
  count: number,
  seed: number,
  options: {
    minSize: number;
    maxSize: number;
    minOpacity: number;
    maxOpacity: number;
    avoidContent: boolean;
  },
): Star[] {
  const random = makeRandom(seed);
  const stars: Star[] = [];

  while (stars.length < count) {
    const x = random() * 100;
    const y = random() * 100;
    if (options.avoidContent && isInContentStrip(x)) continue;

    stars.push({
      x: Number(x.toFixed(2)),
      y: Number(y.toFixed(2)),
      size: Number(
        (
          options.minSize +
          random() * (options.maxSize - options.minSize)
        ).toFixed(1),
      ),
      opacity: Number(
        (
          options.minOpacity +
          random() * (options.maxOpacity - options.minOpacity)
        ).toFixed(2),
      ),
      delay: Number((random() * 6).toFixed(2)),
      duration: Number((2.6 + random() * 3.4).toFixed(2)),
    });
  }
  return stars;
}

/* Three layers of stars, from far away to close up. */
const farDots = makeStars(80, 11, {
  minSize: 1,
  maxSize: 2.4,
  minOpacity: 0.18,
  maxOpacity: 0.6,
  avoidContent: false,
});

const sparkles = makeStars(34, 29, {
  minSize: 7,
  maxSize: 15,
  minOpacity: 0.4,
  maxOpacity: 0.9,
  avoidContent: true,
});

const shinyStars = makeStars(8, 53, {
  minSize: 20,
  maxSize: 34,
  minOpacity: 1,
  maxOpacity: 1,
  avoidContent: true,
});

/* Turns a star's numbers into the CSS variables that globals.css reads. */
function starStyle(star: Star): CSSProperties {
  return {
    "--x": `${star.x}%`,
    "--y": `${star.y}%`,
    "--s": `${star.size}px`,
    "--o": star.opacity,
    "--delay": `${star.delay}s`,
    "--dur": `${star.duration}s`,
  } as CSSProperties;
}

/* On phones the content fills the whole width, so only sparkles hugging the
   very edge of the screen are shown there.                                  */
const edgeOnly = (star: Star) =>
  star.x < 7 || star.x > 93 ? "" : " max-lg:hidden";

/* The four-pointed sparkle shape. The curves pull in toward the middle. */
const SPARKLE_PATH =
  "M12 0C12.7 7.6 16.4 11.3 24 12C16.4 12.7 12.7 16.4 12 24C11.3 16.4 7.6 12.7 0 12C7.6 11.3 11.3 7.6 12 0Z";

function Sparkle() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={SPARKLE_PATH} fill="#fff" />
    </svg>
  );
}

/* A shiny star: a sparkle with a long thin cross of light through it. */
function ShinySparkle() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 -8V32M-8 12H32"
        stroke="#fff"
        strokeWidth="0.6"
        opacity="0.55"
      />
      <path d={SPARKLE_PATH} fill="#fff" />
      <circle cx="12" cy="12" r="2.2" fill="#fff" />
    </svg>
  );
}

export default function NightSky() {
  return (
    <div id="sky" className="sky" aria-hidden="true">
      {/* Colored skies for Casual (green) and Ranked (red). Hidden until
          SkyTheme.tsx picks one; then it covers the purple. */}
      <div className="sky-tint sky-tint-casual" />
      <div className="sky-tint sky-tint-ranked" />

      {/* Far layer: tiny dots */}
      <div className="sky-layer" data-depth="5">
        {farDots.map((star, index) => (
          <span key={index} className="star star-dot" style={starStyle(star)} />
        ))}
      </div>

      {/* Middle layer: sparkles */}
      <div className="sky-layer" data-depth="12">
        {sparkles.map((star, index) => (
          <span
            key={index}
            className={`star star-spark${edgeOnly(star)}`}
            style={starStyle(star)}
          >
            <Sparkle />
          </span>
        ))}
      </div>

      {/* Near layer: the few big shiny stars */}
      <div className="sky-layer" data-depth="22">
        {shinyStars.map((star, index) => (
          <span
            key={index}
            className={`star star-shine${edgeOnly(star)}`}
            style={starStyle(star)}
          >
            <ShinySparkle />
          </span>
        ))}
      </div>

      <span className="shooting-star" />
      <div className="sky-grain" />
      <div className="sky-vignette" />

      {/* Moves the layers a little when the mouse moves. */}
      <SkyParallax />
    </div>
  );
}
