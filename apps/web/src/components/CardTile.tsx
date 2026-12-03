"use client";

import { useEffect, useState } from "react";
import { Modal } from "@/components/Modal";
import type { PartialCardReference } from "@/data/cards";

/**
 * Case "possédée" + modale de variante (brillante / autre langue).
 * Démo locale uniquement (localStorage du navigateur) : il n'y a pas encore
 * de compte ni d'inventaire serveur (cf. docs/01-PRODUIT-FONCTIONNEL.md §4, V1).
 * Aucune image de carte n'est affichée : droits non clarifiés (AGENTS.md règle 3),
 * on utilise un silhouette/placeholder neutre.
 */
export function CardTile({ card }: { card: PartialCardReference }) {
  const storageKey = `bella-sara-dex:owned:${card.setSlug}:${card.numberRaw}`;
  const [owned, setOwned] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [variantOpen, setVariantOpen] = useState(false);
  const [addedVariants, setAddedVariants] = useState<string[]>([]);

  useEffect(() => {
    setOwned(window.localStorage.getItem(storageKey) === "1");
  }, [storageKey]);

  useEffect(() => {
    window.localStorage.setItem(storageKey, owned ? "1" : "0");
  }, [storageKey, owned]);

  return (
    <>
      <div className="flex flex-col items-center gap-2 rounded-xl border border-bellamauve-300 bg-white/70 p-3">
        <button
          type="button"
          onClick={() => setZoomOpen(true)}
          className="card-zoomable flex h-28 w-20 items-center justify-center rounded-lg border border-bellamauve-300 bg-bellapink-100 text-3xl"
          aria-label={`Agrandir ${card.name}`}
        >
          🐴
        </button>
        <div className="text-center">
          <p className="text-sm font-medium text-bellamauve-700">{card.name}</p>
          <p className="text-xs text-bellamauve-500">{card.numberRaw}</p>
        </div>
        <label className="flex items-center gap-1 text-xs text-bellamauve-600">
          <input
            type="checkbox"
            className="h-4 w-4 accent-bellamauve-500"
            checked={owned}
            onChange={(e) => {
              setOwned(e.target.checked);
              if (e.target.checked) setVariantOpen(true);
            }}
          />
          Je l&rsquo;ai
        </label>
      </div>

      {zoomOpen && (
        <Modal title={card.name} onClose={() => setZoomOpen(false)}>
          <div className="flex flex-col items-center gap-3">
            <div className="flex h-56 w-40 items-center justify-center rounded-lg border border-bellamauve-300 bg-bellapink-100 text-6xl">
              🐴
            </div>
            <p className="text-sm text-bellamauve-600">
              N° {card.numberRaw} — image non disponible pour cette fiche (droits de
              visuel non clarifiés).
            </p>
          </div>
        </Modal>
      )}

      {variantOpen && (
        <Modal title={card.name} onClose={() => setVariantOpen(false)}>
          <div className="flex flex-col gap-3 text-sm text-bellamauve-700">
            <p>
              Version de base ajoutée · N° {card.numberRaw} ·{" "}
              {card.language ?? "langue inconnue"}
            </p>
            <p className="text-xs text-bellamauve-500">
              Ajouter aussi une autre version de cette carte (démo locale, pas encore
              reliée à un vrai compte) :
            </p>
            <div className="flex flex-col gap-2">
              {["Version brillante", "Autre langue"].map((label) => {
                const added = addedVariants.includes(label);
                return (
                  <button
                    key={label}
                    type="button"
                    disabled={added}
                    onClick={() => setAddedVariants((prev) => [...prev, label])}
                    className="rounded-lg border border-bellamauve-400 bg-bellamauve-300/40 px-3 py-2 text-left text-bellamauve-700 hover:bg-bellamauve-300/70 disabled:opacity-50"
                  >
                    {added ? `✓ ${label} ajoutée` : `+ Ajouter : ${label}`}
                  </button>
                );
              })}
            </div>
          </div>
        </Modal>
      )}
    </>
  );
}
