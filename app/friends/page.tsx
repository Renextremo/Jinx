import { Suspense } from "react";
import type { Metadata } from "next";
import FriendsScreen from "../components/FriendsScreen";
import { ChunkyT } from "../components/T";

/*
 * The page at "/friends".
 * Send your invite link, add friends, and see your friend list.
 *
 * This file is only the frame: the title, and the screen inside it. The
 * real work is in app/components/FriendsScreen.tsx.
 */

export const metadata: Metadata = {
  title: "Friends",
};

export default function FriendsPage() {
  return (
    <main className="page">
      <h1 className="page-title">
        <ChunkyT k="friends.title" />
      </h1>
      {/* FriendsScreen reads the "?add=..." part of the address. That part
          is only known in the browser, so Next.js asks for a <Suspense>
          around it: the empty box shows for the instant before it is ready. */}
      <Suspense fallback={<div className="panel min-h-96" aria-busy="true" />}>
        <FriendsScreen />
      </Suspense>
    </main>
  );
}
