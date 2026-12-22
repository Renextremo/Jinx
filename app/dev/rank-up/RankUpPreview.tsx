"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { RANKS } from "../../lib/catalog";
import RankResult from "../../components/game/RankResult";

/*
 * Pick a rank-up and watch it. Each one ends 30 points into the new rank,
 * having started 40 points short of it. Add ?slow=10 to the address to play
 * the steps ten times slower (the CSS animations stay at normal speed).
 */
export default function RankUpPreview() {
  const [to, setTo] = useState(1); // index of the rank you reach
  const [play, setPlay] = useState(0); // bumped to play again
  const points = RANKS[to].points + 30;
  const slow = Number(useSearchParams().get("slow")) || 1;

  return (
    <main className="mx-auto grid w-full max-w-xl gap-4 p-6">
      <div className="flex flex-wrap gap-2">
        {RANKS.slice(1).map((rank, i) => (
          <button
            key={rank.id}
            type="button"
            className="push push-sm"
            onClick={() => {
              setTo(i + 1);
              setPlay((n) => n + 1);
            }}
          >
            <span className="push-cap">
              {i + 1} → {i + 2}
            </span>
          </button>
        ))}
      </div>
      <RankResult
        key={`${to}-${play}`}
        points={points}
        change={70}
        slow={slow}
      />
    </main>
  );
}
