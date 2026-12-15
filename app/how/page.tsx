import type { Metadata } from "next";
import HowScreen from "../components/HowScreen";
import { ChunkyT } from "../components/T";

/*
 * The page at "/how": the rules, an animated example, and a practice button.
 * The real work is in app/components/HowScreen.tsx.
 */

export const metadata: Metadata = {
  title: "How to play",
};

export default function HowPage() {
  return (
    <main className="page">
      <h1 className="page-title">
        <ChunkyT k="how.title" />
      </h1>
      <HowScreen />
    </main>
  );
}
