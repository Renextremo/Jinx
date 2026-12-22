"use client";

import { useId } from "react";
import { design } from "./frame-designs";

/*
 * AvatarFrame
 * -----------
 * The decorated ring around a profile picture. Frames are unlocked by
 * reaching a level (see FRAMES in app/lib/catalog.ts). The drawings are in
 * frame-designs.tsx.
 */
export default function AvatarFrame({ frameId }: { frameId?: string }) {
  // Gradient ids must be unique on the page.
  const uid = `af${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg
      className="avatar-frame"
      viewBox="0 0 140 140"
      overflow="visible"
      aria-hidden="true"
    >
      {design(frameId ?? "frame-simple", uid)}
    </svg>
  );
}
