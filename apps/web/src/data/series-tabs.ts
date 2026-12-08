/**
 * Onglets de navigation pour une page de série, quand la porteuse documente
 * une répartition en catégories propre à cette série — demande du 08/12/2026
 * pour Native Lights (source `porteuse-connaissance-directe`, voir
 * docs/11-DECISIONS-ET-RISQUES.md, D028).
 *
 * Les libellés d'onglet sont la catégorisation telle que communiquée (comme
 * un nom de série ou de carte : donnée, pas traduite par langue d'interface).
 *
 * Deux des 5 catégories annoncées ("Promos US / Rares EU", "Promos :
 * Keetowah, Nisqually") ne correspondent à aucune carte de notre catalogue
 * actuel (ni par nom, ni par numéro) : on affiche l'onglet vide avec une
 * mention explicite plutôt que d'inventer les cartes qui iraient dedans
 * (AGENTS.md règles 6 et 11). Les cartes déjà cataloguées qui ne
 * correspondent à aucune des 5 catégories (17 cartes "S1/17"-"S17/17",
 * doublons nommés des cartes 29-45, + 3 cartes promo sans nom précis) restent
 * visibles dans un onglet "Autres", à la demande explicite de la porteuse de
 * ne pas y toucher en attendant une source plus précise.
 */

export interface SeriesTabDef {
  id: string;
  label: string;
  match: (numberRaw: string) => boolean;
  /** true si la catégorie est connue mais qu'aucune carte n'est encore cataloguée pour elle. */
  knownButUncatalogued?: boolean;
}

function numberedRange(min: number, max: number) {
  return (numberRaw: string) => {
    const m = /^(\d+)\/\d+$/.exec(numberRaw);
    if (!m) return false;
    const n = Number(m[1]);
    return n >= min && n <= max;
  };
}

export const SERIES_TABS: Record<string, SeriesTabDef[]> = {
  "native-lights": [
    { id: "communes", label: "Communes", match: numberedRange(1, 28) },
    { id: "rares-us", label: "Rares US", match: numberedRange(29, 45) },
    {
      id: "promos-us-eu",
      label: "Promos US / Rares EU",
      match: () => false,
      knownButUncatalogued: true,
    },
    { id: "objets", label: "Objets", match: numberedRange(46, 55) },
    {
      id: "promos-nommees",
      label: "Promos (Keetowah, Nisqually)",
      match: () => false,
      knownButUncatalogued: true,
    },
  ],
};

/** Onglets d'une série, ou null si elle n'en a pas de documentés. */
export function getSeriesTabs(setSlug: string): SeriesTabDef[] | null {
  return SERIES_TABS[setSlug] ?? null;
}
