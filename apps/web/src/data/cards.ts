/**
 * Références de cartes — transcrites depuis les pages de série du wiki,
 * pas inventées. Généré le 04/12/2026 par `services/etl` (source
 * "wiki-series-pages") à partir des 33 pages liées depuis
 * https://bellasara.wiki.gg/wiki/Card_Series (onglet anglais uniquement,
 * pas de pages de carte individuelles).
 *
 * Champs `null` : la source ne les documente pas pour cette carte. Ne jamais
 * remplir par déduction (cf. AGENTS.md règle 6). La "date" d'une carte n'est
 * pas documentée carte par carte : on affiche la date de sa série (data/sets.ts).
 *
 * IMPORTANT — voir docs/11-DECISIONS-ET-RISQUES.md (journal du 04/12/2026)
 * avant de présenter une série comme complète : plusieurs séries ont un
 * total affiché par le wiki différent de son propre tableau de cartes, et
 * plusieurs pages très longues n'ont été lues que partiellement (onglets
 * non anglais, certaines sections Energy). `src/data/series-meta.generated.json`
 * détaille ces réserves série par série.
 *
 * Pour régénérer : voir le script de consolidation utilisé pour cette
 * extraction (non committé, scratch de session) + `services/etl/data/seed_cards_wiki_series_pages.csv`
 * + `python bella_import.py import-file ... --kind cards`.
 */
import generatedCards from "./cards.generated.json";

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

export const ALL_CARDS: CardReference[] = generatedCards as CardReference[];

export function getCardsForSet(setSlug: string): CardReference[] {
  return ALL_CARDS.filter((c) => c.setSlug === setSlug);
}

export function getCardCountForSet(setSlug: string): number {
  return getCardsForSet(setSlug).length;
}
