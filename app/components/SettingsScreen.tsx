"use client";

import { useState } from "react";
import { levelFor } from "../lib/catalog";
import { playSound } from "../lib/sound";
import { autocorrect } from "../lib/words";
import { player, usePlayer, useReady, useText } from "../lib/player";
import type { MessageKey } from "../lib/messages";
import T from "./T";

/*
 * SettingsScreen
 * --------------
 * The contents of the Settings page: language, sound effects, low power
 * mode, colorblind mode, autocorrect, and a folded box of testing tools.
 *
 * Each control reads its value from the save (`usePlayer`) and changes it
 * with `player.updateSettings(...)`. The save then tells the whole site to
 * redraw, so a change shows everywhere at once.
 */

/* An on/off switch with its name and a line of explanation. */
function SwitchRow({
  name,
  help,
  on,
  onChange,
}: {
  name: MessageKey;
  help: MessageKey;
  on: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <div className="setting-row">
      <div>
        <p className="setting-name" id={`${name}-name`}>
          <T k={name} />
        </p>
        <p className="hint">
          <T k={help} />
        </p>
      </div>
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
  const t = useText();

  // What you typed in the "Try it here" box, to show the autocorrect at work.
  const [sample, setSample] = useState("");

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

        {/* ---- Sound, music, low power, colorblind, autocorrect ---- */}
        <SwitchRow
          name="settings.sound"
          help="settings.soundHelp"
          on={settings.sound}
          onChange={(sound) => {
            player.updateSettings({ sound });
            if (sound) playSound("coin"); // a sample, so you hear it worked
          }}
        />
        <SwitchRow
          name="settings.music"
          help="settings.musicHelp"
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
          help="settings.lowPowerHelp"
          on={settings.lowPower}
          onChange={(lowPower) => player.updateSettings({ lowPower })}
        />
        <SwitchRow
          name="settings.colorblind"
          help="settings.colorblindHelp"
          on={settings.colorblind}
          onChange={(colorblind) => player.updateSettings({ colorblind })}
        />
        <SwitchRow
          name="settings.autocorrect"
          help="settings.autocorrectHelp"
          on={settings.autocorrect}
          onChange={(autocorrect) => player.updateSettings({ autocorrect })}
        />

        {/* A box to feel the difference. The word box in the real game will
            use these same three attributes.                                 */}
        <label className="mt-1 block">
          <span className="hint mb-1 block">
            <T k="settings.tryIt" />
          </span>
          <input
            className="field"
            placeholder={t("settings.tryPlaceholder")}
            autoCorrect={settings.autocorrect ? "on" : "off"}
            autoCapitalize={settings.autocorrect ? "sentences" : "none"}
            spellCheck={settings.autocorrect}
            autoComplete="off"
            value={sample}
            onChange={(event) => setSample(event.target.value)}
          />
          {settings.autocorrect && autocorrect(sample, settings.language) && (
            <span className="notice mt-2 block">
              <T
                k="settings.autocorrectPreview"
                values={{ word: autocorrect(sample, settings.language)! }}
              />
            </span>
          )}
        </label>
      </section>

      {/* ---- Testing tools (temporary), folded away by default ---- */}
      <details className="panel">
        <summary className="panel-title cursor-pointer">
          <T k="settings.testing" />
        </summary>
        <p className="hint mb-4">
          <T k="settings.testingHelp" />
        </p>
        <div className="flex flex-wrap gap-3">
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
          {save.flies} <T k="nav.flies" /> · {save.rankPoints}{" "}
          <T k="profile.rank" />
        </p>
      </details>
    </div>
  );
}
