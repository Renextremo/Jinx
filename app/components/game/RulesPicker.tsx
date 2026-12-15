"use client";

import type { RoomSettings } from "../../lib/game/types";
import { MinusIcon, PlusIcon } from "../Icons";
import T from "../T";

/*
 * RulesPicker
 * -----------
 * The rules of a casual room: mode, number of teams, round time and
 * whether strangers may join. Shown in the room's waiting lobby, where
 * the leader can change them.
 *
 * It only shows the choices; `onChange` decides what happens with them.
 */
export const ROUND_CHOICES = [60, 90, 120];

export default function RulesPicker({
  settings,
  onChange,
  disabled = false,
}: {
  settings: RoomSettings;
  onChange: (change: Partial<RoomSettings>) => void;
  disabled?: boolean;
}) {
  return (
    <fieldset
      disabled={disabled}
      className="flex flex-col gap-4 disabled:opacity-80"
    >
      {/* Mode */}
      <div>
        <legend className="setting-name mb-2 !text-lg">
          <T k="room.mode" />
        </legend>
        <div className="tabs">
          {(["duo", "tournament"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              className="tab"
              aria-pressed={settings.mode === mode}
              onClick={() => onChange({ mode })}
            >
              <T k={mode === "duo" ? "room.duo" : "room.tournament"} />
            </button>
          ))}
        </div>
        <p className="hint mt-2">
          <T
            k={settings.mode === "duo" ? "room.duoHelp" : "room.tournamentHelp"}
          />
        </p>
      </div>

      {/* Number of teams */}
      {settings.mode === "tournament" && (
        <div className="flex items-center justify-between gap-3">
          <span className="setting-name !text-lg">
            <T k="room.teams" />
          </span>
          <span className="stepper">
            <button
              type="button"
              className="btn btn-dark btn-small"
              aria-label="-1"
              disabled={disabled || settings.maxTeams <= 2}
              onClick={() => onChange({ maxTeams: settings.maxTeams - 1 })}
            >
              <MinusIcon />
            </button>
            <span className="stepper-value">{settings.maxTeams}</span>
            <button
              type="button"
              className="btn btn-dark btn-small"
              aria-label="+1"
              disabled={disabled || settings.maxTeams >= 8}
              onClick={() => onChange({ maxTeams: settings.maxTeams + 1 })}
            >
              <PlusIcon />
            </button>
          </span>
        </div>
      )}

      {/* Round time */}
      <div>
        <span className="setting-name mb-2 block !text-lg">
          <T k="room.roundTime" />
        </span>
        <div className="tabs">
          {ROUND_CHOICES.map((seconds) => (
            <button
              key={seconds}
              type="button"
              className="tab"
              aria-pressed={settings.roundSeconds === seconds}
              onClick={() => onChange({ roundSeconds: seconds })}
            >
              {seconds}s
            </button>
          ))}
        </div>
      </div>

      {/* Public */}
      <div className="flex items-center justify-between gap-3">
        <span className="setting-name !text-lg" id="public-name">
          <T k="room.public" />
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={settings.isPublic}
          aria-labelledby="public-name"
          className="switch"
          onClick={() => onChange({ isPublic: !settings.isPublic })}
        />
      </div>
    </fieldset>
  );
}
