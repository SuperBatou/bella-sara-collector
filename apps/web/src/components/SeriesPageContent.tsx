"use client";

import Link from "next/link";
import { CardTile } from "@/components/CardTile";
import { useLocale } from "@/i18n/LanguageContext";
import { formatDateLabel, type CardSet } from "@/data/sets";
import type { CardReference } from "@/data/cards";

interface SeriesMeta {
  setSlug: string;
  totalStatedOnPage: number | null;
  cardsExtracted: number;
  fetchNotes: string;
}

export function SeriesPageContent({
  set,
  cards,
  meta,
}: {
  set: CardSet;
  cards: CardReference[];
  meta?: SeriesMeta;
}) {
  const { t, locale } = useLocale();
  const dateLabel = formatDateLabel(set, locale);
  const hasCaveat =
    meta &&
    (meta.fetchNotes ||
      (meta.totalStatedOnPage !== null && meta.totalStatedOnPage !== cards.length));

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
            {hasCaveat && (
              <p className="mb-4 rounded-lg border border-bellamauve-300 bg-white/70 p-3 text-xs text-bellamauve-500">
                ⚠ {t("series.caveatLabel")}{" "}
                {meta?.totalStatedOnPage !== null &&
                meta?.totalStatedOnPage !== cards.length
                  ? t("series.caveatMismatch", { total: meta?.totalStatedOnPage ?? "" })
                  : ""}
                {meta?.fetchNotes}
              </p>
            )}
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
