"use client";

import { useState } from "react";
import { levelFor, rankFor } from "../lib/catalog";
import { playSound } from "../lib/sound";
import { player, usePlayer, useReady } from "../lib/player";
import type { MessageKey } from "../lib/messages";
import T from "./T";

/*
 * SettingsScreen
 * --------------
 * The contents of the Settings page: language, sound effects, low power
 * mode, autocorrect, and a folded box of testing tools.
 *
 * Each control reads its value from the save (`usePlayer`) and changes it
 * with `player.updateSettings(...)`. The save then tells the whole site to
 * redraw, so a change shows everywhere at once.
 */

/* An on/off switch with its name. */
function SwitchRow({
  name,
  on,
  onChange,
}: {
  name: MessageKey;
  on: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <div className="setting-row">
      <p className="setting-name" id={`${name}-name`}>
        <T k={name} />
      </p>
      <div className="flex items-center gap-2.5">
        <span className="w-8 text-right text-sm font-black" aria-hidden="true">
          <T k={on ? "common.on" : "common.off"} />
        </span>
        {/* role="switch" tells screen readers this button is an on/off switch. */}
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-labelledby={`${name}-name`}
          className="switch"
          onClick={() => onChange(!on)}
        />
      </div>
    </div>
  );
}

export default function SettingsScreen() {
  const save = usePlayer();
  const ready = useReady();

  // The reset button must be pressed twice. This remembers the first press.
  const [confirmingReset, setConfirmingReset] = useState(false);

  // Until the save has been read, show an empty box instead of wrong values.
  if (!ready) return <div className="panel min-h-80" aria-busy="true" />;

  const settings = save.settings;

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <section className="panel">
        {/* ---- Language ---- */}
        <div className="setting-row">
          <p className="setting-name">
            <T k="settings.language" />
          </p>
          <div className="tabs">
            <button
              type="button"
              className="tab"
              aria-pressed={settings.language === "en"}
              onClick={() => player.updateSettings({ language: "en" })}
            >
              English
            </button>
            <button
              type="button"
              className="tab"
              aria-pressed={settings.language === "es"}
              onClick={() => player.updateSettings({ language: "es" })}
              lang="es"
            >
              Español
            </button>
          </div>
        </div>

        {/* ---- Sound, music, low power, autocorrect ---- */}
        <SwitchRow
          name="settings.sound"
          on={settings.sound}
          onChange={(sound) => {
            player.updateSettings({ sound });
            if (sound) playSound("coin"); // a sample, so you hear it worked
          }}
        />
        <SwitchRow
          name="settings.music"
          on={settings.music}
          onChange={(music) => player.updateSettings({ music })}
        />
        {/* How loud the music is (0 to 100). Greyed out when music is off. */}
        <div className="setting-row">
          <label className="setting-name" htmlFor="music-volume">
            <T k="settings.musicVolume" />
          </label>
          <div className="flex items-center gap-2.5">
            <input
              id="music-volume"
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
            <span className="w-10 text-right text-sm font-black">
              {Math.round(settings.musicVolume * 100)}
            </span>
          </div>
        </div>
        <SwitchRow
          name="settings.lowPower"
          on={settings.lowPower}
          onChange={(lowPower) => player.updateSettings({ lowPower })}
        />
        <SwitchRow
          name="settings.autocorrect"
          on={settings.autocorrect}
          onChange={(autocorrect) => player.updateSettings({ autocorrect })}
        />
      </section>

      {/* ---- Testing tools (temporary), folded away by default ---- */}
      <details className="panel">
        <summary className="panel-title cursor-pointer">
          <T k="settings.testing" />
        </summary>
        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            className="btn"
            onClick={() => player.winTestBattle()}
          >
            <T k="settings.testBattle" />
          </button>
          <button
            type="button"
            className="btn btn-dark"
            onClick={() => player.gainLevel()}
          >
            <T k="settings.testLevel" />
          </button>
          <button
            type="button"
            className="btn btn-dark"
            onClick={() => player.gainRank()}
            disabled={!rankFor(save.rankPoints).next} // already the top rank
          >
            <T k="settings.testRank" />
          </button>
          <button
            type="button"
            className="btn btn-dark"
            onClick={() => player.addFlies(250)}
          >
            <T k="settings.testFlies" />
          </button>
          <button
            type="button"
            className="btn btn-yellow"
            onClick={() => {
              if (confirmingReset) player.reset();
              setConfirmingReset(!confirmingReset);
            }}
            // If they move away without confirming, forget the first press.
            onBlur={() => setConfirmingReset(false)}
          >
            <T
              k={confirmingReset ? "settings.resetConfirm" : "settings.reset"}
            />
          </button>
        </div>
        <p className="hint mt-4" aria-live="polite">
          <T k="common.level" values={{ n: levelFor(save.xp).level }} /> ·{" "}
          {save.flies} <T k="nav.flies" /> ·{" "}
          <T text={rankFor(save.rankPoints).rank.name} /> ({save.rankPoints}{" "}
          <T k="result.rankPoints" />)
        </p>
      </details>
    </div>
  );
}
