import { Suspense } from "react";
import type { Metadata } from "next";
import RoomScreen from "../../components/game/RoomScreen";
import NameGate from "../../components/NameGate";

/*
 * The page at "/room/CODE", where a game is played.
 *
 * The room code is part of the address, so Next.js only knows it when
 * someone actually opens the page. That is why it is read inside
 * <Suspense>: the fallback shows for the instant before the code is known.
 * The real work is in app/components/game/RoomScreen.tsx.
 */

export const metadata: Metadata = {
  title: "Room",
};

export default function RoomPage({ params }: PageProps<"/room/[code]">) {
  return (
    <Suspense fallback={<div className="page" aria-busy="true" />}>
      {params.then(({ code }) => (
        // Pick a name before meeting anyone (only asked the first time).
        <NameGate>
          <RoomScreen code={code} />
        </NameGate>
      ))}
    </Suspense>
  );
}
