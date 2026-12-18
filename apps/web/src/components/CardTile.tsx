"use client";

import { useEffect, useState } from "react";
import { Modal } from "@/components/Modal";
import { LanguageChoiceModal } from "@/components/LanguageChoiceModal";
import type { CardReference } from "@/data/cards";
import { getCardImageUrl } from "@/data/card-images";
import {
  getOwnedLanguages,
  isCardOwned,
  setCardLanguageOwned,
  setCardOwned,
} from "@/lib/ownership";
import { isCardWishlisted, setCardWishlisted } from "@/lib/wishlist";
import { isCardFavorite, setCardFavorite } from "@/lib/favorites";
import { getAvailableLanguages } from "@/data/series-languages";
import { getQuickChoice, recordChoice, type LanguageChoice } from "@/lib/quick-language";
import { useLocale } from "@/i18n/LanguageContext";

const VARIANT_KEYS = ["card.variantShiny"] as const;

/**
 * Séries où le wiki n'assigne aucun vrai numéro imprimé (numérotation
 * alphabétique/positionnelle du wiki uniquement) — demande du 06/12/2026 de
 * ne plus afficher ce faux numéro sous la vignette pour ces 4 séries.
 *
 * Native Lights ajoutée le 10/12/2026 : la porteuse abandonne la
 * numérotation/répartition transcrite du wiki pour cette série (plus fiable
 * selon elle) au profit d'une simple liste par nom, qu'elle complétera avec
 * ses propres photos (D031).
 */
const HIDE_NUMBER_SLUGS = new Set([
  "bella-silver",
  "bella-gold",
  "bella-copper",
  "bella-wise-warriors",
  "native-lights",
  "native-lights-eu",
]);

function Field({ label, value }: { label: string; value: string | null }) {
  const { t } = useLocale();
  return (
    <div className="flex justify-between gap-3 border-b border-bellamauve-100 py-1.5 text-sm">
      <span className="text-bellamauve-500">{label}</span>
      <span className={value ? "text-bellamauve-700" : "italic text-bellamauve-400"}>
        {value ?? t("common.unknown")}
      </span>
    </div>
  );
}

/**
 * Case "possédée" + fiche carte en modale (image placeholder + infos +
 * proposition de variante). Démo locale uniquement (localStorage du
 * navigateur) : pas encore de compte ni d'inventaire serveur
 * (cf. docs/01-PRODUIT-FONCTIONNEL.md §4, V1). Image : uniquement les photos
 * fournies par la porteuse (data/card-images.ts, D023) ; sinon silhouette
 * neutre. Aucune image de source tierce (AGENTS.md règle 3).
 * Aucune mention légale ou de source ici : tout va sur /mentions-legales (D022).
 */
