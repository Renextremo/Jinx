"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { DEFAULT_LOOK } from "../lib/catalog";
import type { MessageKey } from "../lib/messages";
import { player, usePlayer, useReady, useText } from "../lib/player";
import type { Friend } from "../lib/player";
import PlayerCard from "./game/PlayerCard";
import CopyLink from "./CopyLink";
import { TrashIcon } from "./Icons";
import T from "./T";

/*
 * FriendsScreen
 * -------------
 * The contents of the Friends page.
 *
 * Every player has a friend code. An invite link is just the address of
 * this page with that code on the end, like:
 *
 *   https://your-site/friends?add=FROG-7KQ2M&name=Rene
 *
 * When someone opens such a link, this page sees the code in the address
 * and offers to add that person.
 *
 * For now a friend is only a name and a code saved on this device. To play
 * together, host a room in Casual and send them the room link.
 */

/* What a friend code looks like: FROG- and five letters or numbers. */
const CODE_SHAPE = /FROG-[A-Z0-9]{5}/i;

/* Pulls a code (and a name, if there is one) out of a pasted link or code. */
function readInvite(text: string) {
  const code = text.match(CODE_SHAPE)?.[0].toUpperCase();
  if (!code) return null;
  let name = "";
  try {
    name = new URL(text.trim()).searchParams.get("name") ?? "";
  } catch {
    // It was a bare code, not a link. That is fine.
  }
  return { code, name };
}

/* A color picked from the code, so each friend gets their own circle. */
const FRIEND_COLORS = [
  "#8b3fd9",
  "#4fc46a",
  "#58c3ee",
  "#f573b8",
  "#f0781c",
  "#e03a3a",
];
const colorFor = (code: string) =>
  FRIEND_COLORS[
    [...code].reduce((sum, letter) => sum + letter.charCodeAt(0), 0) %
      FRIEND_COLORS.length
  ];

