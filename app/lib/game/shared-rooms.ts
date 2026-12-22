import { randomBytes } from "node:crypto";
import { GameError, handle, store } from "./server";
import type { Action } from "./server";

/*
 * shared-rooms.ts
 * ---------------
 * Lets many copies of the server share the same rooms.
 *
 * On your own computer there is one server, and the rooms simply live in its
 * memory (see `store` in server.ts). Online, Vercel runs several copies at
 * once: without a shared place, a friend could land on a copy that has never
 * heard of your room ("That room does not exist").
 *
 * So online, every request does this:
 *
 *   1. load   the room it is about, from a small online database (Redis)
 *   2. play   run the normal game code on it (`handle`, nothing different)
 *   3. save   put the room back, but ONLY if nobody else saved it meanwhile.
 *             If somebody did, start again from step 1 with the newer room.
 *
 * It switches on by itself when the database's address and key are set as
 * environment variables. Without them, everything stays in memory.
 */
const ADDRESS =
  process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const KEY =
  process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;

const PREFIX = "jinx:room:";
const INDEX = "jinx:rooms"; // the list of rooms that exist
const COMMON = "jinx:common"; // the ranked queue and the leaving strikes
const ROOM_SECONDS = 30 * 60; // a room nobody touches is forgotten
const COMMON_SECONDS = 2 * 24 * 60 * 60;
const TRIES = 10;
const QUIET_MS = 4000; // see `worthSaving`

/* Everything saved starts with a random 12-letter stamp, which changes with
   every save. That is how we notice that somebody else saved first. */
const STAMP = 12;
const newStamp = () => randomBytes(STAMP / 2).toString("hex");

/* Saves several things in one go, if none of them changed in the meantime.
   For each key it gets: the stamp it should have, the new text ("" = delete)
   and for how many seconds to keep it. */
const SAVE = `
local n = #KEYS - 1
for i = 1, n do
  if redis.call('GETRANGE', KEYS[i], 0, ${STAMP - 1}) ~= ARGV[i * 3 - 2] then return 0 end
end
for i = 1, n do
  local text = ARGV[i * 3 - 1]
  local room = string.sub(KEYS[i], 1, ${PREFIX.length}) == '${PREFIX}'
  if text == '' then
    redis.call('DEL', KEYS[i])
    if room then redis.call('SREM', KEYS[n + 1], KEYS[i]) end
  else
    redis.call('SET', KEYS[i], text, 'EX', ARGV[i * 3])
    if room then redis.call('SADD', KEYS[n + 1], KEYS[i]) end
  end
end
return 1`;

async function redis<T>(...command: (string | number)[]): Promise<T> {
  const response = await fetch(ADDRESS!, {
    method: "POST",
    headers: { Authorization: `Bearer ${KEY}` },
    body: JSON.stringify(command),
    cache: "no-store",
    signal: AbortSignal.timeout(5000),
  });
  const answer = (await response.json()) as { result: T; error?: string };
  if (answer.error) throw new Error(`Room database: ${answer.error}`);
  return answer.result;
}

/* ---- Turning rooms into text and back (JSON has no Map) ------------------- */
const write = (value: unknown) =>
  JSON.stringify(value, (_, entry) =>
    entry instanceof Map ? { $map: [...entry] } : entry,
  );
const read = (text: string) =>
  JSON.parse(text, (_, entry) =>
    entry && typeof entry === "object" && Array.isArray(entry.$map)
      ? new Map(entry.$map)
      : entry,
  );

/* Browsers check in more than once a second, and usually the only news is
   "still here". That is worth saving only every few seconds. */
const SEEN = /"(?:lastSeen|lastActivity)":(\d+)/g;
function worthSaving(before: string, after: string) {
  if (before === after) return false;
  if (before.replace(SEEN, "") !== after.replace(SEEN, "")) return true;
  const times = (text: string) =>
    [...text.matchAll(SEEN)].map((match) => Number(match[1]));
  const old = times(before);
  return times(after).some((time, i) => Math.abs(time - old[i]) >= QUIET_MS);
}

