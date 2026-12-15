import saved from "./match-layout.json";

/*
 * match-layout.ts
 * ---------------
 * Where each part of the match screen sits, as nudges in pixels from its
 * normal spot. The numbers live in match-layout.json, which the layout
 * editor (/dev/match-layout, only while developing) saves to. Every real
 * match reads them, so a saved layout applies for every player.
 *
 *   { "timer": { "x": 0, "y": 40 } }   = the timer, 40 pixels lower
 *
 * Each part is found on the screen by a CSS selector. The nudge is added
 * with the CSS `translate` property, which works on top of the existing
 * animations (frogs jumping, bubbles popping), so those keep working.
 */

export type Offset = { x: number; y: number };
export type Layout = Record<string, Offset>;

export type LayoutPart = {
  id: string;
  label: string; // shown in the editor
  color: string; // the editor's outline color
  selector: string; // where to find it on the match screen
};

// "Your own match" screen only (not watching others, which reuses parts).
const OWN = ".arena.is-own";
const SCENE = `${OWN} .scene`;

export const LAYOUT_PARTS: LayoutPart[] = [
  {
    id: "round",
    label: "Round pill",
    color: "#ffe14d",
    selector: `${OWN} .hud .stage-pill`,
  },
  {
    id: "timer",
    label: "Timer",
    color: "#ff8a3d",
    selector: `${OWN} .hud .timer`,
  },
  {
    id: "teams",
    label: "Team bars",
    color: "#ff4b4b",
    selector: `${OWN} .hud .race`,
  },
  {
    id: "banner",
    label: "Message banner",
    color: "#ff6fd8",
    selector: `${OWN} > .ribbon`,
  },
  {
    id: "middle",
    label: "Middle text",
    color: "#c084fc",
    selector: `${SCENE} .middle`,
  },
  {
    id: "boxLeft",
    label: "Left word box",
    color: "#60a5fa",
    selector: `${SCENE} .actor.is-left > .bubble`,
  },
  {
    id: "boxRight",
    label: "Right word box",
    color: "#38bdf8",
    selector: `${SCENE} .actor.is-right > .bubble`,
  },
  {
    id: "frogLeft",
    label: "Left frog + lily pad",
    color: "#4ade80",
    selector: `${SCENE} .actor.is-left .actor-body`,
  },
  {
    id: "frogRight",
    label: "Right frog + lily pad",
    color: "#22c55e",
    selector: `${SCENE} .actor.is-right .actor-body`,
  },
  {
    id: "nameLeft",
    label: "Left name tag",
    color: "#f472b6",
    selector: `${SCENE} .actor.is-left .actor-name`,
  },
  {
    id: "nameRight",
    label: "Right name tag",
    color: "#fb7185",
    selector: `${SCENE} .actor.is-right .actor-name`,
  },
  {
    id: "gear",
    label: "Settings gear",
    color: "#e5e7eb",
    selector: ".match-settings-btn",
  },
];

/* The saved layout, with anything missing or broken treated as 0. */
export function cleanLayout(raw: unknown): Layout {
  const layout: Layout = {};
  const source = (raw && typeof raw === "object" ? raw : {}) as Record<
    string,
    unknown
  >;
  for (const part of LAYOUT_PARTS) {
    const entry = source[part.id] as Partial<Offset> | undefined;
    const x = Number(entry?.x);
    const y = Number(entry?.y);
    layout[part.id] = {
      x: Number.isFinite(x) ? Math.max(-600, Math.min(600, Math.round(x))) : 0,
      y: Number.isFinite(y) ? Math.max(-600, Math.min(600, Math.round(y))) : 0,
    };
  }
  return layout;
}

export const SAVED_LAYOUT = cleanLayout(saved);

/* The CSS that moves every part by its nudge. On phones the nudges are
   halved, so a layout made on a computer can't push things off screen.
   `includeZero` also writes the parts that aren't moved (the editor needs
   that, to override the saved layout while you try things). */
export function layoutCss(layout: Layout, includeZero = false) {
  const rules = (scale: number) =>
    LAYOUT_PARTS.map((part) => {
      const { x, y } = layout[part.id] ?? { x: 0, y: 0 };
      if (!x && !y && !includeZero) return "";
      return `${part.selector}{translate:${Math.round(x * scale)}px ${Math.round(y * scale)}px;}`;
    }).join("");
  const desktop = rules(1);
  if (!desktop) return "";
  return `${desktop}@media (max-width:640px){${rules(0.5)}}`;
}
