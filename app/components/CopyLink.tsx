"use client";

import { useState } from "react";
import { CopyIcon } from "./Icons";
import T from "./T";

/*
 * CopyLink
 * --------
 * A button that copies an invite link, and says "Copied!" for a moment.
 * Used next to the friend code (Friends page) and the room code (lobby).
 *
 *   <CopyLink link="https://..." className="btn-small" />
 */
export default function CopyLink({
  link,
  className = "",
}: {
  link: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className={`btn ${className}`}
      aria-live="polite"
      onClick={async () => {
        if (!(await copyText(link))) return;
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      }}
    >
      <CopyIcon /> <T k={copied ? "friends.copied" : "friends.copy"} />
    </button>
  );
}

/* Copies text so it can be pasted somewhere else. */
async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Browsers only allow the line above on https and localhost. On a home
    // network address (http://10.0.0...), copy from a hidden text box.
    const box = document.createElement("textarea");
    box.value = text;
    box.style.cssText = "position:fixed;top:0;opacity:0";
    document.body.append(box);
    box.select();
    const worked = document.execCommand("copy");
    box.remove();
    return worked;
  }
}
