"use client";

import { useEffect, useState } from "react";
import { Modal } from "@/components/Modal";
import type { CardReference } from "@/data/cards";
import { isCardOwned, setCardOwned } from "@/lib/ownership";
import { isCardWishlisted, setCardWishlisted } from "@/lib/wishlist";

const CARD_TYPE_LABEL: Record<CardReference["cardType"], string> = {
  horse: "Cheval",
  energy: "Énergie",
  story: "Histoire",
  checklist: "Checklist",
  rules: "Règles",
  promo: "Promo",
  other: "Autre",
  unknown: "Inconnu",
};

function Field({ label, value }: { label: string; value: string | null }) {
  return (
    <div className="flex justify-between gap-3 border-b border-bellamauve-100 py-1.5 text-sm">
      <span className="text-bellamauve-500">{label}</span>
      <span className={value ? "text-bellamauve-700" : "italic text-bellamauve-400"}>
        {value ?? "Inconnu"}
      </span>
    </div>
  );
}

/**
 * Case "possédée" + fiche carte en modale (image placeholder + infos +
 * proposition de variante). Démo locale uniquement (localStorage du
 * navigateur) : pas encore de compte ni d'inventaire serveur
 * (cf. docs/01-PRODUIT-FONCTIONNEL.md §4, V1). Aucune image de carte n'est
 * affichée : droits non clarifiés (AGENTS.md règle 3) — silhouette neutre.
 */
export function CardTile({
  card,
  seriesDateLabel,
}: {
  card: CardReference;
  seriesDateLabel: string;
}) {
  const [owned, setOwned] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);
  const [open, setOpen] = useState(false);
  const [addedVariants, setAddedVariants] = useState<string[]>([]);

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
          aria-label={`Ouvrir la fiche de ${card.name}`}
          className={`card-zoomable flex flex-col items-center gap-2 text-left transition ${
            owned ? "" : "opacity-50 grayscale"
          }`}
        >
          <span className="relative flex h-28 w-20 items-center justify-center rounded-lg border border-bellamauve-300 bg-bellapink-100 text-3xl">
            🐴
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
            <span className="block text-xs text-bellamauve-500">{card.numberRaw}</span>
          </span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => toggleOwned(!owned)}
            aria-pressed={owned}
            aria-label={owned ? "Retirer de la collection" : "Marquer comme possédée"}
            title={owned ? "Retirer de la collection" : "Marquer comme possédée"}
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
            aria-label={wishlisted ? "Retirer de la wishlist" : "Ajouter à la wishlist"}
            title={wishlisted ? "Retirer de la wishlist" : "Ajouter à la wishlist"}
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
              <div className="flex h-48 w-36 items-center justify-center rounded-lg border border-bellamauve-300 bg-bellapink-100 text-6xl">
                🐴
              </div>
            </div>
            <p className="text-center text-xs text-bellamauve-500">
              Image non disponible pour cette fiche (droits de visuel non clarifiés).
            </p>

            <div>
              <Field label="Numéro" value={card.numberRaw} />
              <Field label="Série / date" value={seriesDateLabel} />
              <Field label="Langue" value={card.language} />
              <Field label="Artiste" value={card.artist} />
              <Field label="Type" value={CARD_TYPE_LABEL[card.cardType]} />
              <Field label="Finition" value={card.finish} />
            </div>

            <label className="flex items-center gap-2 text-sm font-medium text-bellamauve-700">
              <input
                type="checkbox"
                className="h-4 w-4 accent-bellamauve-500"
                checked={owned}
                onChange={(e) => toggleOwned(e.target.checked)}
              />
              Je possède cette carte
            </label>

            {owned && (
              <div className="flex flex-col gap-2 border-t border-bellamauve-100 pt-3">
                <p className="text-xs text-bellamauve-500">
                  Ajouter aussi une autre version (démo locale) :
                </p>
                {["Version brillante", "Autre langue"].map((label) => {
                  const added = addedVariants.includes(label);
                  return (
                    <button
                      key={label}
                      type="button"
                      disabled={added}
                      onClick={() => setAddedVariants((prev) => [...prev, label])}
                      className="rounded-lg border border-bellamauve-400 bg-bellamauve-300/40 px-3 py-2 text-left text-sm text-bellamauve-700 hover:bg-bellamauve-300/70 disabled:opacity-50"
                    >
                      {added ? `✓ ${label} ajoutée` : `+ Ajouter : ${label}`}
                    </button>
                  );
                })}
              </div>
            )}

            <p className="text-xs text-bellamauve-400">
              Source :{" "}
              <a className="underline" href={card.sourceUrl} target="_blank" rel="noreferrer">
                {card.sourceUrl}
              </a>
            </p>
          </div>
        </Modal>
      )}
    </>
  );
}
