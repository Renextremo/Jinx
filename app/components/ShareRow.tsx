"use client";

import { useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import type { MessageKey } from "../lib/messages";
import {
  CopyIcon,
  DiscordIcon,
  InstagramIcon,
  MailIcon,
  MessageIcon,
  ShareIcon,
  TelegramIcon,
  WhatsAppIcon,
} from "./Icons";
import T from "./T";

/*
 * ShareRow
 * --------
 * A row of round buttons for sending a link with different apps: copy,
 * WhatsApp, Instagram, Discord, Telegram, SMS, email, and (on phones) the
 * built-in share sheet. Used by the Friends page and the room lobby.
 *
 *   <ShareRow link="https://..." text="Join my JINX! room:" />
 */

/* Copies text so it can be pasted somewhere else. */
export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

/* One round button. */
function ShareButton({
  label,
  color,
  href,
  onClick,
  children,
}: {
  label: ReactNode;
  color: string;
  href?: string;
  onClick?: () => void;
  children: ReactNode;
}) {
  const inside = (
    <>
      <span
        className="share-btn-circle"
        style={{ "--share-color": color } as CSSProperties}
      >
        {children}
      </span>
      <span>{label}</span>
    </>
  );
  // With an `href` it is a link that opens the app. Without, it is a button.
  return href ? (
    <a
      className="share-btn"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {inside}
    </a>
  ) : (
    <button type="button" className="share-btn" onClick={onClick}>
      {inside}
    </button>
  );
}

export default function ShareRow({
  link,
  text,
}: {
  link: string;
  text: string;
}) {
  // A short message under the buttons, like "Copied!".
  const [note, setNote] = useState<{ key: MessageKey; app?: string } | null>(
    null,
  );

  const message = `${text} ${link}`;
  const encoded = encodeURIComponent(message);
  const canShare = typeof navigator !== "undefined" && "share" in navigator;

  // Some apps (Instagram, Discord) cannot be handed a ready-made message.
  // For those we copy the message, then open the app so it can be pasted.
  async function copyThenOpen(app: string, address: string) {
    await copyText(message);
    setNote({ key: "friends.pasteHelp", app });
    window.open(address, "_blank", "noopener,noreferrer");
  }

  return (
    <>
      <div className="flex flex-wrap gap-x-2 gap-y-4">
        <ShareButton
          label={<T k="friends.copy" />}
          color="#8b3fd9"
          onClick={async () => {
            if (await copyText(link)) setNote({ key: "friends.copied" });
          }}
        >
          <CopyIcon />
        </ShareButton>
        <ShareButton
          label="WhatsApp"
          color="#22a55a"
          href={`https://wa.me/?text=${encoded}`}
        >
          <WhatsAppIcon />
        </ShareButton>
        <ShareButton
          label="Instagram"
          color="#d6408a"
          onClick={() =>
            copyThenOpen("Instagram", "https://www.instagram.com/direct/inbox/")
          }
        >
          <InstagramIcon />
        </ShareButton>
        <ShareButton
          label="Discord"
          color="#5865f2"
          onClick={() =>
            copyThenOpen("Discord", "https://discord.com/channels/@me")
          }
        >
          <DiscordIcon />
        </ShareButton>
        <ShareButton
          label="Telegram"
          color="#2c9fd8"
          href={`https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent(text)}`}
        >
          <TelegramIcon />
        </ShareButton>
        <ShareButton label="SMS" color="#4fc46a" href={`sms:?&body=${encoded}`}>
          <MessageIcon />
        </ShareButton>
        <ShareButton
          label="Email"
          color="#f0781c"
          href={`mailto:?subject=${encodeURIComponent("JINX!")}&body=${encoded}`}
        >
          <MailIcon />
        </ShareButton>
        {/* On phones this opens the built-in share sheet, with every app. */}
        {canShare && (
          <ShareButton
            label={<T k="friends.more" />}
            color="#43148a"
            onClick={() => navigator.share({ text, url: link }).catch(() => {})}
          >
            <ShareIcon />
          </ShareButton>
        )}
      </div>
      <p className="notice mt-4 min-h-6" aria-live="polite">
        {note && <T k={note.key} values={{ app: note.app ?? "" }} />}
      </p>
    </>
  );
}
