"use client"; // error pages must run in the browser

import { useEffect } from "react";
import Link from "next/link";
import T, { ChunkyT } from "./components/T";

/*
 * error.tsx
 * ---------
 * If something on a page breaks, this friendly screen replaces it instead
 * of a blank page. "Try again" asks Next.js to rebuild the page.
 *
 * While developing (npm run dev), it also shows what went wrong in small
 * print, so the problem can be found and fixed. Players never see that.
 */
export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error("JINX! page error:", error);
  }, [error]);
  const details =
    process.env.NODE_ENV === "development" && error instanceof Error
      ? [error.message, ...(error.stack ?? "").split("\n").slice(1, 4)].join(
          "\n",
        )
      : null;
  return (
    <main className="page flex flex-col items-center gap-5 text-center">
      <h1 className="page-title !mb-0">
        <ChunkyT text={{ en: "UH-OH!", es: "¡OH, NO!" }} />
      </h1>
      <p className="setting-name">
        <T text={{ en: "A frog tripped over the code.", es: "Una rana tropezó con el código." }} />
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <button type="button" className="btn btn-yellow" onClick={() => retry()}>
          <T text={{ en: "Try again", es: "Reintentar" }} />
        </button>
        <Link href="/" className="btn btn-dark">
          <T text={{ en: "Home", es: "Inicio" }} />
        </Link>
      </div>
      {details && <pre className="error-details">{details}</pre>}
    </main>
  );
}
