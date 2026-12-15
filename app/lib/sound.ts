"use client";

/*
 * sound.ts
 * --------
 * Sound effects, made on the spot by the browser's built-in synthesizer
 * (the Web Audio API). There are no sound files to download: each effect is
 * a short recipe of tones, like "a quick rising beep".
 *
 *   playSound("jinx");
 *
 * Sounds only play after the player has clicked or tapped once (browsers
 * block sound before that), and never when Sound effects is off in Settings.
 */

export type SoundName =
  | "click"
  | "lock"
  | "reveal"
  | "jinx"
  | "miss"
  | "tick"
  | "win"
  | "lose"
  | "coin"
  | "pop"
  | "error"
  | "start"
  | "countdown"
  | "countdownLast";

let context: AudioContext | null = null;
let master: GainNode | null = null;
let enabled = true;

/* Settings call this to turn sound on or off. */
export function setSoundEnabled(on: boolean) {
  enabled = on;
  if (!on) stopAmbience(); // the pond goes quiet too
}

/* Starting the browser's audio system can take a moment (over 100 ms on
   some computers). Doing that in the middle of a click made the very first
   button press feel stuck, so it is done ahead of time, while the page is
   idle. The browser keeps it paused until the player first clicks.      */
function createContext() {
  if (context || typeof window === "undefined") return;
  const Context =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Context) return;
  context = new Context();
  master = context.createGain();
  master.gain.value = 0.28; // overall volume
  master.connect(context.destination);
}

if (typeof window !== "undefined") {
  const idle =
    window.requestIdleCallback ?? ((run: () => void) => setTimeout(run, 1500));
  idle(createContext, { timeout: 4000 });
}

function audio() {
  if (!enabled || typeof window === "undefined") return null;
  if (!context) createContext();
  if (!context) return null;
  if (context.state === "suspended") context.resume().catch(() => {});
  return context;
}

/* One tone: a note that starts at `from` hertz, slides to `to`, and fades out. */
function tone(
  ctx: AudioContext,
  {
    from,
    to = from,
    start = 0,
    length = 0.12,
    type = "sine",
    volume = 1,
  }: {
    from: number;
    to?: number;
    start?: number;
    length?: number;
    type?: OscillatorType;
    volume?: number;
  },
) {
  const time = ctx.currentTime + start;
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(from, time);
  oscillator.frequency.exponentialRampToValueAtTime(
    Math.max(to, 1),
    time + length,
  );
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.exponentialRampToValueAtTime(volume, time + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + length);
  oscillator.connect(gain).connect(master!);
  oscillator.start(time);
  oscillator.stop(time + length + 0.02);
}

/* Musical notes, so recipes read like tunes. */
const NOTE = {
  C5: 523,
  D5: 587,
  E5: 659,
  F5: 698,
  G5: 784,
  A5: 880,
  B5: 988,
  C6: 1047,
  E6: 1319,
  G6: 1568,
};

