"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ALL_CARDS, type CardReference } from "@/data/cards";
import { SETS, setsInChronologicalOrder, formatDateLabel } from "@/data/sets";
import { isCardWishlisted, setCardWishlisted } from "@/lib/wishlist";
import { isCardOwned } from "@/lib/ownership";
import { isCardFavorite } from "@/lib/favorites";
import { CardTile } from "@/components/CardTile";
import { useLocale } from "@/i18n/LanguageContext";

type SortMode = "chronological" | "alphabetical";

/** Message libre affiché en tête de la wishlist (demande du 07/12/2026, pour le partage). */
const NOTE_STORAGE_KEY = "bella-sara-dex:wishlist-note";
/** Préférence "favoris en haut" (demande du 07/12/2026), persistée comme le tri. */
const FAVORITES_FIRST_STORAGE_KEY = "bella-sara-dex:wishlist-favorites-first";
/** Dernier ajout automatique (pour la case "Annuler") — persisté pour survivre à un rechargement/une navigation (sinon la case disparaît alors que les cartes ajoutées sont toujours là). */
const UNDO_AUTO_ADD_STORAGE_KEY = "bella-sara-dex:wishlist-undo-auto-add";

/**
 * "Ma wishlist" — séries triables chronologiquement ou alphabétiquement
 * (comme "Ma collection"), n'affichant que les cartes mises en wishlist et
 * pas encore possédées (celles qu'il manque encore de trouver). Démo locale
 * uniquement (localStorage), comme le reste de la possession/wishlist.
 */
