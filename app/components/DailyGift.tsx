"use client";

import { player, useDailyReady, useText } from "../lib/player";
import { GiftIcon } from "./Toaster";

/*
 * DailyGift
 * ---------
 * A wiggling present in the top bar, shown once a day. Opening it gives
 * Flies, and more each day in a row (see dailyGiftFor in app/lib/player.ts).
 * After it is opened it hides until tomorrow.
 */
export default function DailyGift() {
  const ready = useDailyReady();
  const t = useText();
  if (!ready) return null;

  return (
    <button
      type="button"
      className="gift-btn"
      onClick={() => player.claimDaily()}
      aria-label={t("daily.ready")}
      title={t("daily.ready")}
    >
      <GiftIcon className="size-8" />
      <span className="gift-dot" aria-hidden="true" />
    </button>
  );
}
