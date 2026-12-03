/**
 * Références de cartes partielles — transcrites, pas inventées.
 * Source : Bella Sara Wiki — "Second series" (index public partiel)
 * https://bellasara.wiki.gg/wiki/Second_series
 * Voir aussi : services/etl/data/seed_cards_wiki_excerpt.csv
 *
 * Langue, édition et finition sont volontairement `null` : la source ne les
 * documente pas. Ne jamais remplir ces champs par déduction (cf. AGENTS.md règle 6).
 */

export interface PartialCardReference {
  setSlug: string;
  name: string;
  numberRaw: string;
  language: string | null;
  finish: string | null;
  sourceUrl: string;
  note: string;
}

export const PARTIAL_CARD_REFERENCES: PartialCardReference[] = [
  { setSlug: "second-series", name: "Angel", numberRaw: "59/97", language: null, finish: null, sourceUrl: "https://bellasara.wiki.gg/wiki/Second_series", note: "Extrait partiel d'index public — pas une vérification d'édition/impression" },
  { setSlug: "second-series", name: "Balto", numberRaw: "60/97", language: null, finish: null, sourceUrl: "https://bellasara.wiki.gg/wiki/Second_series", note: "Extrait partiel d'index public — pas une vérification d'édition/impression" },
  { setSlug: "second-series", name: "Bella", numberRaw: "61/97", language: null, finish: null, sourceUrl: "https://bellasara.wiki.gg/wiki/Second_series", note: "Extrait partiel d'index public — pas une vérification d'édition/impression" },
  { setSlug: "second-series", name: "Bellisimo", numberRaw: "62/97", language: null, finish: null, sourceUrl: "https://bellasara.wiki.gg/wiki/Second_series", note: "Extrait partiel d'index public — pas une vérification d'édition/impression" },
  { setSlug: "second-series", name: "Bello", numberRaw: "63/97", language: null, finish: null, sourceUrl: "https://bellasara.wiki.gg/wiki/Second_series", note: "Extrait partiel d'index public — pas une vérification d'édition/impression" },
];

export function getCardsForSet(setSlug: string): PartialCardReference[] {
  return PARTIAL_CARD_REFERENCES.filter((c) => c.setSlug === setSlug);
}
