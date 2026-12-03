import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";

export function Header() {
  return (
    <header className="bg-starfield border-b border-bellamauve-300">
      <div className="mx-auto max-w-3xl px-4 py-10 text-center">
        <Link href="/">
          <h1 className="font-display text-4xl font-semibold tracking-wide text-bellamauve-600 drop-shadow-sm">
            {SITE_CONFIG.title}
          </h1>
        </Link>
        <p className="mt-2 text-sm text-bellamauve-500">{SITE_CONFIG.tagline}</p>
      </div>
    </header>
  );
}
