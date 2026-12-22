"use client";

import { useState } from "react";
import {
  COSTUMES,
  HATS,
  PADS,
  PATTERN_NAMES,
  SKINS,
  findItem,
  ownsItem,
} from "../lib/catalog";
import type { ShopItem } from "../lib/catalog";
import type { MessageKey } from "../lib/messages";
import { player, usePlayer, useReady } from "../lib/player";
import { playSound } from "../lib/sound";
import Frog from "./Frog";
import { DEFAULT_PAD, FrogOnPad } from "./FrogPad";
import { CheckIcon, FlyIcon } from "./Icons";
import T from "./T";

/*
 * ShopScreen
 * ----------
 * The contents of the Shop page.
 *
 * On the left is a fitting room: a big frog showing the item you tapped,
 * with a button to buy it or put it on. On the right are three tabs (frog
 * colors, hats, costumes), each a grid of item cards.
 *
 * Tapping a card only tries the item on. Nothing is spent until Buy is
 * pressed.
 */

type TabId = "skin" | "hat" | "costume" | "pad";

const TABS: { id: TabId; label: MessageKey; items: ShopItem[] }[] = [
  { id: "skin", label: "shop.colors", items: SKINS },
  { id: "hat", label: "shop.hats", items: HATS },
  { id: "costume", label: "shop.costumes", items: COSTUMES },
  { id: "pad", label: "shop.pads", items: PADS },
];

/* What is worn in each slot (an old save may have no pad yet). */
const wornIn = (look: Record<string, string | undefined>, slot: TabId) =>
  look[slot] ?? (slot === "pad" ? DEFAULT_PAD : undefined);

/* The price with a little fly next to it. */
function Price({ amount }: { amount: number }) {
  if (amount === 0) return <T k="shop.free" />;
  return (
    <>
      <FlyIcon /> {amount}
    </>
  );
}

export default function ShopScreen() {
  const save = usePlayer();
  const ready = useReady();

  const [tabId, setTabId] = useState<TabId>("skin");
  // The id of the item being tried on, or null to show what you wear now.
  const [tryingId, setTryingId] = useState<string | null>(null);
  const [justBought, setJustBought] = useState(false);

  if (!ready) return <div className="panel min-h-96" aria-busy="true" />;

  const tab = TABS.find((entry) => entry.id === tabId)!;

  // The item in the fitting room: the one tapped, or else the one worn now.
  const shown = findItem(tryingId ?? wornIn(save.look, tabId)!)!;
  const previewLook = { ...save.look, [shown.kind]: shown.id };

  const owned = ownsItem(save.owned, shown.id);
  const wearing = wornIn(save.look, shown.kind) === shown.id;
  const missing = shown.price - save.flies; // more than 0 means "cannot afford"
  // Reward outfits can't be bought, only earned.
  const reward = "reward" in shown ? shown.reward : undefined;

  function buy() {
    if (player.buy(shown.id)) {
      playSound("coin");
      player.equip(shown.id); // put a new item straight on
      setJustBought(true);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[19rem_1fr] lg:items-start">
      {/* ---- Fitting room ---- */}
      <section className="panel lg:sticky lg:top-4">
        <div className="frog-stand">
          <FrogOnPad
            look={previewLook}
            detail={0.75}
            className="w-[min(56vw,12.5rem)]"
          />
        </div>

        <p className="hint mt-3">
          <T k={wearing ? "common.wearing" : "shop.tryingOn"} />
        </p>
        <h2 className="panel-title mb-1">
          <T text={shown.name} />
        </h2>

        {/* Hats and costumes also say which pattern they have. */}
        {shown.kind === "pad" && (
          <p className={`tier tier-${shown.tier}`}>
            <T k={`tier.${shown.tier}`} />
          </p>
        )}
        {(shown.kind === "hat" || shown.kind === "costume") && (
          <p className="hint">
            <T k="common.pattern" />: <T text={PATTERN_NAMES[shown.pattern]} />
          </p>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-3">
          {!owned && reward && (
            <p className="hint reward-how">
              <T k={`reward.how.${reward}`} />
            </p>
          )}
          {!owned && !reward && (
            <button
              type="button"
              className="btn btn-yellow"
              disabled={missing > 0}
              onClick={buy}
            >
              <T k="shop.buy" /> · <Price amount={shown.price} />
            </button>
          )}
          {!owned && !reward && missing > 0 && (
            <span className="hint">
              <T k="shop.need" values={{ n: missing }} />
            </span>
          )}
          {owned && !wearing && (
            <button
              type="button"
              className="btn"
              onClick={() => player.equip(shown.id)}
            >
              <T k="common.wear" />
            </button>
          )}
          {wearing && (
            <span className="tag tag-yellow">
              <CheckIcon /> <T k="common.wearing" />
            </span>
          )}
          {/* aria-live makes screen readers announce this when it appears. */}
          <span className="notice" aria-live="polite">
            {justBought && wearing && <T k="shop.bought" />}
          </span>
        </div>
      </section>

      {/* ---- Shelves ---- */}
      <section className="panel">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="tabs" role="tablist">
            {TABS.map((entry) => (
              <button
                key={entry.id}
                type="button"
                role="tab"
                className="tab"
                aria-selected={entry.id === tabId}
                onClick={() => {
                  setTabId(entry.id);
                  setTryingId(null);
                  setJustBought(false);
                }}
              >
                <T k={entry.label} />
              </button>
            ))}
          </div>
        </div>

        <div className="tile-grid">
          {tab.items.map((item) => {
            const isOwned = ownsItem(save.owned, item.id);
            const isWorn = wornIn(save.look, item.kind) === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className="tile"
                aria-pressed={item.id === shown.id}
                onClick={() => {
                  setTryingId(item.id);
                  setJustBought(false);
                }}
              >
                <span className="tile-art">
                  {item.kind === "pad" ? (
                    <FrogOnPad
                      look={{ ...save.look, pad: item.id }}
                      detail={0.45}
                      className="w-24"
                    />
                  ) : (
                    <Frog
                      look={{ ...save.look, [item.kind]: item.id }}
                      detail={0.45}
                      className="w-24"
                    />
                  )}
                </span>

                <span className="tile-name flex items-center justify-center gap-1.5">
                  {item.kind === "pad" && (
                    <span
                      className={`tier-dot tier-${item.tier}`}
                      aria-hidden="true"
                    />
                  )}
                  {item.kind === "skin" && (
                    <span
                      className="swatch"
                      style={{ background: item.swatch }}
                    />
                  )}
                  <span>
                    <T text={item.name} />
                  </span>
                </span>

                {isWorn ? (
                  <span className="tag tag-yellow">
                    <CheckIcon /> <T k="common.wearing" />
                  </span>
                ) : isOwned ? (
                  <span className="tag">
                    <T k="shop.owned" />
                  </span>
                ) : "reward" in item && item.reward ? (
                  <span className="tag tag-reward">
                    <T k={`reward.${item.reward}`} />
                  </span>
                ) : (
                  <span className="tag tag-price">
                    <Price amount={item.price} />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
