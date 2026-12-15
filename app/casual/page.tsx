import type { Metadata } from "next";
import CasualScreen from "../components/game/CasualScreen";
import NameGate from "../components/NameGate";
import { ChunkyT } from "../components/T";

/*
 * The page at "/casual": type a room code, host a room, browse open
 * rooms and chat.
 * The real work is in app/components/game/CasualScreen.tsx.
 */

export const metadata: Metadata = {
  title: "Casual",
};

export default function CasualPage() {
  return (
    <main className="page page-wide">
      <h1 className="page-title">
        <ChunkyT k="casual.title" />
      </h1>
      <NameGate>
        <CasualScreen />
      </NameGate>
    </main>
  );
}
