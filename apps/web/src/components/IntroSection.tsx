"use client";

import Link from "next/link";
import { useLocale } from "@/i18n/LanguageContext";

/**
 * Espace de présentation avant la liste des séries, avec deux raccourcis
 * (demande explicite du 04/12/2026) : "Ma collection" et "Ma wishlist".
 * Rien d'inventé : les deux pages existent réellement (AGENTS.md règle 11).
 */
export function IntroSection() {
  const { t } = useLocale();

  const shortcuts = [
    {
      href: "/collection",
      icon: "✓",
      title: t("intro.collectionTitle"),
      description: t("intro.collectionDesc"),
    },
    {
      href: "/wishlist",
      icon: "♥",
      title: t("intro.wishlistTitle"),
      description: t("intro.wishlistDesc"),
    },
  ];

  return (
    <section className="mx-auto max-w-3xl px-4 pb-2 pt-8">
      <p className="text-center text-sm text-bellamauve-600">{t("intro.description")}</p>
      <div className="mt-4 grid grid-cols-2 gap-4">
        {shortcuts.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            className="flex h-24 flex-col items-center justify-center gap-1 rounded-xl border border-bellamauve-600 bg-bellamauve-600 text-center transition hover:bg-bellamauve-700"
          >
            <span className="text-xl text-white">{s.icon}</span>
            <span className="text-sm font-medium text-white">{s.title}</span>
            <span className="text-xs text-white/80">{s.description}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
