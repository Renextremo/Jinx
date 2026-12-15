"use client";

import { findFrame } from "../lib/catalog";
import type { Look } from "../lib/catalog";
import AvatarFrame from "./AvatarFrame";
import Frog from "./Frog";

/*
 * ProfilePicture
 * --------------
 * The round picture shown on profiles and name tags: always the player's
 * own frog, zoomed in on its face, inside the frame they picked.
 *
 *   <ProfilePicture look={player.look} frameId={player.frame} className="size-24" />
 *
 * `detail` is how sharp to paint the frog. The face is shown almost twice
 * as big as the frog is painted, so big pictures need a high detail (1)
 * or they look blurry; tiny name tag pictures are fine with less.
 */
export default function ProfilePicture({
  look,
  frameId,
  className = "",
  detail = 0.6,
}: {
  look: Look;
  frameId?: string;
  className?: string;
  detail?: number;
}) {
  const frame = findFrame(frameId);
  return (
    <span className={`avatar-wrap ${className}`}>
      <span className="avatar avatar-frog" style={{ background: frame.color }}>
        <Frog look={look} detail={detail} />
      </span>
      <AvatarFrame frameId={frame.id} />
    </span>
  );
}
