"use client";

import { useEffect, useState } from "react";
import { useLocale } from "@/i18n/LanguageContext";

/** Bouton "remonter en haut", visible après défilement — demande explicite de l'utilisatrice. */
export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const { t } = useLocale();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <button
      type="button"
      onClick={() =>
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" })
      }
      aria-label={t("backtotop.aria")}
      className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-bellamauve-500 text-lg text-white shadow-lg hover:bg-bellamauve-600"
    >
      ↑
    </button>
  );
}
