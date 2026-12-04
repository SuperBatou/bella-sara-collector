"use client";

import Link from "next/link";
import { useLocale } from "@/i18n/LanguageContext";

/** Pied de page : seul point d'accès aux informations légales (D022). */
export function Footer() {
  const { t } = useLocale();

  return (
    <footer className="px-4 pb-6 pt-4 text-center">
      <Link href="/mentions-legales" className="text-xs text-bellamauve-500 underline">
        {t("footer.legal")}
      </Link>
    </footer>
  );
}