const RECIPES: Record<SoundName, (ctx: AudioContext) => void> = {
  click: (ctx) =>
    tone(ctx, {
      from: 520,
      to: 380,
      length: 0.07,
      type: "triangle",
      volume: 0.5,
    }),
  pop: (ctx) =>
    tone(ctx, { from: 300, to: 900, length: 0.09, type: "sine", volume: 0.6 }),
  lock: (ctx) => {
    tone(ctx, {
      from: 440,
      to: 660,
      length: 0.08,
      type: "triangle",
      volume: 0.6,
    });
    tone(ctx, {
      from: 880,
      start: 0.07,
      length: 0.12,
      type: "sine",
      volume: 0.4,
    });
  },
  reveal: (ctx) =>
    tone(ctx, {
      from: 200,
      to: 700,
      length: 0.32,
      type: "sawtooth",
      volume: 0.18,
    }),
  miss: (ctx) => {
    tone(ctx, {
      from: 330,
      to: 250,
      length: 0.16,
      type: "triangle",
      volume: 0.5,
    });
    tone(ctx, {
      from: 250,
      to: 180,
      start: 0.14,
      length: 0.2,
      type: "triangle",
      volume: 0.45,
    });
  },
  jinx: (ctx) => {
    [NOTE.C5, NOTE.E5, NOTE.G5, NOTE.C6, NOTE.E6].forEach((note, i) =>
      tone(ctx, {
        from: note,
        start: i * 0.07,
        length: 0.22,
        type: "square",
        volume: 0.22,
      }),
    );
    tone(ctx, {
      from: NOTE.G6,
      start: 0.36,
      length: 0.5,
      type: "triangle",
      volume: 0.35,
    });
  },
  tick: (ctx) =>
    tone(ctx, { from: 1200, length: 0.04, type: "square", volume: 0.18 }),
  // The countdown before a round: a round "boop" for each number...
  countdown: (ctx) => {
    tone(ctx, { from: NOTE.E5, length: 0.16, type: "triangle", volume: 0.5 });
    tone(ctx, { from: 160, to: 90, length: 0.12, type: "sine", volume: 0.35 });
  },
  // ...and a higher one on the last number, just before "go".
  countdownLast: (ctx) => {
    tone(ctx, { from: NOTE.A5, length: 0.2, type: "triangle", volume: 0.55 });
    tone(ctx, { from: 180, to: 100, length: 0.14, type: "sine", volume: 0.4 });
  },
  start: (ctx) => {
    tone(ctx, { from: NOTE.G5, length: 0.12, type: "triangle", volume: 0.5 });
    tone(ctx, {
      from: NOTE.C6,
      start: 0.12,
      length: 0.25,
      type: "triangle",
      volume: 0.5,
    });
  },
  coin: (ctx) => {
    tone(ctx, { from: NOTE.B5, length: 0.08, type: "square", volume: 0.25 });
    tone(ctx, {
      from: NOTE.E6,
      start: 0.08,
      length: 0.3,
      type: "square",
      volume: 0.25,
    });
  },
  win: (ctx) => {
    [NOTE.C5, NOTE.E5, NOTE.G5, NOTE.C6, NOTE.G5, NOTE.C6].forEach((note, i) =>
      tone(ctx, {
        from: note,
        start: i * 0.13,
        length: 0.26,
        type: "triangle",
        volume: 0.45,
      }),
    );
  },
  lose: (ctx) => {
    [NOTE.G5, NOTE.F5, NOTE.D5, NOTE.C5].forEach((note, i) =>
      tone(ctx, {
        from: note,
        start: i * 0.16,
        length: 0.3,
        type: "triangle",
        volume: 0.4,
      }),
    );
  },
  error: (ctx) =>
    tone(ctx, {
      from: 180,
      to: 140,
      length: 0.18,
      type: "square",
      volume: 0.25,
    }),
};

export function playSound(name: SoundName) {
  const ctx = audio();
  if (!ctx || !master) return;
  try {
    RECIPES[name](ctx);
  } catch {
    // Sound is a bonus. If it fails, the game carries on silently.
  }
}

/* ---- The pond at night: water and crickets ------------------------------------
 *
 * A calm background sound for the Casual and Ranked screens, made from
 * scratch like the effects above:
 *
 *   water     soft "brown" noise (a deep, rushing hiss) passed through a
 *             filter that keeps only the low part, slowly swelling and
 *             fading like lapping water, plus a gentle trickle on top
 *   plips     now and then a little drop in the water
 *   crickets  three crickets at different pitches and spots (left, right),
 *             each chirping its own little three-pulse "chirr" every second
 *             or so
 *
 * startAmbience() fades it in, stopAmbience() fades it out. It respects the
 * Sound effects switch in Settings.
 */
let ambience: {
  gain: GainNode;
  sources: AudioScheduledSourceNode[];
  timers: ReturnType<typeof setTimeout>[];
} | null = null;

function noiseBuffer(ctx: AudioContext, seconds: number, brown: boolean) {
  const buffer = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < data.length; i++) {
    const white = Math.random() * 2 - 1;
    if (brown) {
      // Each step wanders a little from the last: a deep, soft rumble.
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.5;
    } else {
      data[i] = white;
    }
  }
  return buffer;
}