export default function FriendsScreen() {
  const save = usePlayer();
  const ready = useReady();
  const t = useText();
  const router = useRouter();

  // The part of the address after the "?", for example ?add=FROG-7KQ2M
  const params = useSearchParams();
  const invitedBy = readInvite(params.get("add") ?? "");
  const inviterName = params.get("name")?.slice(0, 16) ?? "";

  const [pasted, setPasted] = useState("");
  // A short message under the "add" box, as a key from messages.ts.
  const [addNote, setAddNote] = useState<MessageKey | null>(null);
  // The friend whose profile is open (only friends with a saved profile).
  const [shown, setShown] = useState<Friend | null>(null);

  if (!ready) return <div className="panel min-h-96" aria-busy="true" />;

  /* ---- The invite link ---- */
  const link =
    `${window.location.origin}/friends?add=${save.friendCode}` +
    (save.name ? `&name=${encodeURIComponent(save.name)}` : "");
  function add(code: string, name: string) {
    const result = player.addFriend(code, name);
    setAddNote(`friends.${result}`);
    return result;
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      {/* ---- Someone's invite link was opened ---- */}
      {invitedBy && invitedBy.code !== save.friendCode && (
        <section className="panel flex flex-wrap items-center justify-between gap-4 !border-jinx-yellow">
          <p className="panel-title !mb-0">
            <T
              k="friends.wants"
              values={{ name: inviterName || t("friends.unnamed") }}
            />
          </p>
          <button
            type="button"
            className="btn btn-yellow"
            onClick={() => {
              add(invitedBy.code, inviterName);
              // Take the code out of the address so this box goes away.
              router.replace("/friends");
            }}
          >
            <T k="friends.accept" />
          </button>
        </section>
      )}

      {/* ---- Invite a friend ---- */}
      <section className="panel">
        <h2 className="panel-title">
          <T k="friends.invite" />
        </h2>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 max-sm:gap-x-2">
          <span className="hint max-sm:basis-full">
            <T k="friends.yourCode" />
          </span>
          <span className="rounded-xl border-[3px] border-jinx-ink bg-jinx-yellow px-3 py-1 font-display text-2xl tracking-wider max-sm:px-2 max-sm:text-xl text-jinx-ink shadow-[0_4px_0_#12051f]">
            {save.friendCode}
          </span>
          <CopyLink link={link} className="whitespace-nowrap max-sm:!px-2.5" />
        </div>
      </section>

      {/* ---- Add a friend by pasting their link or code ---- */}
      <section className="panel">
        <h2 className="panel-title">
          <T k="friends.add" />
        </h2>
        <form
          className="flex flex-wrap gap-3"
          onSubmit={(event) => {
            event.preventDefault(); // stop the page from reloading
            const invite = readInvite(pasted);
            if (!invite) return setAddNote("friends.invalid");
            if (add(invite.code, invite.name) === "added") setPasted("");
          }}
        >
          <input
            className="field min-w-0 flex-1"
            value={pasted}
            placeholder={t("friends.addPlaceholder")}
            aria-label={t("friends.addPlaceholder")}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            onChange={(event) => {
              setPasted(event.target.value);
              setAddNote(null);
            }}
          />
          <button type="submit" className="btn">
            <T k="friends.addButton" />
          </button>
        </form>
        <p className="notice mt-3 min-h-6" aria-live="polite">
          {addNote && <T k={addNote} />}
        </p>
      </section>

      {/* ---- Your friends ---- */}
      <section className="panel">
        <h2 className="panel-title">
          <T k="friends.list" /> ({save.friends.length})
        </h2>

        {save.friends.length === 0 ? (
          <p className="hint">
            <T k="friends.empty" />
          </p>
        ) : (
          <ul className="flex flex-col gap-3">
            {save.friends.map((friend) => (
              <li
                key={friend.code}
                className="flex items-center gap-3 rounded-2xl border-[3px] border-jinx-ink bg-[#2b1250] p-2.5 pr-3"
              >
                <span
                  className="avatar size-11 font-display text-xl text-white"
                  style={{ background: colorFor(friend.code) }}
                  aria-hidden="true"
                >
                  {(friend.name || "?").charAt(0).toUpperCase()}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-display text-xl text-white">
                    {friend.name || <T k="friends.unnamed" />}
                  </span>
                  <span className="hint">{friend.code}</span>
                </span>
                {friend.card && (
                  <button
                    type="button"
                    className="btn btn-small"
                    onClick={() => setShown(friend)}
                  >
                    <T k="friends.profile" />
                  </button>
                )}
                <button
                  type="button"
                  className="btn btn-dark btn-small"
                  onClick={() => player.removeFriend(friend.code)}
                >
                  <TrashIcon /> <T k="friends.remove" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* ---- Testing tools (temporary: take out before launch) ---- */}
      <section className="panel dev-tools">
        <h2 className="panel-title !mb-0">Testing tools</h2>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            className="btn btn-dark"
            disabled={save.friends.some((f) => f.code === "FROG-TEST1")}
            onClick={() => player.addTestFriend()}
          >
            Add bot friend
          </button>
        </div>
      </section>

      {shown?.card && (
        <PlayerCard
          player={{
            name: shown.name,
            look: shown.look ?? DEFAULT_LOOK,
            card: shown.card,
            bot: false,
          }}
          isYou={false}
          onClose={() => setShown(null)}
        />
      )}

      {/* ---- Players you blocked ---- */}
      {save.blocked.length > 0 && (
        <section className="panel">
          <h2 className="panel-title">
            <T k="friends.blocked" /> ({save.blocked.length})
          </h2>
          <p className="hint mb-3">
            <T k="card.blockedNote" />
          </p>
          <ul className="flex flex-col gap-3">
            {save.blocked.map((entry) => (
              <li
                key={entry.code}
                className="flex items-center gap-3 rounded-2xl border-[3px] border-jinx-ink bg-[#2b1250] p-2.5 pr-3"
              >
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-display text-xl text-white">
                    {entry.name || <T k="friends.unnamed" />}
                  </span>
                  <span className="hint">{entry.code}</span>
                </span>
                <button
                  type="button"
                  className="btn btn-dark btn-small"
                  onClick={() => player.unblock(entry.code)}
                >
                  <T k="card.unblock" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
