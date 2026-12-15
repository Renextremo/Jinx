"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { useRouter } from "next/navigation";
import { callGame, profileOf } from "../lib/game/client";
import type { MessageKey } from "../lib/messages";
import { startLoading, stopLoading } from "../lib/nav";
import { usePlayer } from "../lib/player";
import Frog from "./Frog";
import { HatStarIcon } from "./Icons";
import T, { ChunkyT } from "./T";

/*
 * HowScreen
 * ---------
 * The How to Play page: four steps, a little animated example of a real
 * chain, the ways to play, some tips, and a button to try a practice game.
 *
 * The example is a tiny play: every 1.7 seconds `beat` moves on one step,
 * and the bubbles show whatever that step says.
 */

const STEPS: { title: MessageKey; body: MessageKey }[] = [
  { title: "how.step1Title", body: "how.step1" },
  { title: "how.step2Title", body: "how.step2" },
  { title: "how.step3Title", body: "how.step3" },
  { title: "how.step4Title", body: "how.step4" },
];

/* The example chain, in both languages: ocean/magic -> purple/water -> blue/blue! */
const CHAIN = {
  en: [
    ["ocean", "magic"],
    ["purple", "water"],
    ["blue", "blue"],
  ],
  es: [
    ["océano", "magia"],
    ["morado", "agua"],
    ["azul", "azul"],
  ],
};
const HEAT: (MessageKey | null)[] = [null, "game.warm", null];

/* Each attempt takes two beats: "thinking", then "revealed". */
const BEATS = CHAIN.en.length * 2 + 1;

export default function HowScreen() {
  const save = usePlayer();
  const router = useRouter();
  const language = save.settings.language;
  const [beat, setBeat] = useState(0);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const timer = setInterval(
      () => setBeat((value) => (value + 1) % BEATS),
      1700,
    );
    return () => clearInterval(timer);
  }, []);

  const attempt = Math.min(Math.floor(beat / 2), CHAIN.en.length - 1);
  const revealed = beat % 2 === 1 || beat === BEATS - 1;
  const words = CHAIN[language][attempt];
  const jinx = revealed && attempt === CHAIN.en.length - 1;
  const previous = attempt > 0 ? CHAIN[language][attempt - 1] : null;

  async function practice() {
    setBusy(true);
    startLoading();
    try {
      const answer = await callGame({
        type: "practice",
        profile: profileOf(save),
      });
      router.push(`/room/${answer.code}`);
    } catch {
      stopLoading();
    } finally {
      // Next.js keeps this page around when you leave it. Turn the button
      // back on, or it would still be disabled when you come back.
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      {/* ---- The four steps ---- */}
      <ol className="how-steps">
        {STEPS.map((step, index) => (
          <li
            key={step.title}
            className="panel how-step"
            style={{ "--delay": `${index * 0.1}s` } as CSSProperties}
          >
            <span className="how-number">{index + 1}</span>
            <h2 className="panel-title !mb-1">
              <T k={step.title} />
            </h2>
            <p className="hint !text-base">
              <T k={step.body} />
            </p>
          </li>
        ))}
      </ol>

      {/* ---- The example ---- */}
      <section className="panel">
        <h2 className="panel-title text-center">
          <T k="how.example" />
        </h2>
        <p className="prompt mb-3 text-center" aria-live="polite">
          {previous ? (
            <>
              <T k="game.connect" /> <b>{previous[0]}</b> <T k="game.and" />{" "}
              <b>{previous[1]}</b>
            </>
          ) : (
            <T k="game.firstWord" />
          )}
        </p>
        <div className="how-demo">
          {[0, 1].map((side) => (
            <div key={side} className={`actor ${jinx ? "is-jump" : ""}`}>
              <div
                key={`${beat}-${side}`}
                className={`bubble ${revealed ? "is-reveal" : ""} ${jinx ? "is-match" : ""}`}
              >
                {revealed ? (
                  <span className="bubble-word">{words[side]}</span>
                ) : (
                  <>
                    <span className="bubble-label">
                      <T k="game.thinking" />
                    </span>
                    <span className="dots" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                  </>
                )}
              </div>
              <span className="actor-frog block w-32 sm:w-40">
                <span className={side === 0 ? "actor-flip" : "block"}>
                  <Frog look={save.look} detail={0.4} className="w-full" />
                </span>
              </span>
            </div>
          ))}
          <div className="how-demo-middle">
            {revealed && HEAT[attempt] && (
              <span key={beat} className="heat heat-1">
                <T k={HEAT[attempt]!} />
              </span>
            )}
            {jinx && <span className="how-jinx">JINX!</span>}
          </div>
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        {/* ---- Ways to play ---- */}
        <section className="panel">
          <h2 className="panel-title">
            <T k="how.modes" />
          </h2>
          <ul className="rule-list">
            {(["how.duo", "how.tournament", "how.ranked"] as MessageKey[]).map(
              (key) => (
                <li key={key}>
                  <HatStarIcon />
                  <span>
                    <T k={key} />
                  </span>
                </li>
              ),
            )}
          </ul>
        </section>

        {/* ---- Tips ---- */}
        <section className="panel">
          <h2 className="panel-title">
            <T k="how.tips" />
          </h2>
          <ul className="rule-list">
            {(["how.tip1", "how.tip2", "how.tip3"] as MessageKey[]).map(
              (key) => (
                <li key={key}>
                  <HatStarIcon />
                  <span>
                    <T k={key} />
                  </span>
                </li>
              ),
            )}
          </ul>
        </section>
      </div>

      <div className="flex justify-center">
        <button
          type="button"
          className="push push-xl push-idle"
          onClick={practice}
          disabled={busy}
        >
          <span className="push-cap">
            <ChunkyT k="how.tryIt" />
          </span>
        </button>
      </div>
    </div>
  );
}
