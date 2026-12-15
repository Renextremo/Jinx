import { notFound } from "next/navigation";
import LayoutEditor from "./LayoutEditor";

/*
 * The page at "/dev/match-layout": the match screen layout editor.
 * Only while developing (npm run dev); in the finished game it is a
 * "page not found". The editor itself is in LayoutEditor.tsx.
 */
export const metadata = { title: "Match layout editor" };

export default function MatchLayoutPage() {
  if (process.env.NODE_ENV !== "development") notFound();
  return <LayoutEditor />;
}
