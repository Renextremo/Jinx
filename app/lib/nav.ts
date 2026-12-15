/*
 * nav.ts
 * ------
 * A tiny on/off switch for the loading screen (app/components/NavLoader.tsx).
 *
 * Links turn it on by themselves. Code that moves to another page on its
 * own, like HOST (which first makes a room), calls startLoading() just
 * before, so the player sees the loading screen while the server works.
 *
 * Two timers keep it pleasant:
 *   - once on, it stays for at least MIN_SHOW_MS, so a very fast move
 *     doesn't blink
 *   - it turns itself off after GIVE_UP_MS, in case a move never finished
 */
const MIN_SHOW_MS = 350;
const GIVE_UP_MS = 12000;

let loading = false;
let startedAt = 0;
let timer: ReturnType<typeof setTimeout> | undefined;
const listeners = new Set<() => void>();

function set(value: boolean) {
  if (loading === value) return;
  loading = value;
  for (const listener of listeners) listener();
}

export function startLoading() {
  clearTimeout(timer);
  startedAt = Date.now();
  set(true);
  timer = setTimeout(() => set(false), GIVE_UP_MS);
}

export function stopLoading() {
  if (!loading) return;
  clearTimeout(timer);
  const wait = Math.max(0, MIN_SHOW_MS - (Date.now() - startedAt));
  timer = setTimeout(() => set(false), wait);
}

export const isLoading = () => loading;

/* For React's useSyncExternalStore: call `listener` whenever it changes. */
export function onLoadingChange(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/*
 * The pages visited in this game, oldest first (kept by NavLoader). Going
 * to the page just before the current one counts as going back, so this
 * stays in step with the browser's own history.
 */
const trail: string[] = [];
export function notePage(pathname: string) {
  if (trail[trail.length - 1] === pathname) return;
  if (trail[trail.length - 2] === pathname) trail.pop();
  else trail.push(pathname);
}
/* The page before this one, if the player came from inside the game. */
export function previousPage(): string | undefined {
  return trail[trail.length - 2];
}
/* Call just before router.replace(): the current page is being swapped
   for another, so it leaves the history. */
export function forgetCurrentPage() {
  trail.pop();
}

/* Moving between the home screen and the pond (Casual, Ranked) plays the
   dive instead of the loading screen (see SkyTheme.tsx). */
const POND = new Set(["casual", "ranked"]);
const section = (path: string) => path.split("/")[1] || "home";
export function isDive(fromPath: string, toPath: string) {
  const from = section(fromPath);
  const to = section(toPath);
  return (from === "home" && POND.has(to)) || (POND.has(from) && to === "home");
}
