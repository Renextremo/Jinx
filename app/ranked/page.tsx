import type { Metadata } from "next";
import RankedScreen from "../components/game/RankedScreen";
import NameGate from "../components/NameGate";
import { ChunkyT } from "../components/T";

/*
 * The page at "/ranked": your rank, the rules, and matchmaking.
 * The real work is in app/components/game/RankedScreen.tsx.
 */

export const metadata: Metadata = {
  title: "Ranked",
};

export default function RankedPage() {
  return (
    <main className="page ranked-page">
      <h1 className="page-title">
        <ChunkyT k="ranked.title" />
      </h1>
      <NameGate>
        <RankedScreen />
      </NameGate>
    </main>
  );
}
