/**
 * Séries/sous-séries Bella Sara — données transcrites, pas inventées.
 * Source : Bella Sara Wiki — "Card Series", révision du 21/06/2026 (oldid 106271)
 * https://bellasara.wiki.gg/wiki/Card_Series
 * Voir aussi : services/etl/data/seed_sets.csv (fichier de référence versionné)
 *
 * `month` est `null` quand la page source ne précise pas le mois ; ces séries
 * sont alors classées en fin de leur année plutôt qu'au hasard (cf. tri ci-dessous).
 * Ne pas ajouter de série ici sans mettre à jour le seed ETL et sa source.
 */

export type SetType = "bella_series" | "main" | "promo" | "certificate" | "unconfirmed";
export type ReleaseStatus = "released" | "unreleased" | "unconfirmed";

export interface CardSet {
  slug: string;
  name: string;
  setType: SetType;
  year: number;
  month: number | null;
  dateLabel: string;
  status: ReleaseStatus;
  regionNote?: string;
  sourceUrl: string;
  /**
   * Total connu par la porteuse pour l'affichage de la jauge de progression
   * (`SeriesList.tsx`), quand il diffère du nombre de cartes réellement
   * transcrites/nommées (`getCountableCardsForSet`). Ne remplace jamais les
   * cartes elles-mêmes : utilisé uniquement pour ne pas afficher un
   * dénominateur trompeur tant que la liste complète des noms n'est pas
   * connue (AGENTS.md règles 6 et 11 — ne pas inventer de carte).
   */
  declaredTotal?: number;
}

const SOURCE_URL = "https://bellasara.wiki.gg/wiki/Card_Series";

/**
 * Abréviations de mois sur 3 lettres par langue (ajout i18n du 04/12/2026).
 * "Jun"/"Jul" restent utilisés en français pour désambiguïser Juin/Juillet.
 */
const MONTH_ABBR: Record<string, Record<number, string>> = {
  fr: { 1: "Jan", 2: "Fév", 3: "Mar", 4: "Avr", 5: "Mai", 6: "Jun", 7: "Jul", 8: "Aoû", 9: "Sep", 10: "Oct", 11: "Nov", 12: "Déc" },
  en: { 1: "Jan", 2: "Feb", 3: "Mar", 4: "Apr", 5: "May", 6: "Jun", 7: "Jul", 8: "Aug", 9: "Sep", 10: "Oct", 11: "Nov", 12: "Dec" },
  it: { 1: "Gen", 2: "Feb", 3: "Mar", 4: "Apr", 5: "Mag", 6: "Giu", 7: "Lug", 8: "Ago", 9: "Set", 10: "Ott", 11: "Nov", 12: "Dic" },
  nl: { 1: "Jan", 2: "Feb", 3: "Mrt", 4: "Apr", 5: "Mei", 6: "Jun", 7: "Jul", 8: "Aug", 9: "Sep", 10: "Okt", 11: "Nov", 12: "Dec" },
  de: { 1: "Jan", 2: "Feb", 3: "Mär", 4: "Apr", 5: "Mai", 6: "Jun", 7: "Jul", 8: "Aug", 9: "Sep", 10: "Okt", 11: "Nov", 12: "Dez" },
};

/** Nom de mois sur 3 lettres (demandé le 04/12/2026), traduit par langue ; sans mois connu, garde le libellé source (français) tel quel. */
export function formatDateLabel(set: CardSet, locale: string = "fr"): string {
  if (set.month !== null) {
    const abbr = (MONTH_ABBR[locale] ?? MONTH_ABBR.fr)[set.month];
    return `${abbr} ${set.year}`;
  }
  return set.dateLabel;
}

