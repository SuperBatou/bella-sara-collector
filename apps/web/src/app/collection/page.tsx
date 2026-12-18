"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ALL_CARDS, type CardReference } from "@/data/cards";
import { SETS, setsInChronologicalOrder, formatDateLabel, getSetBySlug } from "@/data/sets";
import { isCardOwned, getOwnedLanguages } from "@/lib/ownership";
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
  const [byLanguage, setByLanguage] = useState(false);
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

  /**
   * Regroupement par langue possédée plutôt que par série (case "trier par
   * langue", demande de la porteuse du 18/12/2026, D038) : une carte possédée
   * dans plusieurs langues apparaît dans chacun des groupes concernés. Les
   * cartes possédées sans langue précisée (série sans sélecteur de langue,
   * D026) vont dans un groupe à part, affiché en dernier.
   */
  const UNSPECIFIED_LANGUAGE = "__unspecified__";
  const ownedByLanguage = useMemo(() => {
    if (!byLanguage) return {};
    const grouped: Record<string, CardReference[]> = {};
    for (const cards of Object.values(ownedBySet)) {
      for (const card of cards) {
        const languages = getOwnedLanguages(card.setSlug, card.numberRaw);
        const keys = languages.length > 0 ? languages : [UNSPECIFIED_LANGUAGE];
        for (const key of keys) {
          (grouped[key] ??= []).push(card);
        }
      }
    }
    return grouped;
  }, [byLanguage, ownedBySet]);

  const orderedLanguages = useMemo(() => {
    const keys = Object.keys(ownedByLanguage).filter((k) => k !== UNSPECIFIED_LANGUAGE);
    keys.sort((a, b) => a.localeCompare(b, locale));
    if (ownedByLanguage[UNSPECIFIED_LANGUAGE]?.length) keys.push(UNSPECIFIED_LANGUAGE);
    return keys;
  }, [ownedByLanguage, locale]);

  function sortCardsBySet(cards: CardReference[]): CardReference[] {
    const chronoSlugs = setsInChronologicalOrder().map((s) => s.slug);
    return [...cards].sort((a, b) => {
      if (sortMode === "alphabetical") {
        const setA = getSetBySlug(a.setSlug)?.name ?? a.setSlug;
        const setB = getSetBySlug(b.setSlug)?.name ?? b.setSlug;
        const bySet = setA.localeCompare(setB, locale);
        return bySet !== 0 ? bySet : a.name.localeCompare(b.name, locale);
      }
      const bySet = chronoSlugs.indexOf(a.setSlug) - chronoSlugs.indexOf(b.setSlug);
      return bySet !== 0 ? bySet : a.name.localeCompare(b.name, locale);
    });
  }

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
          <label className="ml-2 flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={byLanguage}
              onChange={(e) => setByLanguage(e.target.checked)}
              className="h-4 w-4 accent-bellamauve-500"
            />
            {t("collection.sortByLanguage")}
          </label>
        </div>

        {hydrated && orderedSets.length === 0 && (
          <p className="rounded-xl border border-bellamauve-300 bg-white/70 p-6 text-sm text-bellamauve-600">
            {t("collection.empty")}
          </p>
        )}

        {byLanguage ? (
          <div className="flex flex-col gap-8">
            {orderedLanguages.map((language) => {
              const cards = sortCardsBySet(ownedByLanguage[language] ?? []);
              const label =
                language === UNSPECIFIED_LANGUAGE
                  ? t("collection.unspecifiedLanguage")
                  : language;
              return (
                <div key={language}>
                  <div className="mb-3 flex items-baseline justify-between">
                    <span className="font-medium text-bellamauve-700">{label}</span>
                    <span className="text-xs text-bellamauve-500">
                      {t("collection.ownedCount", { count: cards.length })}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                    {cards.map((card) => (
                      <CardTile
                        key={`${language}-${card.setSlug}-${card.numberRaw}-${card.name}`}
                        card={card}
                        seriesDateLabel={formatDateLabel(
                          getSetBySlug(card.setSlug) ?? SETS[0],
                          locale
                        )}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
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
        )}
      </section>
    </main>
  );
}
