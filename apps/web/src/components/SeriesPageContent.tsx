"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CardTile } from "@/components/CardTile";
import { useLocale } from "@/i18n/LanguageContext";
import { formatDateLabel, type CardSet } from "@/data/sets";
import type { CardReference } from "@/data/cards";
import { PROMOS_FIRST_STORAGE_KEY } from "@/lib/preferences";

export function SeriesPageContent({
  set,
  cards,
}: {
  set: CardSet;
  cards: CardReference[];
}) {
  const { t, locale } = useLocale();
  const dateLabel = formatDateLabel(set, locale);

  const [promosFirst, setPromosFirst] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(PROMOS_FIRST_STORAGE_KEY);
    if (stored === "1") setPromosFirst(true);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(PROMOS_FIRST_STORAGE_KEY, promosFirst ? "1" : "0");
  }, [promosFirst, hydrated]);

  const { mainCards, promoCards } = useMemo(() => {
    const main = cards.filter((c) => c.cardType !== "promo");
    const promo = cards.filter((c) => c.cardType === "promo");
    return { mainCards: main, promoCards: promo };
  }, [cards]);

  const orderedGroups = promosFirst
    ? [promoCards, mainCards]
    : [mainCards, promoCards];

  return (
    <main>
      <div className="mx-4 mt-4 rounded-2xl border border-bellamauve-300 bg-white/70 px-4 py-6 backdrop-blur-sm sm:px-6">
        <div className="mx-auto max-w-3xl">
          <Link href="/" className="text-sm text-bellamauve-500 underline">
            {t("series.backToAll")}
          </Link>
          <h1 className="font-display mt-2 text-3xl text-bellamauve-700">{set.name}</h1>
          <p className="mt-1 text-sm text-bellamauve-600">
            {dateLabel}
            {set.regionNote ? ` · ${set.regionNote}` : ""}
          </p>
        </div>
      </div>

      <section className="mx-auto max-w-3xl px-4 py-8">
        {cards.length > 0 ? (
          <>
            <div className="mb-2 flex items-center justify-between">
              <p className="text-sm text-bellamauve-600">
                {t("series.cardsListed", { count: cards.length })}
              </p>
              {promoCards.length > 0 && (
                <label className="flex cursor-pointer items-center gap-2 text-sm text-bellamauve-600">
                  <input
                    type="checkbox"
                    checked={promosFirst}
                    onChange={(e) => setPromosFirst(e.target.checked)}
                    className="h-4 w-4 accent-bellamauve-500"
                  />
                  {t("home.promosFirst")}
                </label>
              )}
            </div>
            {orderedGroups.map((group, i) =>
              group.length > 0 ? (
                <div
                  key={i}
                  className={`grid grid-cols-2 gap-4 sm:grid-cols-3 ${i > 0 ? "mt-8" : ""}`}
                >
                  {group.map((card) => (
                    <CardTile
                      key={`${card.numberRaw}-${card.name}`}
                      card={card}
                      seriesDateLabel={dateLabel}
                    />
                  ))}
                </div>
              ) : null
            )}
          </>
        ) : (
          <p className="rounded-xl border border-bellamauve-300 bg-white/70 p-6 text-sm text-bellamauve-600">
            {t("series.notCatalogued")}
          </p>
        )}
      </section>
    </main>
  );
}
