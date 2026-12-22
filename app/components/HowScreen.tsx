"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import type { MessageKey } from "../lib/messages";
import { usePlayer } from "../lib/player";
import Frog from "./Frog";
import { HatStarIcon } from "./Icons";
import T from "./T";

/*
 * HowScreen
 * ---------
 * The How to Play page: four steps, a little animated example of a real
 * chain, and the rules.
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

/* The example chain, in both languages: ocean/space -> star/star! */
const CHAIN = {
  en: [
    ["ocean", "space"],
    ["star", "star"],
  ],
  es: [
    ["océano", "espacio"],
    ["estrella", "estrella"],
  ],
};
const HEAT: (MessageKey | null)[] = [null, null];

/* Each attempt takes two beats: "thinking", then "revealed". */
const BEATS = CHAIN.en.length * 2 + 1;

export default function HowScreen() {
  const save = usePlayer();
  const language = save.settings.language;
  const [beat, setBeat] = useState(0);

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

      {/* ---- Rules ---- */}
      <section className="panel mx-auto w-full max-w-2xl">
        <h2 className="panel-title text-center">
          <T k="how.tips" />
        </h2>
        <ul className="rule-list">
          {(
            [
              "how.tip1",
              "how.tip3",
              "how.tip4",
              "how.tip5",
              "how.tip6",
            ] as MessageKey[]
          ).map((key) => (
            <li key={key}>
              <HatStarIcon />
              <span>
                <T k={key} />
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