export default function WishlistPage() {
  const { t, locale } = useLocale();
  const [hydrated, setHydrated] = useState(false);
  const [sortMode, setSortMode] = useState<SortMode>("chronological");
  const [wishlistBySet, setWishlistBySet] = useState<Record<string, CardReference[]>>({});
  const [note, setNote] = useState("");
  const [noteDraft, setNoteDraft] = useState("");
  const [editingNote, setEditingNote] = useState(true);
  const [favoritesFirst, setFavoritesFirst] = useState(false);
  // Incrémenté quand une étoile favorite change (CardTile), pour forcer un
  // nouveau rendu qui ré-ordonne les cartes (orderCards relit le localStorage).
  const [, setFavoriteVersion] = useState(0);

  const refreshWishlist = useCallback(() => {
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
  }, []);

  useEffect(() => {
    refreshWishlist();
    const storedNote = window.localStorage.getItem(NOTE_STORAGE_KEY) ?? "";
    setNote(storedNote);
    setNoteDraft(storedNote);
    setEditingNote(storedNote.length === 0);
    setFavoritesFirst(window.localStorage.getItem(FAVORITES_FIRST_STORAGE_KEY) === "1");
    const storedUndo = window.localStorage.getItem(UNDO_AUTO_ADD_STORAGE_KEY);
    if (storedUndo) {
      try {
        setUndoKeys(JSON.parse(storedUndo));
      } catch {
        window.localStorage.removeItem(UNDO_AUTO_ADD_STORAGE_KEY);
      }
    }
    setHydrated(true);
  }, [refreshWishlist]);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(FAVORITES_FIRST_STORAGE_KEY, favoritesFirst ? "1" : "0");
  }, [favoritesFirst, hydrated]);

  /** Bouton "Valider" : enregistre le message et repasse en affichage (avec bouton "Modifier"). */
  function handleValidateNote() {
    setNote(noteDraft);
    window.localStorage.setItem(NOTE_STORAGE_KEY, noteDraft);
    setEditingNote(false);
  }

  function handleEditNote() {
    setNoteDraft(note);
    setEditingNote(true);
  }

  const [autoAddChecked, setAutoAddChecked] = useState(false);
  const [undoKeys, setUndoKeys] = useState<{ setSlug: string; numberRaw: string }[] | null>(null);

  /** Case "tout ajouter" : met toutes les cartes non obtenues en wishlist (demande du 07/12/2026). Action ponctuelle, pas une préférence : la case se décoche d'elle-même. Ne retient pour l'annulation que les cartes réellement ajoutées par cette action (pas celles déjà en wishlist avant). */
  function handleAutoAddChange(checked: boolean) {
    if (!checked) return;
    const added: { setSlug: string; numberRaw: string }[] = [];
    for (const card of ALL_CARDS) {
      if (
        !isCardOwned(card.setSlug, card.numberRaw) &&
        !isCardWishlisted(card.setSlug, card.numberRaw)
      ) {
        setCardWishlisted(card.setSlug, card.numberRaw, true);
        added.push({ setSlug: card.setSlug, numberRaw: card.numberRaw });
      }
    }
    refreshWishlist();
    setAutoAddChecked(true);
    setTimeout(() => setAutoAddChecked(false), 1200);
    setUndoKeys(added);
    window.localStorage.setItem(UNDO_AUTO_ADD_STORAGE_KEY, JSON.stringify(added));
  }

  /** Annule l'ajout automatique précédent : ne retire que les cartes qu'il a lui-même ajoutées. */
  function handleUndoAutoAdd() {
    if (!undoKeys) return;
    for (const { setSlug, numberRaw } of undoKeys) {
      setCardWishlisted(setSlug, numberRaw, false);
    }
    setUndoKeys(null);
    window.localStorage.removeItem(UNDO_AUTO_ADD_STORAGE_KEY);
    refreshWishlist();
  }

  const orderedSets = useMemo(() => {
    const withWishlist = SETS.filter((s) => (wishlistBySet[s.slug]?.length ?? 0) > 0);
    if (sortMode === "alphabetical") {
      return [...withWishlist].sort((a, b) => a.name.localeCompare(b.name, locale));
    }
    const chronoSlugs = setsInChronologicalOrder().map((s) => s.slug);
    return [...withWishlist].sort(
      (a, b) => chronoSlugs.indexOf(a.slug) - chronoSlugs.indexOf(b.slug)
    );
  }, [wishlistBySet, sortMode, locale]);

  /** Remonte les cartes favorites en haut de chaque série, si la case est cochée (demande du 07/12/2026). */
  function orderCards(cards: CardReference[]): CardReference[] {
    if (!favoritesFirst) return cards;
    const favorites = cards.filter((c) => isCardFavorite(c.setSlug, c.numberRaw));
    const rest = cards.filter((c) => !isCardFavorite(c.setSlug, c.numberRaw));
    return [...favorites, ...rest];
  }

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
        {editingNote ? (
          <div className="mb-4">
            <textarea
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              placeholder={t("wishlist.notePlaceholder")}
              aria-label={t("wishlist.noteLabel")}
              rows={2}
              className="w-full rounded-xl border border-bellamauve-300 bg-white/70 px-3 py-2 text-sm text-bellamauve-700 placeholder:text-bellamauve-400"
            />
            <button
              type="button"
              onClick={handleValidateNote}
              className="mt-2 rounded-full border border-bellamauve-600 bg-bellamauve-600 px-3 py-1.5 text-xs text-white hover:bg-bellamauve-700"
            >
              {t("wishlist.noteValidate")}
            </button>
          </div>
        ) : (
          <div className="mb-4 flex items-start justify-between gap-3 rounded-xl border border-bellamauve-300 bg-white/70 px-3 py-2 text-sm text-bellamauve-700">
            <p className="whitespace-pre-wrap">{note}</p>
            <button
              type="button"
              onClick={handleEditNote}
              className="shrink-0 rounded-full border border-bellamauve-400 bg-white/80 px-3 py-1 text-xs text-bellamauve-700 hover:bg-bellamauve-300/40"
            >
              {t("wishlist.noteEdit")}
            </button>
          </div>
        )}

        <label className="mb-4 flex cursor-pointer items-center gap-2 text-sm text-bellamauve-600">
          <input
            type="checkbox"
            checked={favoritesFirst}
            onChange={(e) => setFavoritesFirst(e.target.checked)}
            className="h-4 w-4 accent-bellamauve-500"
          />
          {t("wishlist.favoritesFirst")}
        </label>

        <label className="mb-1 flex cursor-pointer items-center gap-2 text-sm text-bellamauve-600">
          <input
            type="checkbox"
            checked={autoAddChecked}
            onChange={(e) => handleAutoAddChange(e.target.checked)}
            className="h-4 w-4 accent-bellamauve-500"
          />
          {t("wishlist.autoAddLabel")}
        </label>
        {undoKeys && undoKeys.length > 0 && (
          <label className="mb-4 flex cursor-pointer items-center gap-2 text-xs text-bellamauve-500">
            <input
              type="checkbox"
              checked={false}
              onChange={(e) => e.target.checked && handleUndoAutoAdd()}
              className="h-4 w-4 accent-bellamauve-500"
            />
            ↶ {t("wishlist.undoAutoAdd")}
          </label>
        )}

        <div className="mb-6 mt-4 flex items-center gap-2 text-sm text-bellamauve-600">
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
            {t("wishlist.empty")}
          </p>
        )}

        <div className="flex flex-col gap-8">
          {orderedSets.map((set) => {
            const cards = orderCards(wishlistBySet[set.slug] ?? []);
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
                      showFavorite
                      onFavoriteChange={() => setFavoriteVersion((v) => v + 1)}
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
