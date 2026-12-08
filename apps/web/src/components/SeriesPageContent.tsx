"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CardTile } from "@/components/CardTile";
import { LanguageChoiceModal } from "@/components/LanguageChoiceModal";
import { useLocale } from "@/i18n/LanguageContext";
import { formatDateLabel, type CardSet } from "@/data/sets";
import type { CardReference } from "@/data/cards";
import { PROMOS_FIRST_STORAGE_KEY } from "@/lib/preferences";
import { setCardOwned, setCardLanguageOwned } from "@/lib/ownership";
import { setCardWishlisted } from "@/lib/wishlist";
import { getAvailableLanguages } from "@/data/series-languages";
import { recordChoice, type LanguageChoice } from "@/lib/quick-language";
import { getSeriesTabs } from "@/data/series-tabs";

const OTHER_TAB_ID = "__other__";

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
  const [bulkLangModalOpen, setBulkLangModalOpen] = useState(false);
  const [bulkVersion, setBulkVersion] = useState(0);
  const availableLanguages = getAvailableLanguages(set.slug);
  const tabs = getSeriesTabs(set.slug);
  const [activeTabId, setActiveTabId] = useState<string>(tabs?.[0]?.id ?? "");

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

  /**
   * Onglets de série (D028, demande du 08/12/2026, Native Lights pour
   * l'instant) : remplacent, pour les séries concernées, le groupement
   * promo/non-promo ci-dessus. Les cartes déjà cataloguées qui ne
   * correspondent à aucun onglet documenté restent visibles dans un onglet
   * "Autres" plutôt que masquées (data/series-tabs.ts).
   */
  const { tabBuckets, unclassifiedCards } = useMemo(() => {
    if (!tabs) return { tabBuckets: {} as Record<string, CardReference[]>, unclassifiedCards: [] as CardReference[] };
    const buckets: Record<string, CardReference[]> = {};
    const matched = new Set<string>();
    for (const tab of tabs) {
      buckets[tab.id] = cards.filter((c) => tab.match(c.numberRaw));
      for (const c of buckets[tab.id]) matched.add(c.numberRaw);
    }
    return { tabBuckets: buckets, unclassifiedCards: cards.filter((c) => !matched.has(c.numberRaw)) };
  }, [tabs, cards]);

  const activeTabDef = tabs?.find((tab) => tab.id === activeTabId);
  const activeTabCards = tabs
    ? activeTabId === OTHER_TAB_ID
      ? unclassifiedCards
      : tabBuckets[activeTabId] ?? []
    : [];

  /**
   * Boutons "tout sélectionner" en tête de série (demande du 07/12/2026) :
   * ajoute toutes les cartes de la page à la collection ou à la wishlist.
   * `bulkVersion` force le remontage des CardTile pour qu'ils relisent
   * localStorage après une écriture en masse.
   */
  function applyOwnedToAll(languages: string[] | null) {
    for (const card of cards) {
      if (languages) {
        for (const language of languages) {
          setCardLanguageOwned(set.slug, card.numberRaw, language, true);
        }
      } else {
        setCardOwned(set.slug, card.numberRaw, true);
      }
    }
    setBulkVersion((v) => v + 1);
  }

  function handleSelectAllCollection() {
    if (availableLanguages) {
      setBulkLangModalOpen(true);
    } else {
      applyOwnedToAll(null);
    }
  }

  function handleBulkLangConfirm(languages: string[], choice: LanguageChoice) {
    applyOwnedToAll(languages);
    recordChoice(choice, { forceQuick: true });
    setBulkLangModalOpen(false);
  }

  function handleSelectAllWishlist() {
    for (const card of cards) {
      setCardWishlisted(set.slug, card.numberRaw, true);
    }
    setBulkVersion((v) => v + 1);
  }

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
            <div className="mb-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleSelectAllCollection}
                className="rounded-full border border-bellamauve-400 bg-white/80 px-3 py-1.5 text-xs text-bellamauve-700 hover:bg-bellamauve-300/40"
              >
                ✓ {t("series.selectAllCollection")}
              </button>
              <button
                type="button"
                onClick={handleSelectAllWishlist}
                className="rounded-full border border-bellamauve-400 bg-white/80 px-3 py-1.5 text-xs text-bellamauve-700 hover:bg-bellamauve-300/40"
              >
                ♥ {t("series.selectAllWishlist")}
              </button>
            </div>
            <div className="mb-2 flex items-center justify-between">
              <p className="text-sm text-bellamauve-600">
                {t("series.cardsListed", { count: cards.length })}
              </p>
              {!tabs && promoCards.length > 0 && (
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

            {tabs ? (
              <>
                <div className="mb-4 flex flex-wrap gap-2">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTabId(tab.id)}
                      className={`rounded-full border px-3 py-1.5 text-xs transition ${
                        activeTabId === tab.id
                          ? "border-bellamauve-600 bg-bellamauve-600 text-white"
                          : "border-bellamauve-300 text-bellamauve-600 hover:bg-bellamauve-300/30"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                  {unclassifiedCards.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setActiveTabId(OTHER_TAB_ID)}
                      className={`rounded-full border px-3 py-1.5 text-xs transition ${
                        activeTabId === OTHER_TAB_ID
                          ? "border-bellamauve-600 bg-bellamauve-600 text-white"
                          : "border-bellamauve-300 text-bellamauve-600 hover:bg-bellamauve-300/30"
                      }`}
                    >
                      {t("series.tabOther")}
                    </button>
                  )}
                </div>
                {activeTabDef?.knownButUncatalogued || activeTabCards.length === 0 ? (
                  <p className="rounded-xl border border-bellamauve-300 bg-white/70 p-6 text-sm text-bellamauve-600">
                    {t("series.tabUncatalogued")}
                  </p>
                ) : (
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                    {activeTabCards.map((card) => (
                      <CardTile
                        key={`${card.numberRaw}-${card.name}-${bulkVersion}`}
                        card={card}
                        seriesDateLabel={dateLabel}
                      />
                    ))}
                  </div>
                )}
              </>
            ) : (
              orderedGroups.map((group, i) =>
                group.length > 0 ? (
                  <div
                    key={i}
                    className={`grid grid-cols-2 gap-4 sm:grid-cols-3 ${i > 0 ? "mt-8" : ""}`}
                  >
                    {group.map((card) => (
                      <CardTile
                        key={`${card.numberRaw}-${card.name}-${bulkVersion}`}
                        card={card}
                        seriesDateLabel={dateLabel}
                      />
                    ))}
                  </div>
                ) : null
              )
            )}
          </>
        ) : (
          <p className="rounded-xl border border-bellamauve-300 bg-white/70 p-6 text-sm text-bellamauve-600">
            {t("series.notCatalogued")}
          </p>
        )}
      </section>

      {bulkLangModalOpen && availableLanguages && (
        <LanguageChoiceModal
          title={set.name}
          availableLanguages={availableLanguages}
          bulk
          onClose={() => setBulkLangModalOpen(false)}
          onConfirm={handleBulkLangConfirm}
        />
      )}
    </main>
  );
}
