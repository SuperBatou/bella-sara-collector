"use client";

import Link from "next/link";
import { CardTile } from "@/components/CardTile";
import { useLocale } from "@/i18n/LanguageContext";
import { formatDateLabel, type CardSet } from "@/data/sets";
import type { CardReference } from "@/data/cards";

export function SeriesPageContent({
  set,
  cards,
}: {
  set: CardSet;
  cards: CardReference[];
}) {
  const { t, locale } = useLocale();
  const dateLabel = formatDateLabel(set, locale);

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
            <p className="mb-2 text-sm text-bellamauve-600">
              {t("series.cardsListed", { count: cards.length })}
            </p>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {cards.map((card) => (
                <CardTile
                  key={`${card.numberRaw}-${card.name}`}
                  card={card}
                  seriesDateLabel={dateLabel}
                />
              ))}
            </div>
          </>
        ) : (
          <p className="rounded-xl border border-bellamauve-300 bg-white/70 p-6 text-sm text-bellamauve-600">
            {t("series.notCatalogued")}
          </p>
        )}

        <p className="mt-8 text-xs text-bellamauve-500">
          {t("series.source")}{" "}
          <a className="underline" href={set.sourceUrl} target="_blank" rel="noreferrer">
            {set.sourceUrl}
          </a>
        </p>
      </section>
    </main>
  );
}
