"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BANNERS,
  COSTUMES,
  HATS,
  FRAMES,
  SKINS,
  levelFor,
  rankFor,
} from "../lib/catalog";
import { PADS, ownsItem } from "../lib/catalog";
import type { ShopItem } from "../lib/catalog";
import type { MessageKey } from "../lib/messages";
import { player, usePlayer, useReady, useText } from "../lib/player";
import Frog from "./Frog";
import { DEFAULT_PAD, FrogOnPad } from "./FrogPad";
import { CheckIcon, FlyIcon, LockIcon, ShopIcon } from "./Icons";
import { AchievementsPanel, HistoryPanel, StatsPanel } from "./ProfileExtras";
import ProfilePicture from "./ProfilePicture";
import T from "./T";

/*
 * ProfileScreen
 * -------------
 * The contents of the Profile page, from top to bottom:
 *
 *   1. Your card: banner, picture, name, level, rank and Flies
 *   2. Your frog: try on the colors, hats and costumes you own
 *   3. Banners:  pick one you have unlocked
 *   4. Pictures: pick one you have unlocked
 *   5. Achievements: goals that pay out Flies
 *
 * Stats and recent games sit between the card and the frog.
 *
 * Banners and pictures unlock by reaching a level. Frog items come from the
 * shop.
 */

type WardrobeTab = "skin" | "hat" | "costume" | "pad";

const WARDROBE: { id: WardrobeTab; label: MessageKey; items: ShopItem[] }[] = [
  { id: "skin", label: "common.color", items: SKINS },
  { id: "hat", label: "common.hat", items: HATS },
  { id: "costume", label: "common.costume", items: COSTUMES },
  { id: "pad", label: "common.pad", items: PADS },
];

