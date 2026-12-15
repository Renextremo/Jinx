"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import type { MessageKey } from "../lib/messages";
import { player, usePlayer, useReady, useText } from "../lib/player";
import { isOffensive as isRude } from "../lib/profanity";
import Frog from "./Frog";
import { DiceIcon } from "./Icons";
import T, { ChunkyT } from "./T";

/*
 * NameGate
 * --------
 * Wraps anything that puts you in front of other players. If you have not
 * picked a name yet, it asks for one first; once you have, it simply shows
 * what is inside.
 *
 *   <NameGate>
 *     <CasualScreen />
 *   </NameGate>
 */

const FIRST = [
  "Sir",
  "Lady",
  "Captain",
  "Little",
  "Grand",
  "Lord",
  "Doctor",
  "Sleepy",
  "Lucky",
  "Fancy",
];
const LAST = [
  "Ribbit",
  "Hopper",
  "Croaks",
  "Lilypad",
  "Puddle",
  "Wartsy",
  "Bogsworth",
  "Fly",
  "Toadly",
  "Moss",
];

function randomName() {
  const pick = (list: string[]) =>
    list[Math.floor(Math.random() * list.length)];
  return `${pick(FIRST)} ${pick(LAST)}`.slice(0, 16);
}

export default function NameGate({ children }: { children: ReactNode }) {
  const save = usePlayer();
  const ready = useReady();
  const t = useText();
  const [name, setName] = useState("");
  const [problem, setProblem] = useState<MessageKey | null>(null);

  if (!ready)
    return <div className="panel mx-auto min-h-72 max-w-md" aria-busy="true" />;
  if (save.name.trim().length >= 2) return <>{children}</>;

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const clean = name.trim().replace(/\s+/g, " ");
    if (clean.length < 2) return setProblem("name.short");
    if (isRude(clean)) return setProblem("name.rude");
    player.setName(clean);
  }

  return (
    <form
      className="panel mx-auto flex max-w-md flex-col items-center gap-4 text-center"
      onSubmit={submit}
    >
      <div className="w-32">
        <Frog look={save.look} detail={0.4} className="w-full" />
      </div>
      <h2 className="panel-title !mb-0">
        <T k="name.title" />
      </h2>
      <p className="hint">
        <T k="name.help" />
      </p>
      <div className="flex w-full gap-2">
        <input
          className="field min-w-0 flex-1 !text-xl"
          value={name}
          maxLength={16}
          autoFocus
          placeholder={t("profile.namePlaceholder")}
          aria-label={t("profile.nameLabel")}
          autoComplete="nickname"
          onChange={(event) => {
            setName(event.target.value);
            setProblem(null);
          }}
        />
        <button
          type="button"
          className="btn btn-dark"
          onClick={() => setName(randomName())}
        >
          <DiceIcon />
          <span className="sr-only">
            <T k="name.random" />
          </span>
        </button>
      </div>
      <p className="notice min-h-6" aria-live="polite">
        {problem && <T k={problem} />}
      </p>
      <button type="submit" className="push push-sm">
        <span className="push-cap !px-8 !text-2xl">
          <ChunkyT k="name.go" />
        </span>
      </button>
    </form>
  );
}
