import type { Look } from "../../lib/catalog";
import Frog from "../Frog";
import FrogPad from "../FrogPad";

/*
 * PadWater
 * --------
 * The water around the lily pad a frog stands on in a match. Without it a
 * pad looks like it hovers; this is what makes it lie IN the pond.
 *
 *   PadWaterBack    goes before the pad: a tight dark edge, a ring that
 *                   spreads out now and then, and the reflections of the
 *                   pad and the frog
 *   PadWaterFront   goes after the pad: the water lapping over the front
 *                   of its rim, and the light line where they touch
 *
 * Both are drawn on the same 240 x 70 grid as the pad (see FrogPad.tsx) and
 * sit on the same spot (.actor-pad), so they always line up with it.
 */

type Line = { cy: number; rx: number; ry: number };

/* Where the surface of the water crosses each pad, as an oval. */
const LEAF: Line = { cy: 32, rx: 116, ry: 26 };
const THICK: Line = { cy: 38, rx: 116, ry: 26 };
const CLOUD: Line = { cy: 42, rx: 127, ry: 32 };
/* The UFO is the one that really flies: its beam hits the water here (the
   beam itself is in pad-designs.tsx and ends on this same oval). */
const UFO: Line = { cy: 86, rx: 80, ry: 16 };

function waterline(padId: string | undefined): Line {
  switch (padId) {
    case undefined:
    case "pad-classic":
    case "pad-meadow":
    case "pad-lotus":
      return LEAF;
    case "pad-cloud":
      return CLOUD;
    case "pad-ufo":
      return UFO;
    default:
      return THICK;
  }
}

export function PadWaterBack({
  look,
  side,
}: {
  look: Look;
  side: "left" | "right";
}) {
  const { cy, rx, ry } = waterline(look.pad);
  // The UFO is too high up to see itself in the water: only its light is.
  if (look.pad === "pad-ufo") return <BeamOnWater {...UFO} />;
  return (
    <>
      <span className="pad-mirror" aria-hidden="true">
        <span className={side === "left" ? "actor-flip" : "block"}>
          <Frog look={look} detail={0.3} className="w-full" />
        </span>
      </span>
      <svg
        className="actor-pad pad-water-back"
        viewBox="0 0 240 70"
        overflow="visible"
        aria-hidden="true"
      >
        <ellipse className="pad-ring" cx="120" cy={cy + 3} rx={rx} ry={ry} />
        <ellipse
          className="pad-contact"
          cx="121"
          cy={cy + 5}
          rx={rx + 5}
          ry={ry + 4}
        />
      </svg>
      {/* The pad's own colors in the water, just below its front edge */}
      <FrogPad
        padId={look.pad}
        plain
        side={side}
        className="actor-pad pad-mirror-pad"
      />
    </>
  );
}

/* The pool of light where the UFO's beam meets the water: a soft glow, the
   lit oval, and ripples that catch the light. */
function BeamOnWater({ cy, rx, ry }: Line) {
  return (
    <svg
      className="actor-pad pad-water-back"
      viewBox="0 0 240 70"
      overflow="visible"
      aria-hidden="true"
    >
      <ellipse className="pad-ring" cx="120" cy={cy} rx={rx} ry={ry} />
      <g className="beam-pool">
        <ellipse
          className="beam-halo"
          cx="120"
          cy={cy + 3}
          rx={rx + 10}
          ry={ry + 6}
        />
        <ellipse cx="120" cy={cy} rx={rx} ry={ry} opacity="0.3" />
        <ellipse cx="120" cy={cy} rx={rx * 0.72} ry={ry * 0.7} opacity="0.28" />
        <ellipse
          className="beam-core"
          cx="120"
          cy={cy}
          rx={rx * 0.42}
          ry={ry * 0.4}
        />
        <path className="beam-ripple" d={sliver(cy, rx, ry, 1.8)} />
        <path
          className="beam-ripple"
          d={sliver(cy + 1, rx * 0.72, ry * 0.7, 1.4)}
          opacity="0.6"
        />
      </g>
    </svg>
  );
}

function sliver(cy: number, rx: number, ry: number, thick: number) {
  return `M${120 - rx} ${cy}A${rx} ${ry} 0 0 0 ${120 + rx} ${cy}A${rx} ${ry + thick} 0 0 1 ${120 - rx} ${cy}Z`;
}

export function PadWaterFront({ padId }: { padId?: string }) {
  if (padId === "pad-ufo") return null; // it doesn't touch the water
  const { cy, rx, ry } = waterline(padId);
  const left = 120 - rx;
  const right = 120 + rx;
  return (
    <svg
      className="actor-pad pad-water-front"
      viewBox="0 0 240 70"
      overflow="visible"
      aria-hidden="true"
    >
      {/* Water over the bottom of the rim: a thin crescent along the front */}
      <path
        className="pad-lap"
        d={`M${left} ${cy}A${rx} ${ry} 0 0 0 ${right} ${cy}L${right + 4} ${cy}A${rx + 4} ${ry + 11} 0 0 1 ${left - 4} ${cy}Z`}
      />
      {/* The light where they touch: slivers that thin out to nothing at both
          ends, all in one piece */}
      <path className="pad-shine" d={sliver(cy + 1, rx, ry, 2.6)} />
    </svg>
  );
}
