import Link from "next/link";
import Frog from "./components/Frog";
import T, { ChunkyT } from "./components/T";
import { DEFAULT_LOOK } from "./lib/catalog";

/*
 * not-found.tsx
 * -------------
 * Shown for any address that does not exist, like /pond.
 */
export default function NotFound() {
  return (
    <main className="page flex flex-col items-center gap-5 text-center">
      <h1 className="page-title !mb-0">
        <ChunkyT text={{ en: "404", es: "404" }} />
      </h1>
      <div className="w-40 -rotate-6">
        <Frog look={DEFAULT_LOOK} className="w-full" />
      </div>
      <p className="setting-name">
        <T text={{ en: "This lily pad is empty.", es: "Este nenúfar está vacío." }} />
      </p>
      <Link href="/" className="push push-sm">
        <span className="push-cap !px-8 !text-xl">
          <ChunkyT text={{ en: "HOP HOME", es: "VOLVER" }} />
        </span>
      </Link>
    </main>
  );
}
