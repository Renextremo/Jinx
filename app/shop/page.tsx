import type { Metadata } from "next";
import ShopScreen from "../components/ShopScreen";
import { ChunkyT } from "../components/T";

/*
 * The page at "/shop".
 * Where Flies are spent on frog colors, hats and costumes.
 *
 * This file is only the frame: the title, and the screen inside it. The
 * real work is in app/components/ShopScreen.tsx.
 */

export const metadata: Metadata = {
  title: "Shop",
};

export default function ShopPage() {
  return (
    <main className="page">
      <h1 className="page-title">
        <ChunkyT k="shop.title" />
      </h1>
      <ShopScreen />
    </main>
  );
}