export const SETS: CardSet[] = [
  { slug: "bella-silver", name: "Bella Silver", setType: "bella_series", year: 2005, month: 9, dateLabel: "Septembre 2005", status: "released", regionNote: "Exclusive Danemark / Suède / Norvège", sourceUrl: SOURCE_URL },
  { slug: "bella-gold", name: "Bella Gold", setType: "bella_series", year: 2005, month: 12, dateLabel: "Décembre 2005", status: "released", regionNote: "Exclusive Danemark / Suède / Norvège", sourceUrl: SOURCE_URL },
  { slug: "bella-copper", name: "Bella Copper", setType: "bella_series", year: 2006, month: 3, dateLabel: "Mars 2006", status: "released", regionNote: "Exclusive Danemark / Suède / Norvège", sourceUrl: SOURCE_URL },
  { slug: "bella-wise-warriors", name: "Bella Wise Warriors", setType: "bella_series", year: 2006, month: 10, dateLabel: "Octobre 2006", status: "released", regionNote: "Exclusive Danemark / Suède / Norvège", sourceUrl: SOURCE_URL },
  { slug: "first-series", name: "First Series", setType: "main", year: 2006, month: 10, dateLabel: "Octobre 2006", status: "released", sourceUrl: SOURCE_URL },
  { slug: "second-series", name: "Second Series", setType: "main", year: 2007, month: 3, dateLabel: "Mars 2007", status: "released", sourceUrl: "https://bellasara.wiki.gg/wiki/Second_series" },
  { slug: "northern-lights", name: "Northern Lights", setType: "main", year: 2007, month: 6, dateLabel: "Juin 2007", status: "released", sourceUrl: SOURCE_URL },
  { slug: "plushie-promos", name: "Plushie Promos", setType: "promo", year: 2007, month: null, dateLabel: "2007", status: "released", sourceUrl: SOURCE_URL },
  { slug: "ancient-lights", name: "Ancient Lights", setType: "main", year: 2007, month: 10, dateLabel: "Octobre 2007", status: "released", sourceUrl: SOURCE_URL },
  { slug: "mythology", name: "Mythology", setType: "main", year: 2007, month: 11, dateLabel: "Novembre 2007", status: "released", sourceUrl: SOURCE_URL },
  { slug: "native-lights", name: "Native Lights (US)", setType: "main", year: 2008, month: 3, dateLabel: "Mars 2008", status: "released", sourceUrl: SOURCE_URL },
  { slug: "native-lights-eu", name: "Native Lights (EU)", setType: "main", year: 2008, month: 3, dateLabel: "Mars 2008", status: "released", sourceUrl: SOURCE_URL, declaredTotal: 65 },
  { slug: "magical-friends", name: "Magical Friends (US)", setType: "main", year: 2008, month: 6, dateLabel: "Juin 2008", status: "released", sourceUrl: SOURCE_URL },
  { slug: "magical-friends-eu", name: "Magical Friends (EU)", setType: "main", year: 2008, month: 6, dateLabel: "Juin 2008", status: "released", sourceUrl: SOURCE_URL },
  { slug: "puzzle-promos", name: "Puzzle Promos", setType: "promo", year: 2008, month: null, dateLabel: "2008", status: "released", sourceUrl: SOURCE_URL },
  { slug: "baby-bella", name: "Baby Bella (US)", setType: "main", year: 2008, month: 10, dateLabel: "Octobre 2008", status: "released", sourceUrl: SOURCE_URL },
  { slug: "baby-bella-eu", name: "Baby Bella (EU)", setType: "main", year: 2008, month: 10, dateLabel: "Octobre 2008", status: "released", sourceUrl: SOURCE_URL },
  { slug: "treasures", name: "Treasures", setType: "main", year: 2009, month: 1, dateLabel: "Janvier 2009", status: "released", sourceUrl: SOURCE_URL },
  { slug: "royalty", name: "Royalty", setType: "main", year: 2009, month: 6, dateLabel: "Juin 2009", status: "released", sourceUrl: SOURCE_URL },
  { slug: "toy-promos", name: "Toy Promos", setType: "promo", year: 2009, month: null, dateLabel: "2009", status: "released", sourceUrl: SOURCE_URL },
  { slug: "bella-s-ball", name: "Bella's Ball", setType: "main", year: 2009, month: 10, dateLabel: "Octobre 2009", status: "released", sourceUrl: SOURCE_URL },
  { slug: "sunflowers", name: "Sunflowers", setType: "main", year: 2010, month: 3, dateLabel: "Mars 2010", status: "released", sourceUrl: SOURCE_URL },
  { slug: "moonfairies", name: "Moonfairies", setType: "main", year: 2010, month: 6, dateLabel: "Juin 2010", status: "released", sourceUrl: SOURCE_URL },
  { slug: "starlights", name: "Starlights", setType: "main", year: 2010, month: 10, dateLabel: "Octobre 2010", status: "released", sourceUrl: SOURCE_URL },
  { slug: "baby-bella-certificates", name: "Baby Bella Certificates", setType: "certificate", year: 2010, month: null, dateLabel: "2010", status: "released", sourceUrl: SOURCE_URL },
  { slug: "dreamriders-certificates", name: "Dreamriders Certificates", setType: "certificate", year: 2010, month: null, dateLabel: "2010", status: "released", sourceUrl: SOURCE_URL },
  { slug: "spring-carnival", name: "Spring Carnival", setType: "main", year: 2011, month: 2, dateLabel: "Février 2011", status: "released", sourceUrl: SOURCE_URL },
  { slug: "happy-meal-promos", name: "Happy Meal Promos", setType: "promo", year: 2011, month: 2, dateLabel: "Février 2011", status: "released", sourceUrl: SOURCE_URL },
  { slug: "summer-camp", name: "Summer Camp", setType: "main", year: 2011, month: 5, dateLabel: "Mai 2011", status: "released", sourceUrl: SOURCE_URL },
  { slug: "winter-festival", name: "Winter Festival", setType: "main", year: 2011, month: 10, dateLabel: "Octobre 2011", status: "released", sourceUrl: SOURCE_URL },
  { slug: "the-best-of-bella-sara", name: "The Best of Bella Sara", setType: "main", year: 2012, month: 2, dateLabel: "Février 2012", status: "released", sourceUrl: SOURCE_URL },
  { slug: "magical-chibis", name: "Magical Chibis", setType: "main", year: 2012, month: 6, dateLabel: "Juin 2012", status: "released", sourceUrl: SOURCE_URL },
  { slug: "halloween-promos", name: "Halloween Promos", setType: "promo", year: 2012, month: null, dateLabel: "2012", status: "unconfirmed", sourceUrl: SOURCE_URL },
  { slug: "herds-from-north-of-north", name: "Herds from North of North", setType: "main", year: 2012, month: 10, dateLabel: "Octobre 2012", status: "released", sourceUrl: SOURCE_URL },
  { slug: "foals", name: "Foals", setType: "main", year: 2013, month: null, dateLabel: "Printemps 2013 (annoncée, non sortie)", status: "unreleased", sourceUrl: SOURCE_URL },
  { slug: "foals-2017-promos", name: "Foals - 2017 Promos", setType: "promo", year: 2017, month: null, dateLabel: "2017", status: "released", sourceUrl: SOURCE_URL },
];

