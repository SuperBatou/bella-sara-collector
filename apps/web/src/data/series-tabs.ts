/**
 * Onglets de navigation pour une page de série, quand la porteuse documente
 * une répartition en catégories propre à cette série — demande du 08/12/2026
 * pour Native Lights (source `porteuse-connaissance-directe`, voir
 * docs/11-DECISIONS-ET-RISQUES.md, D028/D030).
 *
 * Les libellés d'onglet sont la catégorisation telle que communiquée (comme
 * un nom de série ou de carte : donnée, pas traduite par langue d'interface).
 *
 * Mise à jour du 08/12/2026 (D030) : les 17 cartes "S1/17"-"S17/17" sont les
 * versions brillantes des cartes 29-45 (champ `note` : "Shiny/foil version
 * of the corresponding Rare card.") — elles rejoignent l'onglet "Rares". Les
 * 3 cartes promo sans numéro déjà cataloguées (North America, anglais
 * uniquement) rejoignent l'onglet "Promos US". La porteuse indique que ce
 * dernier devrait compter 11 cartes au total (les rares du set international
 * publiées en promo aux USA) : seules 3 sont aujourd'hui transcrites dans
 * notre catalogue, les 8 autres restent non cataloguées (AGENTS.md règle 6 —
 * on ne les invente pas). L'onglet "Promos" (Keetowah, Nisqually) reste sans
 * carte cataloguée ; la porteuse a précisé la langue de chacune, affichée en
 * attendant une transcription complète.
 */

import type { CardReference } from "./cards";

export interface KnownUncataloguedCard {
  name: string;
  languages: string[];
}

export interface SeriesTabDef {
  id: string;
  label: string;
  match: (card: CardReference) => boolean;
  /** Cartes connues (nom, langues) mais pas encore transcrites dans le catalogue. */
  knownUncataloguedCards?: KnownUncataloguedCard[];
  /** Précision affichée sous l'onglet, par ex. sur le nombre de cartes manquantes. */
  note?: string;
}

function numberedRange(min: number, max: number) {
  return (card: CardReference) => {
    const m = /^(\d+)\/\d+$/.exec(card.numberRaw);
    if (!m) return false;
    const n = Number(m[1]);
    return n >= min && n <= max;
  };
}

function shinyRange(max: number) {
  return (card: CardReference) => {
    const m = /^S(\d+)\/(\d+)$/.exec(card.numberRaw);
    if (!m) return false;
    return Number(m[2]) === max;
  };
}

export const SERIES_TABS: Record<string, SeriesTabDef[]> = {
  "native-lights": [
    {
      id: "communes",
      label: "Communes",
      match: numberedRange(1, 28),
    },
    {
      id: "rares",
      label: "Rares",
      match: (card) => numberedRange(29, 45)(card) || shinyRange(17)(card),
    },
    {
      id: "promos-us-eu",
      label: "Promos US / Rares EU",
      match: (card) => card.cardType === "promo" && card.numberRaw === "",
      note: "11 cartes connues (rares du set international publiées en promo aux USA), 3 transcrites pour l'instant.",
    },
    {
      id: "objets",
      label: "Objets",
      match: numberedRange(46, 55),
    },
    {
      id: "promos-nommees",
      label: "Promos",
      match: () => false,
      knownUncataloguedCards: [
        { name: "Keetowah", languages: ["English"] },
        { name: "Nisqually", languages: ["English", "Italian", "Dutch"] },
      ],
    },
  ],
};

/** Onglets d'une série, ou null si elle n'en a pas de documentés. */
export function getSeriesTabs(setSlug: string): SeriesTabDef[] | null {
  return SERIES_TABS[setSlug] ?? null;
}
