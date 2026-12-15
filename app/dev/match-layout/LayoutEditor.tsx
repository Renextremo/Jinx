"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent as ReactPointerEvent } from "react";
import { DEFAULT_FRAME, DEFAULT_LOOK } from "../../lib/catalog";
import type { PlayerView, RoomView, TeamView } from "../../lib/game/types";
import {
  LAYOUT_PARTS,
  SAVED_LAYOUT,
  layoutCss,
  type Layout,
} from "../../lib/match-layout";
import Arena from "../../components/game/Arena";
import MatchSettings from "../../components/game/MatchSettings";

/*
 * LayoutEditor
 * ------------
 * The match screen, frozen in the middle of a round with sample players,
 * and on top of it an outline around every part you can move, with its
 * name. Then:
 *
 *   drag a part           move it with the mouse
 *   click, then arrows    nudge it 1 pixel (hold Shift for 10)
 *   the panel             every part's X / Y in pixels, Reset buttons
 *   SAVE LAYOUT           writes it to app/lib/match-layout.json, which
 *                         every real match uses
 *
 * Positive X moves right, positive Y moves down.
 */

const NOW = 1_000_000; // a made-up clock, frozen
const ROUND_MS = 75_000;

/* ---- A sample match: you + a teammate against another team ------------- */
function player(id: string, name: string): PlayerView {
  return {
    id,
    name,
    look: DEFAULT_LOOK,
    frame: DEFAULT_FRAME,
    card: null,
    bot: false,
    away: false,
    emote: null,
  };
}
function team(
  id: string,
  name: string,
  color: string,
  members: string[],
  attempts: TeamView["attempts"],
): TeamView {
  return {
    id,
    name: { en: name, es: name },
    color,
    members,
    status: "playing",
    attempts,
    ready: [],
    yourWord: null,
    chain: 0,
    jinxes: 0,
    firstJinxAt: null,
    totalJinxes: 0,
    firstTryJinxes: 0,
    fastestJinx: null,
    placement: null,
    rewards: null,
  };
}
const SAMPLE: RoomView = {
  code: "LAYOUT",
  kind: "ranked",
  phase: "play",
  phaseEndsAt: NOW + 48_000,
  stageStartedAt: NOW - (ROUND_MS - 48_000),
  serverNow: NOW,
  settings: {
    mode: "tournament",
    maxTeams: 8,
    roundSeconds: 75,
    isPublic: false,
  },
  leaderId: "you",
  you: "you",
  players: [
    player("you", "You"),
    player("mate", "Teammate"),
    player("o1", "Rival 1"),
    player("o2", "Rival 2"),
  ],
  seats: ["you", "mate", "o1", "o2"],
  teams: [
    team(
      "t0",
      "Team Red",
      "#ef4444",
      ["you", "mate"],
      [
        {
          words: { you: "moon", mate: "night" },
          at: 6_000,
          jinx: false,
          chain: 0,
          close: 1,
        },
        {
          words: { you: "star", mate: "sky" },
          at: 15_000,
          jinx: false,
          chain: 0,
          close: 2,
        },
      ],
    ),
    team("t1", "Team Blue", "#3b82f6", ["o1", "o2"], []),
  ],
  stages: [
    {
      name: "quarter",
      matches: [
        { teams: ["t0", "t1"], winner: null, reason: null, overtime: false },
      ],
    },
  ],
  stageIndex: 0,
  gameId: "layout",
  chat: [],
  practice: false,
  vsBots: true,
  canSkip: false,
  leaveCost: "free",
  teammateLeft: false,
};

type Box = {
  id: string;
  left: number;
  top: number;
  width: number;
  height: number;
};

/* Where a part is on the screen right now (null if it isn't showing). */
function measure(id: string, selector: string): Box | null {
  const element = document.querySelector(selector);
  if (!element) return null;
  const r = element.getBoundingClientRect();
  if (!r.width || !r.height) return null;
  return { id, left: r.left, top: r.top, width: r.width, height: r.height };
}

