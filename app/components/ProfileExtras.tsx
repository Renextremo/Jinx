"use client";

import { useRef, useState } from "react";
import { ACHIEVEMENTS } from "../lib/achievements";
import type { MessageKey } from "../lib/messages";
import { dailyGiftFor, usePlayer } from "../lib/player";
import { CheckIcon, FlyIcon, LockIcon, TrophyIcon } from "./Icons";
import T from "./T";

/*
 * ProfileExtras
 * -------------
 * The lower half of the Profile page:
 *
 *   StatsPanel         totals across every game
 *   HistoryPanel       your last 12 games, 4 per slide
 *   AchievementsPanel  goals, with progress bars and their Fly rewards
 */

export function StatsPanel() {
  const save = usePlayer();
  const { stats } = save;
  const rows: { label: MessageKey; value: string | number }[] = [
    { label: "stats.games", value: stats.games },
    { label: "stats.wins", value: stats.wins },
    { label: "stats.jinxes", value: stats.jinxes },
    { label: "stats.firstTry", value: stats.firstTryJinxes },
    {
      label: "stats.fastest",
      value:
        stats.fastestJinx === null
          ? "—"
          : `${(stats.fastestJinx / 1000).toFixed(1)}s`,
    },
    { label: "stats.ranked", value: stats.rankedGames },
  ];
  return (
    <section className="panel">
      <h2 className="panel-title">
        <T k="profile.stats" />
      </h2>
      <dl className="stat-grid">
        {rows.map((row) => (
          <div key={row.label} className="stat">
            <dt className="hint">
              <T k={row.label} />
            </dt>
            <dd className="stat-value">{row.value}</dd>
          </div>
        ))}
      </dl>
      <p className="hint mt-4">
        <T k="daily.title" />:{" "}
        <T k="daily.streak" values={{ n: save.daily.streak }} />
        {" · "}
        <T k="daily.come" values={{ n: dailyGiftFor(save.daily.streak + 1) }} />
      </p>
    </section>
  );
}

const PLACE: Record<number, string> = { 1: "1", 2: "2", 3: "3–4", 5: "5–8" };

/* Recent games, shown 4 at a time on up to 3 slides (the save keeps 12).
   Move between slides with the arrows, the dots, or by swiping. */
const PER_SLIDE = 4;

export function HistoryPanel() {
  const { history, settings } = usePlayer();
  const [slide, setSlide] = useState(0);
  const [direction, setDirection] = useState<"left" | "right">("left");
  const swipeStart = useRef<number | null>(null);

  const when = new Intl.DateTimeFormat(settings.language, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
  const slides = Math.max(1, Math.ceil(history.length / PER_SLIDE));
  const current = Math.min(slide, slides - 1);
  const shown = history.slice(
    current * PER_SLIDE,
    current * PER_SLIDE + PER_SLIDE,
  );

  function go(to: number) {
    const next = Math.max(0, Math.min(slides - 1, to));
    if (next === current) return;
    setDirection(next > current ? "left" : "right");
    setSlide(next);
  }

  return (
    <section className="panel flex flex-col">
      <h2 className="panel-title">
        <T k="profile.history" />
      </h2>
      {history.length === 0 ? (
        <p className="hint">
          <T k="history.empty" />
        </p>
      ) : (
        <>
          <ol
            key={current}
            className={`history-slide is-from-${direction} flex flex-col gap-2`}
            onPointerDown={(event) => (swipeStart.current = event.clientX)}
            onPointerUp={(event) => {
              if (swipeStart.current === null) return;
              const moved = event.clientX - swipeStart.current;
              swipeStart.current = null;
              if (Math.abs(moved) > 40) go(current + (moved < 0 ? 1 : -1));
            }}
          >
            {shown.map((game) => (
              <li key={game.id} className="history-game">
                <span
                  className={`tag ${game.placement === 1 ? "tag-yellow" : ""}`}
                >
                  {game.placement === 1 ? <TrophyIcon /> : null}
                  <T
                    k={
                      game.kind === "ranked"
                        ? "history.ranked"
                        : game.mode === "duo"
                          ? "history.duo"
                          : "history.casual"
                    }
                  />
                </span>
                <span className="min-w-0 flex-1 truncate font-black">
                  {game.placement
                    ? `#${PLACE[game.placement] ?? game.placement}`
                    : ""}
                  {game.placement ? " · " : ""}★ {game.jinxes}
                </span>
                <span className="tag tag-price">
                  <FlyIcon /> +{game.flies}
                </span>
                <span className="hint hidden sm:inline">
                  {when.format(game.at)}
                </span>
              </li>
            ))}
          </ol>

          {/* Arrows and dots, at the bottom of the panel. */}
          {slides > 1 && (
            <div className="slide-nav">
              <button
                type="button"
                className="slide-arrow"
                onClick={() => go(current - 1)}
                disabled={current === 0}
                aria-label="Newer games"
              >
                ‹
              </button>
              <span className="slide-dots">
                {Array.from({ length: slides }, (_, i) => (
                  <button
                    key={i}
                    type="button"
                    className={`slide-dot ${i === current ? "is-on" : ""}`}
                    onClick={() => go(i)}
                    aria-label={`${i + 1} / ${slides}`}
                    aria-current={i === current || undefined}
                  />
                ))}
              </span>
              <button
                type="button"
                className="slide-arrow"
                onClick={() => go(current + 1)}
                disabled={current === slides - 1}
                aria-label="Older games"
              >
                ›
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}

export function AchievementsPanel() {
  const save = usePlayer();
  const done = ACHIEVEMENTS.filter((entry) =>
    save.achievements.includes(entry.id),
  ).length;
  return (
    <section className="panel">
      <h2 className="panel-title">
        <T k="profile.achievements" /> ({done}/{ACHIEVEMENTS.length})
      </h2>
      <ul className="achievement-grid">
        {ACHIEVEMENTS.map((entry) => {
          const unlocked = save.achievements.includes(entry.id);
          const have = Math.min(entry.have(save), entry.need);
          return (
            <li
              key={entry.id}
              className={`achievement ${unlocked ? "is-done" : ""}`}
            >
              <span className="achievement-icon">
                {unlocked ? <TrophyIcon /> : <LockIcon />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="achievement-name">
                  <T text={entry.name} />
                </span>
                <span className="hint block !text-xs">
                  <T text={entry.description} />
                </span>
                {!unlocked && entry.need > 1 && (
                  <span className="bar mt-1.5 block !h-3">
                    <span
                      className="bar-fill block"
                      style={{ width: `${(have / entry.need) * 100}%` }}
                    />
                  </span>
                )}
              </span>
              <span className="tag tag-price">
                {unlocked ? <CheckIcon /> : <FlyIcon />}
                {unlocked ? <T k="achievement.done" /> : entry.reward}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
