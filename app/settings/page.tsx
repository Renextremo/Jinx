import type { Metadata } from "next";
import SettingsScreen from "../components/SettingsScreen";
import { ChunkyT } from "../components/T";

/*
 * The page at "/settings".
 * Language, low power mode, colorblind mode and autocorrect.
 *
 * This file is only the frame: the title, and the screen inside it. The
 * real work is in app/components/SettingsScreen.tsx.
 */

export const metadata: Metadata = {
  title: "Settings",
};

export default function SettingsPage() {
  return (
    <main className="page">
      <h1 className="page-title">
        <ChunkyT k="settings.title" />
      </h1>
      <SettingsScreen />
    </main>
  );
}
