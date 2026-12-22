"use client";

/*
 * music.ts
 * --------
 * The match music: one song that plays during each round of a match. It
 * starts at full volume right away (no fade in) and fades gently away as
 * the round's timer runs out, or when your match is over.
 *
 *   public/music/match.mp3   the song (swap the file to change the music)
 *
 * The room screen calls startMusic() and stopMusic(). Players can turn the
 * music off, or change its volume, in Settings; that is separate from the
 * sound effects switch.
 *
 * Browsers only allow sound after the player has clicked or tapped. Joining
 * or starting a match always comes after a click, but if the browser still
 * says no, the music tries again on the next click.
 */
const SONG = "/music/match.mp3";
// How long the fade out lasts. The room screen starts it this long before
// a round's timer runs out, so the song is silent right as time hits zero.
export const MUSIC_FADE_OUT_MS = 2500;

let audio: HTMLAudioElement | null = null;
let enabled = true;
let volume = 0.6;
let wanted = false; // a match is on, so the music should be playing
let fade: ReturnType<typeof setInterval> | undefined;

function player() {
  if (typeof window === "undefined") return null;
  if (!audio) {
    audio = new Audio(SONG);
    audio.loop = false; // plays once; when the song ends it stays quiet
    audio.preload = "auto";
    audio.volume = 0;
  }
  return audio;
}

/* Slide the volume to `target` over `ms` milliseconds, then run `done`. */
function fadeTo(target: number, ms: number, done?: () => void) {
  const song = audio;
  if (!song) return;
  clearInterval(fade);
  const start = song.volume;
  const began = Date.now();
  fade = setInterval(() => {
    const t = Math.min(1, (Date.now() - began) / ms);
    song.volume = Math.max(0, Math.min(1, start + (target - start) * t));
    if (t >= 1) {
      clearInterval(fade);
      done?.();
    }
  }, 40);
}

function begin() {
  const song = player();
  if (!song || !wanted || !enabled) return;
  clearInterval(fade);
  song.volume = volume; // straight in at full volume, no fade
  song
    .play()
    .catch(() => {
      // Not allowed yet (no click so far), or the song file is missing.
      // Try again when the player next clicks.
      window.addEventListener("pointerdown", begin, { once: true });
    });
}

/* A match started (or is going on): play the song, if music is on. */
export function startMusic() {
  if (wanted) return;
  wanted = true;
  if (audio?.ended) audio.currentTime = 0; // a new match: song from the top
  begin();
}

/* The match is over, or you left: fade the song out and rewind it. */
export function stopMusic() {
  wanted = false;
  if (!audio) return;
  if (audio.paused) {
    audio.currentTime = 0; // it already ended: just rewind for next time
    return;
  }
  const song = audio;
  fadeTo(0, MUSIC_FADE_OUT_MS, () => {
    if (wanted) return; // a new match started meanwhile
    song.pause();
    song.currentTime = 0;
  });
}

/* Settings: the Music switch. */
export function setMusicEnabled(on: boolean) {
  enabled = on;
  if (!on && audio && !audio.paused) {
    clearInterval(fade);
    audio.pause();
  } else if (on && wanted) {
    begin();
  }
}

/* Settings: the music volume, from 0 to 1. */
export function setMusicVolume(value: number) {
  volume = Math.max(0, Math.min(1, value));
  if (audio && !audio.paused) {
    clearInterval(fade);
    audio.volume = volume;
  }
}