export default function LayoutEditor() {
  const [layout, setLayout] = useState<Layout>(SAVED_LAYOUT);
  // Every part that's picked right now. Shift- or Ctrl-click adds or
  // removes parts, so several can be moved together.
  const [selected, setSelected] = useState<string[]>([]);
  const [outlines, setOutlines] = useState(true);
  const [panelOpen, setPanelOpen] = useState(false);
  const [boxes, setBoxes] = useState<Box[]>([]);
  const [status, setStatus] = useState("");
  // While dragging: where the mouse started, and where each picked part was.
  const drag = useRef<{
    startX: number;
    startY: number;
    from: Record<string, { x: number; y: number }>;
  } | null>(null);

  // Look like a real ranked match: the red sky. (SkyTheme.tsx already
  // treats this page as a room: logo in the top bar, no menus.)
  useEffect(() => {
    document.documentElement.dataset.sky = "ranked";
    return () => {
      delete document.documentElement.dataset.sky;
    };
  }, []);

  // Keep the outlines on top of the parts as they move or animate.
  useEffect(() => {
    let frame = 0;
    const tick = () => {
      const next = LAYOUT_PARTS.map((part) => measure(part.id, part.selector))
        .filter((box): box is Box => !!box)
        // Big parts underneath, small ones on top, so every part can be grabbed.
        .sort((a, b) => b.width * b.height - a.width * a.height);
      setBoxes(next);
      frame = window.setTimeout(tick, 120);
    };
    tick();
    return () => clearTimeout(frame);
  }, [layout]);

  const move = (id: string, x: number, y: number) =>
    setLayout((now) => ({
      ...now,
      [id]: { x: Math.round(x), y: Math.round(y) },
    }));

  // Arrow keys nudge every picked part; Escape un-picks them all.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.target as HTMLElement)?.tagName === "INPUT") return;
      if (event.key === "Escape") return setSelected([]);
      if (!selected.length) return;
      const step = event.shiftKey ? 10 : 1;
      const delta = {
        ArrowLeft: [-step, 0],
        ArrowRight: [step, 0],
        ArrowUp: [0, -step],
        ArrowDown: [0, step],
      }[event.key];
      if (!delta) return;
      event.preventDefault();
      for (const id of selected) {
        const { x, y } = layout[id] ?? { x: 0, y: 0 };
        move(id, x + delta[0], y + delta[1]);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected, layout]);

  /* Shift / Ctrl (Cmd on a Mac) held = add or remove from the picked parts. */
  const adding = (event: {
    shiftKey: boolean;
    ctrlKey: boolean;
    metaKey: boolean;
  }) => event.shiftKey || event.ctrlKey || event.metaKey;

  function toggle(id: string) {
    setSelected((now) =>
      now.includes(id) ? now.filter((other) => other !== id) : [...now, id],
    );
  }

  function startDrag(event: ReactPointerEvent, id: string) {
    event.preventDefault();
    // Shift/Ctrl-click just adds or removes this part; no drag.
    if (adding(event)) return toggle(id);
    // Grabbing a part that's already picked drags the whole group;
    // grabbing any other part picks only that one.
    const group = selected.includes(id) ? selected : [id];
    setSelected(group);
    drag.current = {
      startX: event.clientX,
      startY: event.clientY,
      from: Object.fromEntries(
        group.map((part) => [part, layout[part] ?? { x: 0, y: 0 }]),
      ),
    };
    (event.target as HTMLElement).setPointerCapture(event.pointerId);
  }
  function onDrag(event: ReactPointerEvent) {
    const d = drag.current;
    if (!d) return;
    const dx = event.clientX - d.startX;
    const dy = event.clientY - d.startY;
    for (const [id, start] of Object.entries(d.from)) {
      move(id, start.x + dx, start.y + dy);
    }
  }

  async function save() {
    setStatus("Saving…");
    try {
      const response = await fetch("/api/dev/match-layout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(layout),
      });
      setStatus(
        response.ok
          ? "Saved! Real matches now use this layout."
          : "Couldn't save.",
      );
    } catch {
      setStatus("Couldn't save.");
    }
  }

  const partById = Object.fromEntries(
    LAYOUT_PARTS.map((part) => [part.id, part]),
  );

  return (
    <>
      <Arena view={SAMPLE} now={NOW} act={async () => null} />
      <MatchSettings onLeave={() => {}} />
      {/* The layout being tried, live. */}
      <style>{layoutCss(layout, true)}</style>

      {/* ---- Outlines: where everything is ---- */}
      {outlines &&
        boxes.map((box) => {
          const part = partById[box.id];
          return (
            <div
              key={box.id}
              className={`layout-box ${selected.includes(box.id) ? "is-selected" : ""}`}
              style={
                {
                  left: box.left,
                  top: box.top,
                  width: box.width,
                  height: box.height,
                  "--c": part.color,
                } as CSSProperties
              }
              onPointerDown={(event) => startDrag(event, box.id)}
              onPointerMove={onDrag}
              onPointerUp={() => (drag.current = null)}
            >
              <span className="layout-label">{part.label}</span>
            </div>
          );
        })}

      {/* ---- Toolbar along the bottom: the selected part's numbers, save ---- */}
      <div className="layout-toolbar">
        {selected.length === 1 ? (
          // One part picked: its exact numbers.
          <span className="layout-current">
            <i style={{ background: partById[selected[0]].color }} />
            <b>{partById[selected[0]].label}</b>
            X
            <input
              type="number"
              aria-label="X"
              value={layout[selected[0]]?.x ?? 0}
              onChange={(e) =>
                move(
                  selected[0],
                  Number(e.target.value) || 0,
                  layout[selected[0]]?.y ?? 0,
                )
              }
            />
            Y
            <input
              type="number"
              aria-label="Y"
              value={layout[selected[0]]?.y ?? 0}
              onChange={(e) =>
                move(
                  selected[0],
                  layout[selected[0]]?.x ?? 0,
                  Number(e.target.value) || 0,
                )
              }
            />
            <button type="button" onClick={() => move(selected[0], 0, 0)}>
              Reset
            </button>
            <button type="button" onClick={() => setSelected([])}>
              Unselect
            </button>
          </span>
        ) : selected.length > 1 ? (
          // Several parts picked: they move together.
          <span className="layout-current">
            {selected.map((id) => (
              <i key={id} style={{ background: partById[id].color }} />
            ))}
            <b>{selected.length} parts picked</b>
            <span className="layout-hint">drag one or use the arrows</span>
            <button
              type="button"
              onClick={() => selected.forEach((id) => move(id, 0, 0))}
            >
              Reset these
            </button>
            <button type="button" onClick={() => setSelected([])}>
              Unselect
            </button>
          </span>
        ) : (
          <span className="layout-hint">
            Drag any outlined part, or click it and use the arrow keys (Shift =
            10 px). Shift- or Ctrl-click to pick several.
          </span>
        )}
        <label className="layout-check">
          <input
            type="checkbox"
            checked={outlines}
            onChange={(e) => setOutlines(e.target.checked)}
          />
          Outlines
        </label>
        <button type="button" onClick={() => setPanelOpen(!panelOpen)}>
          {panelOpen ? "Hide list" : "All parts"}
        </button>
        <button
          type="button"
          onClick={() =>
            setLayout(
              Object.fromEntries(
                LAYOUT_PARTS.map((p) => [p.id, { x: 0, y: 0 }]),
              ),
            )
          }
        >
          Reset all
        </button>
        <button type="button" className="layout-save" onClick={save}>
          SAVE LAYOUT
        </button>
        {status && <span className="layout-status">{status}</span>}
      </div>

      {/* ---- The full list of parts (opens from the toolbar) ---- */}
      {panelOpen && (
        <aside className="layout-panel">
          <ul className="layout-list">
            {LAYOUT_PARTS.map((part) => {
              const { x, y } = layout[part.id] ?? { x: 0, y: 0 };
              const showing = boxes.some((box) => box.id === part.id);
              return (
                <li
                  key={part.id}
                  className={selected.includes(part.id) ? "is-selected" : ""}
                  onClick={(event) =>
                    adding(event) ? toggle(part.id) : setSelected([part.id])
                  }
                >
                  <i style={{ background: part.color }} />
                  <span className={showing ? "" : "opacity-50"}>
                    {part.label}
                  </span>
                  <span className="layout-xy">
                    {x}, {y}
                  </span>
                  <button type="button" onClick={() => move(part.id, 0, 0)}>
                    Reset
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>
      )}
    </>
  );
}
