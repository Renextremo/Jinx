import { GameError } from "@/app/lib/game/server";
import { handleShared } from "@/app/lib/game/shared-rooms";
import { validAction } from "@/app/lib/game/validation";

/*
 * The address browsers talk to: POST /api/game
 *
 * Every request carries the player's secret token and one action, for
 * example { type: "submit", code: "KQZPM", word: "moon" }. The game logic
 * lives in app/lib/game/server.ts, and shared-rooms.ts makes sure every copy
 * of the server sees the same rooms. This file only unpacks the request and
 * packs up the answer.
 */
export async function POST(request: Request) {
  let body: { token?: unknown; action?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "error.bad" }, { status: 400 });
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return Response.json({ error: "error.bad" }, { status: 400 });
  }
  const token = typeof body.token === "string" && body.token.length >= 16 && body.token.length <= 128 ? body.token : null;
  if (!token || !validAction(body.action)) {
    return Response.json({ error: "error.bad" }, { status: 400 });
  }

  try {
    return Response.json(await handleShared(token, body.action));
  } catch (error) {
    // Expected problems (wrong code, word already used...) go back to the
    // player as a message. Anything else is a real bug and is re-thrown.
    if (error instanceof GameError) {
      return Response.json({ error: error.key }, { status: 400 });
    }
    throw error;
  }
}
