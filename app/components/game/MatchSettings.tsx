"use client";

import { useEffect, useRef, useState } from "react";
import { player, usePlayer } from "../../lib/player";
import { playSound } from "../../lib/sound";
import { DoorIcon, SettingsIcon } from "../Icons";
import T, { ChunkyT } from "../T";

/*
 * MatchSettings
 * -------------
 * A gear button in the top right corner during a match. It opens a small
 * settings box over a darkened screen, with:
 *
 *   Music          on / off, and how loud
 *   Sound effects  on / off
 *   Leave match    (in the middle of a match, the usual "Leave the match?"
 *                  warning still comes first)
 *
 * The changes are the same settings as on the Settings page, so they stay
 * the way you set them after the match.
 */
export default function MatchSettings({ onLeave }: { onLeave: () => void }) {
  const settings = usePlayer().settings;
  const [open, setOpen] = useState(false);
  const closeButton = useRef<HTMLButtonElement>(null);

  // Escape closes the box; focus moves into it when it opens.
  useEffect(() => {
    if (!open) return;
    closeButton.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="menu-btn match-settings-btn"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <SettingsIcon />
        <span className="menu-btn-label">
          <T k="nav.settings" />
        </span>
      </button>

      {open && (
        <div
          className="dialog-backdrop match-settings-backdrop"
          onClick={() => setOpen(false)}
        >
          <div
            className="dialog match-settings"
            role="dialog"
            aria-modal="true"
            aria-labelledby="match-settings-title"
            onClick={(event) => event.stopPropagation()}
          >
            <h2 id="match-settings-title" className="panel-title !mb-1">
              <T k="nav.settings" />
            </h2>

            {/* Music on/off and volume */}
            <div className="match-setting">
              <span className="setting-name" id="match-music">
                <T k="settings.music" />
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={settings.music}
                aria-labelledby="match-music"
                className="switch"
                onClick={() =>
                  player.updateSettings({ music: !settings.music })
                }
              />
            </div>
            <div className="match-setting">
              <label className="setting-name" htmlFor="match-music-volume">
                <T k="settings.musicVolume" />
              </label>
              <input
                id="match-music-volume"
                className="volume-slider"
                type="range"
                min={0}
                max={100}
                step={5}
                value={Math.round(settings.musicVolume * 100)}
                disabled={!settings.music}
                onChange={(event) =>
                  player.updateSettings({
                    musicVolume: Number(event.target.value) / 100,
                  })
                }
              />
            </div>

            {/* Sound effects on/off */}
            <div className="match-setting">
              <span className="setting-name" id="match-sound">
                <T k="settings.sound" />
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={settings.sound}
                aria-labelledby="match-sound"
                className="switch"
                onClick={() => {
                  const sound = !settings.sound;
                  player.updateSettings({ sound });
                  if (sound) playSound("coin"); // a sample, so you hear it
                }}
              />
            </div>

            <div className="match-settings-buttons">
              <button
                ref={closeButton}
                type="button"
                className="push push-sm"
                onClick={() => setOpen(false)}
              >
                <span className="push-cap !px-7 !text-lg">
                  <ChunkyT k="game.resume" />
                </span>
              </button>
              <button
                type="button"
                className="btn btn-dark"
                onClick={() => {
                  setOpen(false);
                  onLeave();
                }}
              >
                <DoorIcon /> <T k="game.leaveMatch" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
