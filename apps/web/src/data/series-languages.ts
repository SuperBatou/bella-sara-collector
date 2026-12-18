/**
 * Langues disponibles par série (pas par carte individuelle : la source ne
 * documente pas, pour la plupart des séries, quelle carte précise existe dans
 * quelle langue — seulement l'ensemble des langues connues pour la série).
 * Sert uniquement à proposer les bonnes options dans le sélecteur "langue
 * possédée" de la fiche carte ; ne remplit jamais `CardReference.language`
 * (AGENTS.md règles 1 et 11 : ne pas confondre série et exemplaire, ne pas
 * inventer une langue précise par carte).
 *
 * Source : connaissance directe de la porteuse sur ses propres exemplaires,
 * communiquée le 06/12/2026 (`porteuse-connaissance-directe` dans
 * services/etl/sources.json). Voir docs/11-DECISIONS-ET-RISQUES.md (D026).
 * Séries non listées ici : langues non documentées, pas de sélecteur affiché.
 *
 * Ajouts du 18/12/2026 : `magical-chibis` (D037) déduit directement des
 * photos elle-même fournies (texte imprimé en allemand, vérifié sur un
 * échantillon couvrant toute la série) ; `plushie-promos`, `puzzle-promos`,
 * `happy-meal-promos`, `foals-2017-promos` (D038) d'après la connaissance
 * directe de la porteuse. `toy-promos` et les séries "certificate" : une
 * langue unique existe aussi mais n'est pas connue précisément —
 * volontairement absentes d'ici plutôt que d'en deviner une (AGENTS.md
 * règle 6).
 */

export const SERIES_LANGUAGES: Record<string, string[]> = {
  "first-series": ["English"],
  "second-series": ["English", "French", "Italian", "German", "Spanish", "Croatian", "Dutch"],
  "northern-lights": ["English"],
  "ancient-lights": ["English"],
  mythology: ["English", "French", "Italian", "German", "Spanish", "Dutch"],
  "native-lights": ["English"],
  "native-lights-eu": ["English", "French", "Italian", "German", "Dutch"],
  "magical-friends": ["English", "French", "Italian", "Spanish"],
  "baby-bella": ["English", "French", "Italian", "German"],
  treasures: ["English", "French", "German"],
  royalty: ["English", "French", "Italian", "German"],
  "bella-s-ball": ["English", "French", "Italian", "Spanish", "Dutch"],
  sunflowers: ["English", "French", "Dutch"],
  moonfairies: ["English", "French", "Dutch", "Italian", "German"],
  starlights: ["English", "French", "Italian", "German"],
  "spring-carnival": ["English", "French", "Czech", "Russian"],
  "summer-camp": ["English", "French", "Czech", "Russian"],
  "winter-festival": ["English", "French", "Czech", "Russian", "Polish"],
  "the-best-of-bella-sara": ["English", "French", "Italian", "German", "Dutch"],
  "herds-from-north-of-north": ["English", "French", "Czech"],
  foals: ["English"],
  "magical-chibis": ["German"],
  "plushie-promos": ["English"],
  "puzzle-promos": ["German"],
  "happy-meal-promos": ["French"],
  "foals-2017-promos": ["English"],
};

/** Langues connues pour une série, ou null si non documentées (pas de sélecteur). */
export function getAvailableLanguages(setSlug: string): string[] | null {
  return SERIES_LANGUAGES[setSlug] ?? null;
}

/**
 * Correspondance langue de l'interface → nom de langue utilisé dans
 * SERIES_LANGUAGES, pour proposer "langue principale" dans la modale de
 * langue (demande du 07/12/2026). Approximation : l'anglais "International"
 * ou "US" n'est pas déductible de la langue du navigateur, donc jamais
 * proposé comme langue principale.
 */
const LOCALE_TO_LANGUAGE: Record<string, string> = {
  fr: "French",
  en: "English",
  it: "Italian",
  nl: "Dutch",
  de: "German",
};

/** Nom de langue correspondant à la langue d'interface détectée, ou null si non reconnue. */
export function mainLanguageForLocale(locale: string): string | null {
  return LOCALE_TO_LANGUAGE[locale] ?? null;
}
