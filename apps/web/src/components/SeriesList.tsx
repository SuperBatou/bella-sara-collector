"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { CardSet } from "@/data/sets";
import { setsInChronologicalOrder, setsWithPromosFirst } from "@/data/sets";
import { getCardsForSet } from "@/data/cards";
import { countOwnedForSet } from "@/lib/ownership";

const PROMO_FIRST_STORAGE_KEY = "bella-sara-dex:promos-en-tete";

const TYPE_BADGE: Record<CardSet["setType"], string> = {
  bella_series: "Série « Bella »",
  main: "Série principale",
  promo: "Promo",
  certificate: "Certificat",
  unconfirmed: "Non confirmée",
};

export function SeriesList() {
  const [promosFirst, setPromosFirst] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(PROMO_FIRST_STORAGE_KEY);
    if (stored === "1") setPromosFirst(true);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(PROMO_FIRST_STORAGE_KEY, promosFirst ? "1" : "0");
  }, [promosFirst, hydrated]);

  const sets = useMemo(
    () => (promosFirst ? setsWithPromosFirst() : setsInChronologicalOrder()),
    [promosFirst]
  );

  const [progress, setProgress] = useState<Record<string, { owned: number; total: number }>>(
    {}
  );

  useEffect(() => {
    const next: Record<string, { owned: number; total: number }> = {};
    for (const set of sets) {
      const cards = getCardsForSet(set.slug);
      next[set.slug] = { owned: countOwnedForSet(set.slug, cards), total: cards.length };
    }
    setProgress(next);
  }, [sets, hydrated]);

  return (
    <section className="mx-auto max-w-3xl px-4 py-8">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-medium text-bellamauve-600">
          Toutes les séries ({sets.length})
        </h2>
        <label className="flex cursor-pointer items-center gap-2 text-sm text-bellamauve-600">
          <input
            type="checkbox"
            checked={promosFirst}
            onChange={(e) => setPromosFirst(e.target.checked)}
            className="h-4 w-4 accent-bellamauve-500"
          />
          Remonter les promos en tête
        </label>
      </div>

      <ol className="flex flex-col gap-2">
        {sets.map((set) => {
          const p = progress[set.slug];
          const pct = p && p.total > 0 ? Math.round((p.owned / p.total) * 100) : 0;
          return (
            <li key={set.slug}>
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
                    <span className="rounded-full bg-white/70 px-2 py-0.5 text-xs">
                      {TYPE_BADGE[set.setType]}
                    </span>
                    <span>{set.dateLabel}</span>
                  </span>
                </span>
                {p && p.total > 0 ? (
                  <span className="flex items-center gap-2">
                    <span className="h-2 flex-1 overflow-hidden rounded-full bg-white/70">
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
                    Cartes non encore répertoriées
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ol>

      <p className="mt-6 text-xs text-bellamauve-500">
        Source :{" "}
        <a
          className="underline"
          href="https://bellasara.wiki.gg/wiki/Card_Series"
          target="_blank"
          rel="noreferrer"
        >
          Bella Sara Wiki — Card Series
        </a>{" "}
        (révision du 21/06/2026) et pages de série individuelles (04/12/2026). Décomptes
        indicatifs, pas encore un catalogue mondial vérifié — voir chaque page de série.
      </p>
    </section>
  );
}
