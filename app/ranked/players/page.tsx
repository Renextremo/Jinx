import type { Metadata } from "next";
import RankedSearch from "../../components/game/RankedSearch";
import NameGate from "../../components/NameGate";
import { ChunkyT } from "../../components/T";

/*
 * The page at "/ranked/players": finding a ranked match against real players.
 * Opening it starts the search. The work is in
 * app/components/game/RankedSearch.tsx.
 */

export const metadata: Metadata = {
  title: "Ranked vs players",
};

export default function RankedPlayersPage() {
  return (
    <main className="page">
      <h1 className="page-title">
        <ChunkyT k="ranked.title" />
      </h1>
      <NameGate>
        <RankedSearch mode="players" />
      </NameGate>
    </main>
  );
}
