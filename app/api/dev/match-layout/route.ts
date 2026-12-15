import { writeFile } from "node:fs/promises";
import path from "node:path";
import { cleanLayout } from "@/app/lib/match-layout";

/*
 * POST /api/dev/match-layout
 * --------------------------
 * Saves the match screen layout from the layout editor into
 * app/lib/match-layout.json. Only while developing (npm run dev): in the
 * finished game this address does nothing (404), so players can't change
 * the layout for everyone.
 */
export async function POST(request: Request) {
  if (process.env.NODE_ENV !== "development") {
    return new Response("Not found", { status: 404 });
  }
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Bad layout" }, { status: 400 });
  }
  // Only known parts, whole numbers, within ±600 pixels.
  const layout = cleanLayout(body);
  // Leave out parts that aren't moved, so the file stays short.
  const moved = Object.fromEntries(
    Object.entries(layout).filter(([, { x, y }]) => x !== 0 || y !== 0),
  );
  const file = path.join(process.cwd(), "app", "lib", "match-layout.json");
  await writeFile(file, JSON.stringify(moved, null, 2) + "\n", "utf8");
  return Response.json({ saved: moved });
}
