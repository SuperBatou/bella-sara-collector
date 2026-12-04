"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ALL_CARDS, type CardReference } from "@/data/cards";
import { SETS, setsInChronologicalOrder, formatDateLabel } from "@/data/sets";
import { isCardOwned } from "@/lib/ownership";
import { CardTile } from "@/components/CardTile";
import { useLocale } from "@/i18n/LanguageContext";

type SortMode = "chronological" | "alphabetical";

/**
 * "Ma collection" — toutes les cartes marquées possédées, groupées par
 * série, triables chronologiquement (comme l'accueil) ou alphabétiquement.
 * Démo locale uniquement (localStorage), comme le reste de la possession.
 */
export default function CollectionPage() {
  const { t, locale } = useLocale();
  const [hydrated, setHydrated] = useState(false);
  const [sortMode, setSortMode] = useState<SortMode>("chronological");
  const [ownedBySet, setOwnedBySet] = useState<Record<string, CardReference[]>>({});

  useEffect(() => {
    const grouped: Record<string, CardReference[]> = {};
    for (const card of ALL_CARDS) {
      if (isCardOwned(card.setSlug, card.numberRaw)) {
        (grouped[card.setSlug] ??= []).push(card);
      }
    }
    setOwnedBySet(grouped);
    setHydrated(true);
  }, []);

  const orderedSets = useMemo(() => {
    const withOwned = SETS.filter((s) => (ownedBySet[s.slug]?.length ?? 0) > 0);
    if (sortMode === "alphabetical") {
      return [...withOwned].sort((a, b) => a.name.localeCompare(b.name, locale));
    }
    const chronoSlugs = setsInChronologicalOrder().map((s) => s.slug);
    return [...withOwned].sort(
      (a, b) => chronoSlugs.indexOf(a.slug) - chronoSlugs.indexOf(b.slug)
    );
  }, [ownedBySet, sortMode, locale]);

  const total = useMemo(
    () => Object.values(ownedBySet).reduce((sum, cards) => sum + cards.length, 0),
    [ownedBySet]
  );

  return (
    <main>
      <div className="mx-4 mt-4 rounded-2xl border border-bellamauve-300 bg-white/70 px-4 py-6 backdrop-blur-sm sm:px-6">
        <div className="mx-auto max-w-3xl">
          <Link href="/" className="text-sm text-bellamauve-500 underline">
            {t("collection.backHome")}
          </Link>
          <h1 className="font-display mt-2 text-3xl text-bellamauve-700">
            {t("collection.title")}
          </h1>
          <p className="mt-1 text-sm text-bellamauve-600">
            {hydrated ? t("collection.count", { count: total }) : t("common.loading")}
          </p>
        </div>
      </div>

      <section className="mx-auto max-w-3xl px-4 py-8">
        <div className="mb-6 flex items-center gap-2 text-sm text-bellamauve-600">
          <span>{t("collection.sortBy")}</span>
          <button
            type="button"
            onClick={() => setSortMode("chronological")}
            className={`rounded-full border px-3 py-1 text-xs transition ${
              sortMode === "chronological"
                ? "border-bellamauve-600 bg-bellamauve-600 text-white"
                : "border-bellamauve-300 text-bellamauve-600 hover:bg-bellamauve-300/30"
            }`}
          >
            {t("collection.chronological")}
          </button>
          <button
            type="button"
            onClick={() => setSortMode("alphabetical")}
            className={`rounded-full border px-3 py-1 text-xs transition ${
              sortMode === "alphabetical"
                ? "border-bellamauve-600 bg-bellamauve-600 text-white"
                : "border-bellamauve-300 text-bellamauve-600 hover:bg-bellamauve-300/30"
            }`}
          >
            {t("collection.alphabetical")}
          </button>
        </div>

        {hydrated && orderedSets.length === 0 && (
          <p className="rounded-xl border border-bellamauve-300 bg-white/70 p-6 text-sm text-bellamauve-600">
            {t("collection.empty")}
          </p>
        )}

        <div className="flex flex-col gap-8">
          {orderedSets.map((set) => {
            const cards = ownedBySet[set.slug] ?? [];
            return (
              <div key={set.slug}>
                <div className="mb-3 flex items-baseline justify-between">
                  <Link
                    href={`/series/${set.slug}`}
                    className="font-medium text-bellamauve-700 underline"
                  >
                    {set.name}
                  </Link>
                  <span className="text-xs text-bellamauve-500">
                    {formatDateLabel(set, locale)} ·{" "}
                    {t("collection.ownedCount", { count: cards.length })}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {cards.map((card) => (
                    <CardTile
                      key={`${card.numberRaw}-${card.name}`}
                      card={card}
                      seriesDateLabel={formatDateLabel(set, locale)}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