export function startAmbience() {
  const ctx = audio();
  if (!ctx || !master || ambience) return;
  try {
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(1, ctx.currentTime + 2.5);
    gain.connect(master);
    const sources: AudioScheduledSourceNode[] = [];
    const timers: ReturnType<typeof setTimeout>[] = [];

    // Water: low rumble that swells and fades.
    const water = ctx.createBufferSource();
    water.buffer = noiseBuffer(ctx, 4, true);
    water.loop = true;
    const low = ctx.createBiquadFilter();
    low.type = "lowpass";
    low.frequency.value = 480;
    const waterGain = ctx.createGain();
    waterGain.gain.value = 0.16;
    const swell = ctx.createOscillator();
    swell.frequency.value = 0.12; // one slow wave every ~8 seconds
    const swellDepth = ctx.createGain();
    swellDepth.gain.value = 0.07;
    swell.connect(swellDepth).connect(waterGain.gain);
    water.connect(low).connect(waterGain).connect(gain);

    // A soft trickle on top of it.
    const trickle = ctx.createBufferSource();
    trickle.buffer = noiseBuffer(ctx, 3, false);
    trickle.loop = true;
    const band = ctx.createBiquadFilter();
    band.type = "bandpass";
    band.frequency.value = 1500;
    band.Q.value = 0.8;
    const trickleGain = ctx.createGain();
    trickleGain.gain.value = 0.012;
    const flutter = ctx.createOscillator();
    flutter.frequency.value = 0.31;
    const flutterDepth = ctx.createGain();
    flutterDepth.gain.value = 0.008;
    flutter.connect(flutterDepth).connect(trickleGain.gain);
    trickle.connect(band).connect(trickleGain).connect(gain);

    for (const source of [water, trickle, swell, flutter]) {
      source.start();
      sources.push(source);
    }

    // Crickets: each chirps "chirr-chirr-chirr" at its own pace.
    const cricket = (pitch: number, pan: number, volume: number) => {
      const chirp = () => {
        if (!ambience) return;
        const panner = ctx.createStereoPanner();
        panner.pan.value = pan;
        panner.connect(gain);
        const start = ctx.currentTime + 0.02;
        for (let pulse = 0; pulse < 3; pulse++) {
          const time = start + pulse * 0.055;
          const osc = ctx.createOscillator();
          const env = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(pitch, time);
          env.gain.setValueAtTime(0.0001, time);
          env.gain.exponentialRampToValueAtTime(volume, time + 0.006);
          env.gain.exponentialRampToValueAtTime(0.0001, time + 0.035);
          osc.connect(env).connect(panner);
          osc.start(time);
          osc.stop(time + 0.05);
        }
        timers.push(setTimeout(chirp, 700 + Math.random() * 900));
      };
      timers.push(setTimeout(chirp, Math.random() * 1500));
    };
    cricket(4350, -0.6, 0.028);
    cricket(4800, 0.55, 0.02);
    cricket(5200, 0.1, 0.012);

    // A little drop in the water now and then.
    const plip = () => {
      if (!ambience) return;
      const time = ctx.currentTime + 0.02;
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(900, time);
      osc.frequency.exponentialRampToValueAtTime(320, time + 0.12);
      env.gain.setValueAtTime(0.0001, time);
      env.gain.exponentialRampToValueAtTime(0.05, time + 0.01);
      env.gain.exponentialRampToValueAtTime(0.0001, time + 0.16);
      osc.connect(env).connect(gain);
      osc.start(time);
      osc.stop(time + 0.2);
      timers.push(setTimeout(plip, 3500 + Math.random() * 6000));
    };
    timers.push(setTimeout(plip, 2500));

    ambience = { gain, sources, timers };
  } catch {
    // Sound is a bonus. If it fails, the pond is just quiet.
  }
}

export function stopAmbience() {
  if (!ambience || !context) return;
  const { gain, sources, timers } = ambience;
  ambience = null;
  for (const timer of timers) clearTimeout(timer);
  const now = context.currentTime;
  gain.gain.cancelScheduledValues(now);
  gain.gain.setValueAtTime(Math.max(gain.gain.value, 0.0001), now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);
  for (const source of sources) {
    try {
      source.stop(now + 0.85);
    } catch {
      // already stopped
    }
  }
  setTimeout(() => gain.disconnect(), 1000);
}
