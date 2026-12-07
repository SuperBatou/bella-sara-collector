"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { formatDateLabel, setsWithPromosFirst, setsWithPromosLast } from "@/data/sets";
import { getCountableCardsForSet } from "@/data/cards";
import { countOwnedForSet } from "@/lib/ownership";
import { useLocale } from "@/i18n/LanguageContext";
import { PROMOS_FIRST_STORAGE_KEY } from "@/lib/preferences";
import { clearQuickChoice } from "@/lib/quick-language";

export function SeriesList() {
  const { t, locale } = useLocale();
  const [promosFirst, setPromosFirst] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(PROMOS_FIRST_STORAGE_KEY);
    if (stored === "1") setPromosFirst(true);
    setHydrated(true);
    // Retour sur la page de toutes les séries : on réinitialise le raccourci
    // "même langue 3 fois d'affilée" (demande du 07/12/2026).
    clearQuickChoice();
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(PROMOS_FIRST_STORAGE_KEY, promosFirst ? "1" : "0");
  }, [promosFirst, hydrated]);

  const sets = useMemo(
    () => (promosFirst ? setsWithPromosFirst() : setsWithPromosLast()),
    [promosFirst]
  );

  const [progress, setProgress] = useState<Record<string, { owned: number; total: number }>>(
    {}
  );

  useEffect(() => {
    const next: Record<string, { owned: number; total: number }> = {};
    for (const set of sets) {
      const cards = getCountableCardsForSet(set);
      next[set.slug] = { owned: countOwnedForSet(set.slug, cards), total: cards.length };
    }
    setProgress(next);
  }, [sets, hydrated]);

  return (
    <section className="mx-auto max-w-3xl px-4 py-8">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-medium text-bellamauve-600">
          {t("home.allSeries", { count: sets.length })}
        </h2>
        <label className="flex cursor-pointer items-center gap-2 text-sm text-bellamauve-600">
          <input
            type="checkbox"
            checked={promosFirst}
            onChange={(e) => setPromosFirst(e.target.checked)}
            className="h-4 w-4 accent-bellamauve-500"
          />
          {t("home.promosFirst")}
        </label>
      </div>

      <ol className="flex flex-col gap-2">
        {sets.map((set, index) => {
          const p = progress[set.slug];
          const pct = p && p.total > 0 ? Math.round((p.owned / p.total) * 100) : 0;
          const previous = sets[index - 1];
          const startsNewGroup =
            !!previous && (previous.setType === "promo") !== (set.setType === "promo");
          const leavesBellaSeries =
            !!previous && previous.setType === "bella_series" && set.setType !== "bella_series";
          return (
            <li
              key={set.slug}
              className={startsNewGroup || leavesBellaSeries ? "mt-4" : undefined}
            >
              <Link
                href={`/series/${set.slug}`}
                className="flex flex-col gap-2 rounded-xl border border-bellamauve-300 bg-bellamauve-300/40 px-5 py-3 transition hover:bg-bellamauve-300/70 hover:shadow-sm"
              >
                <span className="flex items-center justify-between">
                  <span className="flex flex-col">
                    <span className="font-medium text-bellamauve-700">{set.name}</span>
                    {set.regionNote && (
                      <span className="text-xs text-bellamauve-500">{set.regionNote}</span>
                    )}
                  </span>
                  <span className="flex items-center gap-3 text-sm text-bellamauve-600">
                    <span>{formatDateLabel(set, locale)}</span>
                  </span>
                </span>
                {p && p.total > 0 ? (
                  <span className="flex items-center gap-2">
                    <span className="h-2 flex-1 overflow-hidden rounded-full bg-bellamauve-700/15">
                      <span
                        className="block h-full rounded-full bg-bellamauve-600"
                        style={{ width: `${pct}%` }}
                      />
                    </span>
                    <span className="shrink-0 text-xs text-bellamauve-600">
                      {p.owned}/{p.total}
                    </span>
                  </span>
                ) : (
                  <span className="text-xs italic text-bellamauve-400">
                    {t("home.notCatalogued")}
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