export default function ProfileScreen() {
  const save = usePlayer();
  const ready = useReady();
  const t = useText();
  const [tabId, setTabId] = useState<WardrobeTab>("skin");

  if (!ready) return <div className="panel min-h-96" aria-busy="true" />;

  const { level, xpIntoLevel, xpNeeded } = levelFor(save.xp);
  const { rank, next } = rankFor(save.rankPoints);
  const banner =
    BANNERS.find((entry) => entry.id === save.banner) ?? BANNERS[0];

  // How far along the bar is, as a percent.
  const xpPercent = (xpIntoLevel / xpNeeded) * 100;
  const rankPercent = next
    ? ((save.rankPoints - rank.points) / (next.points - rank.points)) * 100
    : 100;

  const tab = WARDROBE.find((entry) => entry.id === tabId)!;
  const ownedItems = tab.items.filter((item) => ownsItem(save.owned, item.id));

  return (
    <div className="flex flex-col gap-6">
      {/* ---- 1. Your card ---- */}
      <section className="panel !p-0">
        <div className="banner" style={{ background: banner.background }} />

        <div className="flex flex-col gap-4 p-5 pt-0 sm:flex-row sm:items-end sm:gap-5">
          {/* The picture sits half on the banner. */}
          <ProfilePicture
            look={save.look}
            frameId={save.frame}
            detail={1}
            className="-mt-12 size-28 self-center sm:self-auto"
          />

          <div className="min-w-0 flex-1">
            <label className="block">
              <span className="sr-only">
                <T k="profile.nameLabel" />
              </span>
              <input
                className="field !font-display !text-2xl"
                value={save.name}
                placeholder={t("profile.namePlaceholder")}
                maxLength={16}
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                onChange={(event) => player.setName(event.target.value)}
              />
            </label>

            {/* Level and XP */}
            <div className="mt-3 flex items-center gap-3">
              <span className="tag tag-yellow !text-sm">
                <T k="common.level" values={{ n: level }} />
              </span>
              <div
                className="bar flex-1"
                role="img"
                aria-label={`${xpIntoLevel} / ${xpNeeded} XP`}
              >
                <div className="bar-fill" style={{ width: `${xpPercent}%` }} />
              </div>
              <span className="hint whitespace-nowrap">
                <T k="profile.xp" values={{ a: xpIntoLevel, b: xpNeeded }} />
              </span>
            </div>
          </div>

          <Link href="/shop" className="flies-pill self-center sm:self-end">
            <FlyIcon />
            {save.flies}
            <span className="sr-only">
              <T k="nav.flies" />
            </span>
          </Link>
        </div>

        {/* Rank */}
        <div className="border-t-[3px] border-dashed border-white/10 p-5">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="hint">
              <T k="profile.rank" />
            </span>
            <span
              className="rounded-full border-[3px] border-jinx-ink px-3 py-0.5 font-display text-xl text-jinx-ink shadow-[0_4px_0_#12051f]"
              style={{ background: rank.color }}
            >
              <T text={rank.name} />
            </span>
            <div className="bar min-w-32 flex-1">
              <div className="bar-fill" style={{ width: `${rankPercent}%` }} />
            </div>
            <span className="hint">
              {next ? (
                <T
                  k="profile.rankNext"
                  values={{
                    n: next.points - save.rankPoints,
                    rank: next.name[save.settings.language],
                  }}
                />
              ) : (
                <T k="profile.rankTop" />
              )}
            </span>
          </div>
          <p className="hint mt-2">
            <T k="profile.rankHelp" />
          </p>
        </div>
      </section>

      {/* ---- Stats and recent games ---- */}
      {/* Side by side, the two panels stretch to the same height. */}
      <div className="grid gap-6 md:grid-cols-2">
        <StatsPanel />
        <HistoryPanel />
      </div>

      {/* ---- 2. Your frog ---- */}
      <section className="panel">
        <h2 className="panel-title">
          <T k="profile.frog" />
        </h2>

        <div className="grid gap-5 md:grid-cols-[16rem_1fr] md:items-start">
          <div className="frog-stand">
            <FrogOnPad
              look={save.look}
              detail={1}
              className="w-[min(56vw,12rem)]"
            />
          </div>

          <div>
            <div className="tabs mb-4" role="tablist">
              {WARDROBE.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  role="tab"
                  className="tab"
                  aria-selected={entry.id === tabId}
                  onClick={() => setTabId(entry.id)}
                >
                  <T k={entry.label} />
                </button>
              ))}
            </div>

            {/* Only the items you own. Tap one to wear it. */}
            <div className="tile-grid tile-grid-small">
              {ownedItems.map((item) => {
                const worn =
                  (save.look[item.kind] ??
                    (item.kind === "pad" ? DEFAULT_PAD : undefined)) ===
                  item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className="tile"
                    aria-pressed={worn}
                    onClick={() => player.equip(item.id)}
                  >
                    <span className="tile-art">
                      {item.kind === "pad" ? (
                        <FrogOnPad
                          look={{ ...save.look, pad: item.id }}
                          detail={0.3}
                          className="w-16"
                        />
                      ) : (
                        <Frog
                          look={{ ...save.look, [item.kind]: item.id }}
                          detail={0.3}
                          className="w-16"
                        />
                      )}
                    </span>
                    <span className="tile-name flex items-center justify-center gap-1">
                      {item.kind === "skin" && (
                        <span
                          className="swatch"
                          style={{ background: item.swatch }}
                        >
                          <span className="cb-only">{item.symbol}</span>
                        </span>
                      )}
                      <span>
                        <T text={item.name} />
                      </span>
                    </span>
                    {worn && (
                      <span className="tag tag-yellow">
                        <CheckIcon /> <T k="common.wearing" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <Link href="/shop" className="btn btn-dark mt-5">
              <ShopIcon /> <T k="profile.moreInShop" />
            </Link>
          </div>
        </div>
      </section>

      {/* ---- 3. Banners ---- */}
      <section className="panel">
        <h2 className="panel-title">
          <T k="profile.banner" />
        </h2>
        <div className="tile-grid">
          {BANNERS.map((entry) => {
            const locked = level < entry.level;
            return (
              <button
                key={entry.id}
                type="button"
                className="tile"
                aria-pressed={entry.id === save.banner}
                disabled={locked}
                onClick={() => player.setBanner(entry.id)}
              >
                <span
                  className="tile-art h-12 w-full rounded-xl border-[3px] border-jinx-ink"
                  style={{ background: entry.background }}
                />
                <span className="tile-name">
                  <T text={entry.name} />
                </span>
                {locked && (
                  <span className="tag">
                    <LockIcon />{" "}
                    <T k="common.level" values={{ n: entry.level }} />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* ---- 4. Frames around your profile picture ---- */}
      <section className="panel">
        <h2 className="panel-title">
          <T k="profile.frames" />
        </h2>
        <div className="tile-grid tile-grid-small">
          {FRAMES.map((entry) => {
            const locked = level < entry.level;
            return (
              <button
                key={entry.id}
                type="button"
                className="tile"
                aria-pressed={entry.id === save.frame}
                disabled={locked}
                onClick={() => player.setFrame(entry.id)}
              >
                <span className="tile-art !py-4">
                  <ProfilePicture
                    look={save.look}
                    frameId={entry.id}
                    className="size-16"
                  />
                </span>
                <span className="tile-name">
                  <T text={entry.name} />
                </span>
                {locked && (
                  <span className="tag">
                    <LockIcon />{" "}
                    <T k="common.level" values={{ n: entry.level }} />
                  </span>
                )}
              </button>
            );
          })}
        </div>
        <p className="hint mt-5">
          <T k="profile.unlockHelp" />
        </p>
      </section>

      {/* ---- 5. Achievements ---- */}
      <AchievementsPanel />
    </div>
  );
}