export function CardTile({
  card,
  seriesDateLabel,
  showFavorite = false,
  onFavoriteChange,
}: {
  card: CardReference;
  seriesDateLabel: string;
  /** Étoile "favorite/prioritaire", affichée uniquement dans la wishlist (demande du 07/12/2026). */
  showFavorite?: boolean;
  onFavoriteChange?: () => void;
}) {
  const { t } = useLocale();
  const [owned, setOwned] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);
  const [favorite, setFavorite] = useState(false);
  const [open, setOpen] = useState(false);
  const [addedVariants, setAddedVariants] = useState<string[]>([]);
  const [ownedLanguages, setOwnedLanguages] = useState<string[]>([]);
  const [langModalOpen, setLangModalOpen] = useState(false);
  const imageUrl = getCardImageUrl(card.setSlug, card.numberRaw);
  const availableLanguages = getAvailableLanguages(card.setSlug);

  useEffect(() => {
    setOwned(isCardOwned(card.setSlug, card.numberRaw));
    setWishlisted(isCardWishlisted(card.setSlug, card.numberRaw));
    setFavorite(isCardFavorite(card.setSlug, card.numberRaw));
    setOwnedLanguages(getOwnedLanguages(card.setSlug, card.numberRaw));
  }, [card.setSlug, card.numberRaw]);

  function toggleFavorite(next: boolean) {
    setFavorite(next);
    setCardFavorite(card.setSlug, card.numberRaw, next);
    onFavoriteChange?.();
  }

  function applyOwnedLanguages(languages: string[]) {
    for (const language of languages) {
      setCardLanguageOwned(card.setSlug, card.numberRaw, language, true);
    }
    setOwnedLanguages(getOwnedLanguages(card.setSlug, card.numberRaw));
    setOwned(true);
  }

  /**
   * Clic sur le bouton ✓ de la vignette (grille de cartes). Quand la série
   * documente ses langues (D026), une carte peut être possédée dans
   * plusieurs langues à la fois : ce bouton ne décoche donc jamais
   * directement dans ce cas, il (re)propose toujours d'ajouter une langue,
   * qu'elle soit déjà possédée ou non — pour retirer complètement une carte
   * déjà possédée, ouvrir sa fiche et décocher "je la possède" (ou chaque
   * langue individuellement). Sans langues documentées pour la série : coche
   * simple comme avant. Demande de la porteuse du 18/12/2026 (D038).
   */
  function handleTileCheckClick() {
    requestOwned(availableLanguages ? true : !owned);
  }

  /**
   * Coche/décoche "possédée". Quand la série documente ses langues (D026),
   * cocher ouvre une petite modale de choix de langue — sur la grille de
   * cartes, pas seulement dans la fiche détaillée (demande du 07/12/2026) —
   * sauf si un raccourci "même langue 3 fois d'affilée" est actif
   * (lib/quick-language.ts), auquel cas la langue est appliquée directement.
   */
  function requestOwned(next: boolean) {
    if (!next) {
      setOwned(false);
      setCardOwned(card.setSlug, card.numberRaw, false);
      setOwnedLanguages([]);
      return;
    }
    if (!availableLanguages) {
      setOwned(true);
      setCardOwned(card.setSlug, card.numberRaw, true);
      return;
    }
    const quick = getQuickChoice(availableLanguages);
    if (quick) {
      applyOwnedLanguages(quick);
      return;
    }
    setLangModalOpen(true);
  }

  function handleLangModalConfirm(languages: string[], choice: LanguageChoice) {
    applyOwnedLanguages(languages);
    recordChoice(choice);
    setLangModalOpen(false);
  }

  function toggleOwnedLanguage(language: string, next: boolean) {
    setCardLanguageOwned(card.setSlug, card.numberRaw, language, next);
    setOwnedLanguages(getOwnedLanguages(card.setSlug, card.numberRaw));
    setOwned(isCardOwned(card.setSlug, card.numberRaw));
  }

  function toggleWishlisted(next: boolean) {
    setWishlisted(next);
    setCardWishlisted(card.setSlug, card.numberRaw, next);
  }

  return (
    <>
      <div
        className={`flex flex-col items-center gap-2 rounded-xl border p-3 transition ${
          owned ? "border-bellamauve-300 bg-white/70" : "border-bellamauve-200 bg-white/40"
        }`}
      >
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={t("card.openSheet", { name: card.name })}
          className={`card-zoomable flex flex-col items-center gap-2 text-left transition ${
            owned ? "" : "opacity-50 grayscale"
          }`}
        >
          <span className="relative flex h-28 w-20 items-center justify-center overflow-hidden rounded-lg border border-bellamauve-300 bg-bellapink-100 text-3xl">
            {imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={imageUrl}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover"
              />
            ) : (
              "🐴"
            )}
            {owned && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-bellamauve-500 text-xs text-white">
                ✓
              </span>
            )}
          </span>
          <span className="text-center">
            <span className="block text-sm font-medium text-bellamauve-700">
              {card.name}
            </span>
            {!HIDE_NUMBER_SLUGS.has(card.setSlug) && (
              <span className="block text-xs text-bellamauve-500">{card.numberRaw}</span>
            )}
          </span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleTileCheckClick}
            aria-pressed={owned}
            aria-label={
              owned
                ? availableLanguages
                  ? t("card.addLanguage")
                  : t("card.removeOwned")
                : t("card.markOwned")
            }
            title={
              owned
                ? availableLanguages
                  ? t("card.addLanguage")
                  : t("card.removeOwned")
                : t("card.markOwned")
            }
            className={`flex h-7 w-7 items-center justify-center rounded-md border text-sm transition ${
              owned
                ? "border-green-600 bg-green-500 text-white"
                : "border-bellamauve-300 bg-white/80 text-bellamauve-300 hover:border-green-400 hover:text-green-500"
            }`}
          >
            ✓
          </button>
          <button
            type="button"
            onClick={() => toggleWishlisted(!wishlisted)}
            aria-pressed={wishlisted}
            aria-label={wishlisted ? t("card.removeWishlist") : t("card.addWishlist")}
            title={wishlisted ? t("card.removeWishlist") : t("card.addWishlist")}
            className={`flex h-7 w-7 items-center justify-center rounded-md border text-sm transition ${
              wishlisted
                ? "border-red-600 bg-red-500 text-white"
                : "border-bellamauve-300 bg-white/80 text-bellamauve-300 hover:border-red-400 hover:text-red-500"
            }`}
          >
            ♥
          </button>
          {showFavorite && (
            <button
              type="button"
              onClick={() => toggleFavorite(!favorite)}
              aria-pressed={favorite}
              aria-label={favorite ? t("card.removeFavorite") : t("card.addFavorite")}
              title={favorite ? t("card.removeFavorite") : t("card.addFavorite")}
              className={`flex h-7 w-7 items-center justify-center rounded-md border text-sm transition ${
                favorite
                  ? "border-yellow-500 bg-yellow-400 text-white"
                  : "border-bellamauve-300 bg-white/80 text-bellamauve-300 hover:border-yellow-400 hover:text-yellow-500"
              }`}
            >
              ★
            </button>
          )}
        </div>
      </div>

      {open && (
        <Modal title={card.name} onClose={() => setOpen(false)}>
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-center">
              {imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={imageUrl}
                  alt={card.name}
                  className="max-h-[60vh] w-auto max-w-full rounded-lg border border-bellamauve-300"
                />
              ) : (
                <div className="flex h-48 w-36 items-center justify-center rounded-lg border border-bellamauve-300 bg-bellapink-100 text-6xl">
                  🐴
                </div>
              )}
            </div>
            {!imageUrl && (
              <p className="text-center text-xs text-bellamauve-500">
                {t("card.imageUnavailable")}
              </p>
            )}

            <div>
              <Field label={t("card.number")} value={card.numberRaw} />
              <Field label={t("card.seriesDate")} value={seriesDateLabel} />
              <Field label={t("card.language")} value={card.language} />
            </div>

            <label className="flex items-center gap-2 text-sm font-medium text-bellamauve-700">
              <input
                type="checkbox"
                className="h-4 w-4 accent-bellamauve-500"
                checked={owned}
                onChange={(e) => requestOwned(e.target.checked)}
              />
              {t("card.iOwnThis")}
            </label>

            {owned && availableLanguages && (
              <div className="flex flex-col gap-2 border-t border-bellamauve-100 pt-3">
                <p className="text-xs text-bellamauve-500">{t("card.ownedLanguages")}</p>
                <div className="flex flex-wrap gap-2">
                  {availableLanguages.map((language) => {
                    const checked = ownedLanguages.includes(language);
                    return (
                      <label
                        key={language}
                        className={`flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs transition ${
                          checked
                            ? "border-bellamauve-600 bg-bellamauve-600 text-white"
                            : "border-bellamauve-300 text-bellamauve-600 hover:bg-bellamauve-300/30"
                        }`}
                      >
                        <input
                          type="checkbox"
                          className="sr-only"
                          checked={checked}
                          onChange={(e) => toggleOwnedLanguage(language, e.target.checked)}
                        />
                        {language}
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {owned && (
              <div className="flex flex-col gap-2 border-t border-bellamauve-100 pt-3">
                <p className="text-xs text-bellamauve-500">{t("card.addVariant")}</p>
                {VARIANT_KEYS.map((variantKey) => {
                  const label = t(variantKey);
                  const added = addedVariants.includes(variantKey);
                  return (
                    <button
                      key={variantKey}
                      type="button"
                      disabled={added}
                      onClick={() => setAddedVariants((prev) => [...prev, variantKey])}
                      className="rounded-lg border border-bellamauve-400 bg-bellamauve-300/40 px-3 py-2 text-left text-sm text-bellamauve-700 hover:bg-bellamauve-300/70 disabled:opacity-50"
                    >
                      {added
                        ? t("card.variantAdded", { label })
                        : t("card.variantAddLabel", { label })}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </Modal>
      )}

      {langModalOpen && availableLanguages && (
        <LanguageChoiceModal
          title={card.name}
          availableLanguages={availableLanguages}
          onClose={() => setLangModalOpen(false)}
          onConfirm={handleLangModalConfirm}
        />
      )}
    </>
  );
}