/* ---- One request ------------------------------------------------------------- */
type Saved = { stamp: string; text: string };
const unpack = (raw: string | null): Saved => ({
  stamp: raw?.slice(0, STAMP) ?? "",
  text: raw?.slice(STAMP) ?? "",
});
const commonText = () =>
  write({ queue: store.queue, penalties: store.penalties });

async function load(token: string, action: Action) {
  const loaded = new Map<string, Saved>();
  const get = async (keys: string[]) => {
    const found = await redis<(string | null)[]>("MGET", ...keys);
    keys.forEach((key, i) => loaded.set(key, unpack(found[i])));
    return found;
  };

  if ("code" in action) {
    await get([COMMON, PREFIX + String(action.code).toUpperCase()]);
  } else if (action.type === "pond") {
    const keys = await redis<string[]>("SMEMBERS", INDEX);
    if (keys.length) {
      const found = await get(keys);
      const gone = keys.filter((_, i) => found[i] === null);
      if (gone.length) await redis("SREM", INDEX, ...gone);
    }
  } else if (action.type !== "create" && action.type !== "practice") {
    await get([COMMON]);
    // Searching for a ranked match: also the match this player was put in.
    const { text } = loaded.get(COMMON)!;
    const queue: typeof store.queue = text ? read(text).queue : [];
    const code = queue.find((entry) => entry.token === token)?.roomCode;
    if (code) await get([PREFIX + code]);
  }
  return loaded;
}

/* Puts what was loaded in the memory that the game code works with. */
function fillMemory(loaded: Map<string, Saved>) {
  store.rooms.clear();
  store.queue = [];
  store.penalties!.clear();
  for (const [key, { text }] of loaded) {
    if (!text) continue;
    const value = read(text);
    if (key === COMMON) {
      store.queue = value.queue;
      for (const [token, penalty] of value.penalties)
        store.penalties!.set(token, penalty);
    } else store.rooms.set(value.code, value);
  }
}

/* Saves what changed. Returns false if somebody else was first. */
async function save(loaded: Map<string, Saved>, after: Map<string, string>) {
  const keys: string[] = [];
  const values: (string | number)[] = [];
  for (const key of new Set([...loaded.keys(), ...after.keys()])) {
    const before = loaded.get(key) ?? { stamp: "", text: "" };
    const text = after.get(key) ?? "";
    if (!worthSaving(before.text, text)) continue;
    keys.push(key);
    values.push(
      before.stamp,
      text && newStamp() + text,
      key === COMMON ? COMMON_SECONDS : ROOM_SECONDS,
    );
  }
  if (!keys.length) return true;
  const done = await redis<number>(
    "EVAL",
    SAVE,
    keys.length + 1,
    ...keys,
    INDEX,
    ...values,
  );
  return done === 1;
}

export async function handleShared(token: string, action: Action) {
  if (!ADDRESS || !KEY) return handle(token, action);

  for (let attempt = 0; attempt < TRIES; attempt++) {
    const loaded = await load(token, action);

    // From here to `after` nothing may wait: the memory is shared with other
    // requests that this copy of the server is busy with.
    fillMemory(loaded);
    let answer: ReturnType<typeof handle> | undefined;
    let problem: unknown;
    try {
      answer = handle(token, action);
    } catch (error) {
      // "Word already used" and so on: the room itself may still have moved
      // on, so it is saved as usual before the player gets the message.
      if (!(error instanceof GameError)) throw error;
      problem = error;
    }
    const after = new Map<string, string>();
    for (const room of store.rooms.values())
      after.set(PREFIX + room.code, write(room));
    if (loaded.has(COMMON)) after.set(COMMON, commonText());

    // The list of rooms and your strikes are only looked at, never changed.
    const onlyLooking = action.type === "pond" || action.type === "standing";
    if (onlyLooking || (await save(loaded, after))) {
      if (problem) throw problem;
      return answer;
    }
    // Somebody else saved first. Wait a tiny moment and do it over.
    await new Promise((done) => setTimeout(done, 10 + Math.random() * 40));
  }
  throw new GameError("error.network");
}
