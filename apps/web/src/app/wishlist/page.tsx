"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ALL_CARDS, type CardReference } from "@/data/cards";
import { setsInChronologicalOrder, formatDateLabel } from "@/data/sets";
import { isCardWishlisted } from "@/lib/wishlist";
import { isCardOwned } from "@/lib/ownership";
import { CardTile } from "@/components/CardTile";
import { useLocale } from "@/i18n/LanguageContext";

/**
 * "Ma wishlist" — séries dans l'ordre chronologique (comme l'accueil),
 * n'affichant que les cartes mises en wishlist et pas encore possédées
 * (celles qu'il manque encore de trouver). Démo locale uniquement
 * (localStorage), comme le reste de la possession/wishlist.
 */
export default function WishlistPage() {
  const { t, locale } = useLocale();
  const [hydrated, setHydrated] = useState(false);
  const [wishlistBySet, setWishlistBySet] = useState<Record<string, CardReference[]>>({});

  useEffect(() => {
    const grouped: Record<string, CardReference[]> = {};
    for (const card of ALL_CARDS) {
      if (
        isCardWishlisted(card.setSlug, card.numberRaw) &&
        !isCardOwned(card.setSlug, card.numberRaw)
      ) {
        (grouped[card.setSlug] ??= []).push(card);
      }
    }
    setWishlistBySet(grouped);
    setHydrated(true);
  }, []);

  const orderedSets = useMemo(
    () => setsInChronologicalOrder().filter((s) => (wishlistBySet[s.slug]?.length ?? 0) > 0),
    [wishlistBySet]
  );

  const total = useMemo(
    () => Object.values(wishlistBySet).reduce((sum, cards) => sum + cards.length, 0),
    [wishlistBySet]
  );

  return (
    <main>
      <div className="mx-4 mt-4 rounded-2xl border border-bellamauve-300 bg-white/70 px-4 py-6 backdrop-blur-sm sm:px-6">
        <div className="mx-auto max-w-3xl">
          <Link href="/" className="text-sm text-bellamauve-500 underline">
            {t("collection.backHome")}
          </Link>
          <h1 className="font-display mt-2 text-3xl text-bellamauve-700">
            {t("wishlist.title")}
          </h1>
          <p className="mt-1 text-sm text-bellamauve-600">
            {hydrated ? t("wishlist.count", { count: total }) : t("common.loading")}
          </p>
        </div>
      </div>

      <section className="mx-auto max-w-3xl px-4 py-8">
        {hydrated && orderedSets.length === 0 && (
          <p className="rounded-xl border border-bellamauve-300 bg-white/70 p-6 text-sm text-bellamauve-600">
            {t("wishlist.empty")}
          </p>
        )}

        <div className="flex flex-col gap-8">
          {orderedSets.map((set) => {
            const cards = wishlistBySet[set.slug] ?? [];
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
                    {t("wishlist.wantedCount", { count: cards.length })}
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