/** Tri chronologique réel (année puis mois ; mois inconnu = fin d'année), jamais alphabétique. */
export function setsInChronologicalOrder(): CardSet[] {
  return [...SETS].sort((a, b) => {
    const ak = a.year * 100 + (a.month ?? 13);
    const bk = b.year * 100 + (b.month ?? 13);
    return ak - bk;
  });
}

/**
 * Les séries "certificate" (Baby Bella Certificates, Dreamriders
 * Certificates) suivent le même regroupement que les promos, à la demande
 * du 07/12/2026 (D029) : ni catalogue principal, ni promo au sens strict,
 * mais pas non plus mêlées à l'ordre chronologique des séries principales.
 */
function isPromoGroup(set: CardSet): boolean {
  return set.setType === "promo" || set.setType === "certificate";
}

/**
 * Cartes promo (et séries "certificate", D029) remontées en tête de liste si
 * l'utilisateur active le module (cf. docs/05-UX-UI-ET-PARCOURS.md §3, D011).
 * Le reste garde l'ordre chronologique.
 */
export function setsWithPromosFirst(): CardSet[] {
  const ordered = setsInChronologicalOrder();
  const promos = ordered.filter(isPromoGroup);
  const others = ordered.filter((s) => !isPromoGroup(s));
  return [...promos, ...others];
}

/**
 * Par défaut (D026, étendu D029) : séries promo et "certificate" regroupées
 * tout en bas, à part, plutôt que mélangées par ordre chronologique au reste
 * — seul l'ordre entre elles reste chronologique. Inverse de
 * `setsWithPromosFirst` (module "remonter en tête").
 */
export function setsWithPromosLast(): CardSet[] {
  const ordered = setsInChronologicalOrder();
  const promos = ordered.filter(isPromoGroup);
  const others = ordered.filter((s) => !isPromoGroup(s));
  return [...others, ...promos];
}

export function getSetBySlug(slug: string): CardSet | undefined {
  return SETS.find((s) => s.slug === slug);
}
