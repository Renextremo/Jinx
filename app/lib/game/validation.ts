import type { Action } from "./server";

const object = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === "object" && !Array.isArray(value);
const finite = (value: unknown) => typeof value === "number" && Number.isFinite(value);

// TypeScript describes our own code, but requests can contain arbitrary JSON.
// Check the boundary before the game reads any of its fields.
export function validAction(value: unknown): value is Action {
  if (!object(value) || typeof value.type !== "string") return false;
  if (["create", "practice", "queue", "join"].includes(value.type)) {
    if (!object(value.profile) || typeof value.profile.name !== "string") return false;
    if (value.type === "queue" && value.mode !== undefined && !["bots", "players"].includes(String(value.mode))) return false;
  }
  if (["create", "practice", "queue", "unqueue", "standing", "pond"].includes(value.type)) return true;
  if (typeof value.code !== "string" || !/^[A-Z]{5}$/i.test(value.code)) return false;
  switch (value.type) {
    case "join": case "view": case "start": case "leave": case "again": case "skip": return true;
    case "submit": return typeof value.word === "string" && value.word.length <= 128 &&
      (value.autocorrect === undefined || typeof value.autocorrect === "boolean");
    case "chat": return typeof value.text === "string" && value.text.length <= 1000;
    case "kick": return typeof value.playerId === "string";
    case "emote": return typeof value.emote === "string";
    case "seat": return finite(value.seat) && Number.isInteger(value.seat);
    case "settings": {
      if (!object(value.settings)) return false;
      const settings = value.settings;
      return (settings.maxTeams === undefined || finite(settings.maxTeams)) &&
        (settings.roundSeconds === undefined || finite(settings.roundSeconds));
    }
    default: return false;
  }
}
