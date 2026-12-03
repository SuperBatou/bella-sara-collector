/**
 * Références de cartes — transcrites, pas inventées.
 * Source initiale : Bella Sara Wiki — "Second series" (index public partiel)
 * https://bellasara.wiki.gg/wiki/Second_series
 * Voir aussi : services/etl/data/seed_cards_wiki_excerpt.csv
 *
 * Champs `null` : la source ne les documente pas pour cette carte. Ne jamais
 * remplir par déduction (cf. AGENTS.md règle 6). La "date" d'une carte n'est
 * pas documentée carte par carte : on affiche la date de sa série (data/sets.ts).
 */

export type CardType =
  | "horse"
  | "energy"
  | "story"
  | "checklist"
  | "rules"
  | "promo"
  | "other"
  | "unknown";

export interface CardReference {
  setSlug: string;
  name: string;
  numberRaw: string;
  language: string | null;
  artist: string | null;
  cardType: CardType;
  finish: string | null;
  sourceUrl: string;
  note: string;
}

export const PARTIAL_CARD_REFERENCES: CardReference[] = [
  { setSlug: "second-series", name: "Angel", numberRaw: "59/97", language: null, artist: null, cardType: "horse", finish: null, sourceUrl: "https://bellasara.wiki.gg/wiki/Second_series", note: "Extrait partiel d'index public — pas une vérification d'édition/impression" },
  { setSlug: "second-series", name: "Balto", numberRaw: "60/97", language: null, artist: null, cardType: "horse", finish: null, sourceUrl: "https://bellasara.wiki.gg/wiki/Second_series", note: "Extrait partiel d'index public — pas une vérification d'édition/impression" },
  { setSlug: "second-series", name: "Bella", numberRaw: "61/97", language: null, artist: null, cardType: "horse", finish: null, sourceUrl: "https://bellasara.wiki.gg/wiki/Second_series", note: "Extrait partiel d'index public — pas une vérification d'édition/impression" },
  { setSlug: "second-series", name: "Bellisimo", numberRaw: "62/97", language: null, artist: null, cardType: "horse", finish: null, sourceUrl: "https://bellasara.wiki.gg/wiki/Second_series", note: "Extrait partiel d'index public — pas une vérification d'édition/impression" },
  { setSlug: "second-series", name: "Bello", numberRaw: "63/97", language: null, artist: null, cardType: "horse", finish: null, sourceUrl: "https://bellasara.wiki.gg/wiki/Second_series", note: "Extrait partiel d'index public — pas une vérification d'édition/impression" },
];

export function getCardsForSet(setSlug: string): CardReference[] {
  return PARTIAL_CARD_REFERENCES.filter((c) => c.setSlug === setSlug);
}

export function getCardCountForSet(setSlug: string): number {
  return getCardsForSet(setSlug).length;
}
