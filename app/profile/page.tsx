import type { Metadata } from "next";
import ProfileScreen from "../components/ProfileScreen";
import { ChunkyT } from "../components/T";

/*
 * The page at "/profile".
 * Your card, your frog, and the banners and pictures you have unlocked.
 *
 * This file is only the frame: the title, and the screen inside it. The
 * real work is in app/components/ProfileScreen.tsx.
 */

export const metadata: Metadata = {
  title: "Profile",
};

export default function ProfilePage() {
  return (
    <main className="page">
      <h1 className="page-title">
        <ChunkyT k="profile.title" />
      </h1>
      <ProfileScreen />
    </main>
  );
}
