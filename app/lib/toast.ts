"use client";

import type { Text } from "./catalog";

/*
 * toast.ts
 * --------
 * Little pop-up notices ("toasts") that slide in at the top of the screen,
 * like "Achievement unlocked!" or "+50 Flies". Any code can send one:
 *
 *   toast({ title: { en: "Hi", es: "Hola" }, flies: 50 });
 *
 * The <Toaster /> component (in the layout) listens and shows them.
 */

export type Toast = {
  id: number;
  title: Text;
  body?: Text;
  flies?: number;
  icon?: "trophy" | "gift" | "mission" | "star" | "fly";
};

type Listener = (toast: Toast) => void;
const listeners = new Set<Listener>();
let nextId = 1;

export function toast(details: Omit<Toast, "id">) {
  const message = { ...details, id: nextId++ };
  // Sent a moment later, so it never interrupts React while it is drawing.
  setTimeout(() => listeners.forEach((listener) => listener(message)), 0);
}

export function onToast(listener: Listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
