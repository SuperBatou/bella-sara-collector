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
import type { CardSet } from "./sets";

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

/**
 * Détecte les cartes brillantes/foil par leur numéro source ("S12/17",
 * "F3/9"…) : le wiki les transcrit comme des entrées séparées d'une carte de
 * base numérotée normalement dans la même série. Vérifié le 08/12/2026 sur
 * les 773 cartes concernées : leur nom correspond toujours à une carte de
 * base existante (aucune exception), et le champ `finish`, quand renseigné,
 * décrit explicitement un foil/brillant. Les préfixes "P"/"PS" (promo) et
 * "L" (carte lenticulaire) et "st" (story) sont volontairement exclus : ce
 * ne sont pas des brillantes. Contrairement aux notes en texte libre (trop
 * peu fiables, cf. D026), ce motif de numérotation est un signal structurel
 * de la source elle-même, pas une déduction — AGENTS.md règle 6.
 */
export function isShinyCard(card: Pick<CardReference, "numberRaw">): boolean {
  return /^[SF]\d+\/\d+$/.test(card.numberRaw);
}

/**
 * Cartes comptées dans la jauge de progression : à l'intérieur d'une série
 * principale, les cartes promo (`cardType === "promo"`, champ fiable et déjà
 * documenté, D026) sont exclues du décompte (ex. le Tao promo de Bella Wise
 * Warriors). Les séries qui SONT elles-mêmes des séries promo (`setType ===
 * "promo"`, ex. Plushie Promos) gardent toutes leurs cartes : rien à exclure.
 * Depuis le 08/12/2026 (D029), les cartes brillantes/foil (`isShinyCard`)
 * sont aussi exclues partout : une série annoncée à 55 cartes ne doit plus
 * afficher un total doublé (ex. 110/120) à cause de ses doublons brillants.
 */
export function getCountableCardsForSet(set: Pick<CardSet, "slug" | "setType">): CardReference[] {
  const cards = getCardsForSet(set.slug).filter((c) => !isShinyCard(c));
  if (set.setType === "promo") return cards;
  return cards.filter((c) => c.cardType !== "promo");
}

export function getCardCountForSet(setSlug: string): number {
  return getCardsForSet(setSlug).length;
}
