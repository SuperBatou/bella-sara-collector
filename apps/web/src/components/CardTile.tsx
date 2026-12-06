"use client";

import { useEffect, useState } from "react";
import { Modal } from "@/components/Modal";
import type { CardReference } from "@/data/cards";
import { getCardImageUrl } from "@/data/card-images";
import { isCardOwned, setCardOwned } from "@/lib/ownership";
import { isCardWishlisted, setCardWishlisted } from "@/lib/wishlist";
import { useLocale } from "@/i18n/LanguageContext";

const VARIANT_KEYS = ["card.variantShiny", "card.variantLanguage"] as const;

/**
 * Séries où le wiki n'assigne aucun vrai numéro imprimé (numérotation
 * alphabétique/positionnelle du wiki uniquement) — demande du 06/12/2026 de
 * ne plus afficher ce faux numéro sous la vignette pour ces 4 séries.
 */
const HIDE_NUMBER_SLUGS = new Set([
  "bella-silver",
  "bella-gold",
  "bella-copper",
  "bella-wise-warriors",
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
}: {
  card: CardReference;
  seriesDateLabel: string;
}) {
  const { t } = useLocale();
  const [owned, setOwned] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);
  const [open, setOpen] = useState(false);
  const [addedVariants, setAddedVariants] = useState<string[]>([]);
  const imageUrl = getCardImageUrl(card.setSlug, card.numberRaw);

  useEffect(() => {
    setOwned(isCardOwned(card.setSlug, card.numberRaw));
    setWishlisted(isCardWishlisted(card.setSlug, card.numberRaw));
  }, [card.setSlug, card.numberRaw]);

  function toggleOwned(next: boolean) {
    setOwned(next);
    setCardOwned(card.setSlug, card.numberRaw, next);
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
            onClick={() => toggleOwned(!owned)}
            aria-pressed={owned}
            aria-label={owned ? t("card.removeOwned") : t("card.markOwned")}
            title={owned ? t("card.removeOwned") : t("card.markOwned")}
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
                onChange={(e) => toggleOwned(e.target.checked)}
              />
              {t("card.iOwnThis")}
            </label>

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
    </>
  );
}
