"use client";

import { useEffect, useRef, useState } from "react";
import type { RoomAction } from "../../lib/game/client";
import type { RoomView } from "../../lib/game/types";
import type { MessageKey } from "../../lib/messages";
import { useText } from "../../lib/player";
import { playSound } from "../../lib/sound";
import { SendIcon } from "../Icons";
import T from "../T";
import { usePlayer } from "../../lib/player";
import { FrogFace, findPlayer } from "./shared";

/*
 * ChatPanel
 * ---------
 * Room chat, for the lobby and the results screen. (It is switched off
 * during rounds, so nobody can tell their teammate the word.)
 *
 * The server keeps the last 40 lines and cleans out rude words.
 */
export default function ChatPanel({
  view,
  act,
  className = "",
}: {
  view: RoomView;
  act: (action: RoomAction) => Promise<string | null>;
  className?: string;
}) {
  const blocked = usePlayer().blocked;
  const t = useText();
  const [text, setText] = useState("");
  const [problem, setProblem] = useState<string | null>(null);
  const list = useRef<HTMLOListElement>(null);

  // Scroll to the newest line, and blip when someone else talks.
  const lastId = view.chat[view.chat.length - 1]?.id ?? 0;
  const lastFrom = view.chat[view.chat.length - 1]?.playerId;
  useEffect(() => {
    list.current?.scrollTo({
      top: list.current.scrollHeight,
      behavior: "smooth",
    });
    if (lastId && lastFrom !== view.you) playSound("pop");
    // Only when a new line arrives.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lastId]);

  async function send(event: React.FormEvent) {
    event.preventDefault();
    if (!text.trim()) return;
    const error = await act({ type: "chat", text });
    if (error) setProblem(error);
    else setText("");
  }

  return (
    <section className={`panel flex flex-col gap-3 ${className}`}>
      <h2 className="panel-title !mb-0">
        <T k="chat.title" />
      </h2>
      <ol ref={list} className="chat-list" aria-live="polite">
        {view.chat.length === 0 && (
          <li className="hint">
            <T k="chat.empty" />
          </li>
        )}
        {view.chat.map((line) => {
          const author = findPlayer(view, line.playerId);
          // Players you blocked: their messages are not shown.
          const code = author?.card?.friendCode;
          if (code && blocked.some((entry) => entry.code === code)) return null;
          const mine = line.playerId === view.you;
          return (
            <li key={line.id} className={`chat-line ${mine ? "is-mine" : ""}`}>
              {author && <FrogFace look={author.look} className="size-8" />}
              <span className="min-w-0">
                <span className="chat-name">{author?.name ?? "?"}</span>
                <span className="chat-text">{line.text}</span>
              </span>
            </li>
          );
        })}
      </ol>
      <form className="flex gap-2" onSubmit={send}>
        <input
          className="field min-w-0 flex-1"
          value={text}
          maxLength={120}
          placeholder={t("chat.placeholder")}
          aria-label={t("chat.placeholder")}
          autoComplete="off"
          onChange={(event) => {
            setText(event.target.value);
            setProblem(null);
          }}
        />
        <button type="submit" className="btn" aria-label={t("chat.send")}>
          <SendIcon />
        </button>
      </form>
      {problem && (
        <p className="notice" role="alert">
          <T k={problem as MessageKey} />
        </p>
      )}
    </section>
  );
}
