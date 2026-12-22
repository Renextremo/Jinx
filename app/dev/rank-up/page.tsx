import { Suspense } from "react";
import { notFound } from "next/navigation";
import RankUpPreview from "./RankUpPreview";

/*
 * The page at "/dev/rank-up": watch the rank-up animation for every rank.
 * Only while developing (npm run dev); in the finished game it is a
 * "page not found".
 */
export const metadata = { title: "Rank up preview" };

export default function RankUpPage() {
  if (process.env.NODE_ENV !== "development") notFound();
  // The preview reads ?slow= from the address, which needs a Suspense edge.
  return (
    <Suspense>
      <RankUpPreview />
    </Suspense>
  );
}
