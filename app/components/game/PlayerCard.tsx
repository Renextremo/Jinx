"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { ACHIEVEMENTS } from "../../lib/achievements";
import { rankFor } from "../../lib/catalog";
import type { PlayerView } from "../../lib/game/types";
import type { MessageKey } from "../../lib/messages";
import { player, usePlayer } from "../../lib/player";
import { playSound } from "../../lib/sound";
import { CheckIcon, FriendsIcon, HatStarIcon } from "../Icons";
import ProfilePicture from "../ProfilePicture";
import RankBadge from "../RankBadge";
import T from "../T";
import { clockText } from "./shared";

/*
 * PlayerCard
 * ----------
 * Another player's profile, opened by tapping their picture in a game, or
 * a friend's saved profile on the Friends page.
 * Shows their framed picture, level and rank, their numbers
 * (matches, wins, Jinxes...) and their achievements, with buttons to add
 * them as a friend or block them.
 *
 * Blocking hides their chat messages and reactions from you. You can
 * unblock them here or on the Friends page.
 */
export default function PlayerCard({
  player: them,
  isYou,
  onClose,
}: {
  player: Pick<PlayerView, "name" | "look" | "card" | "bot">;
  isYou: boolean;
  onClose: () => void;
}) {
  const save = usePlayer();
  const language = save.settings.language;
  const close = useRef<HTMLButtonElement>(null);

  // Focus the close button, and let Escape close the card.
  useEffect(() => {
    close.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const card = them.card!;
  const { rank } = rankFor(card.rankPoints);
  const code = card.friendCode;
  const isFriend = save.friends.some((friend) => friend.code === code);
  const isBlocked = save.blocked.some((entry) => entry.code === code);
  const winRate = card.stats.games
    ? Math.round((card.stats.wins / card.stats.games) * 100)
    : 0;
  const unlocked = new Set(card.achievements);

  const numbers: { label: MessageKey; value: string }[] = [
    { label: "card.games", value: String(card.stats.games) },
    { label: "card.wins", value: String(card.stats.wins) },
    { label: "card.winRate", value: `${winRate}%` },
    { label: "card.jinxes", value: String(card.stats.jinxes) },
    { label: "card.firstTry", value: String(card.stats.firstTryJinxes) },
    {
      label: "card.fastest",
      value:
        card.stats.fastestJinx === null
          ? "—"
          : clockText(card.stats.fastestJinx),
    },
  ];

  return (
    <div className="dialog-backdrop" onClick={onClose}>
      <div
        className="dialog player-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="card-name"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={close}
          type="button"
          className="player-card-close"
          onClick={onClose}
          aria-label="Close"
        >
          ×
        </button>

        <ProfilePicture
          look={them.look}
          frameId={card.frame}
          detail={1}
          className="player-card-pic"
        />

        <h2 id="card-name" className="panel-title !mb-0">
          {them.name}
        </h2>
        {/* Their rank: the badge and its name, in the rank's color. */}
        <div
          className="card-rank"
          style={{ "--rank": rank.color } as CSSProperties}
        >
          <RankBadge rank={rank} />
          <span className="card-rank-name">
            <T text={rank.name} />
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="tag tag-yellow">
            <HatStarIcon /> <T k="common.level" values={{ n: card.level }} />
          </span>
          {them.bot && (
            <span className="tag">
              <T k="card.bot" />
            </span>
          )}
        </div>

        {/* Their numbers. */}
        <dl className="card-stats">
          {numbers.map(({ label, value }) => (
            <div key={label} className="card-stat">
              <dt>
                <T k={label} />
              </dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        {/* Their achievements: the ones they have glow, the rest are faded. */}
        <div className="w-full text-left">
          <p className="hint mb-2">
            <T k="card.achievements" /> · {unlocked.size}/{ACHIEVEMENTS.length}
          </p>
          <ul className="card-badges">
            {ACHIEVEMENTS.map((entry) => (
              <li
                key={entry.id}
                className={`card-badge ${unlocked.has(entry.id) ? "is-on" : ""}`}
                title={entry.description[language]}
              >
                <HatStarIcon /> <T text={entry.name} />
              </li>
            ))}
          </ul>
        </div>

        {/* Friend and block buttons (not on your own card). */}
        {isYou ? (
          <p className="hint">
            <T k="card.you" />
          </p>
        ) : (
          <div className="dialog-buttons">
            {isFriend ? (
              <span className="tag tag-yellow">
                <CheckIcon /> <T k="card.isFriend" />
              </span>
            ) : (
              <button
                type="button"
                className="btn btn-yellow"
                disabled={!code}
                onClick={() => {
                  player.addFriend(code, them.name, {
                    look: them.look,
                    card: them.card,
                  });
                  playSound("pop");
                }}
              >
                <FriendsIcon /> <T k="card.addFriend" />
              </button>
            )}
            <button
              type="button"
              className="btn btn-dark"
              disabled={!code}
              onClick={() =>
                isBlocked ? player.unblock(code) : player.block(code, them.name)
              }
            >
              <T k={isBlocked ? "card.unblock" : "card.block"} />
            </button>
          </div>
        )}
        {isBlocked && (
          <p className="notice is-red !text-sm">
            <T k="card.blockedNote" />
          </p>
        )}
      </div>
    </div>
  );
}
