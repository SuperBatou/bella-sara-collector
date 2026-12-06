/**
 * Photos de cartes fournies par la porteuse du projet (ses propres
 * exemplaires photographiés), associées carte par carte.
 *
 * Bella Silver (06/12/2026) : archive de 45 photos HEIC (IMG_4216 → IMG_4260,
 * prises le 04/12/2026 entre 19:48 et 19:53). L'ordre de prise de vue
 * correspond exactement à l'ordre du site (alphabétique wiki) ; chaque
 * association a été vérifiée sur le nom imprimé de la carte. Conversion en
 * JPEG 640 px, métadonnées EXIF (dont GPS) retirées. Voir
 * docs/11-DECISIONS-ET-RISQUES.md (D023).
 *
 * Bella Wise Warriors (06/12/2026) : archive de 46 photos HEIC
 * (IMG_4491 → IMG_4536). L'ordre de prise de vue ne suit pas exactement
 * l'ordre alphabétique du wiki (deux inversions : Rubin/Resident et
 * Sun/Stribes) ; chaque association a donc été vérifiée individuellement
 * sur le nom imprimé de la carte plutôt que déduite de l'ordre. Seules 46
 * des 57 références de la série sont couvertes (les 10 cartes
 * « équipement » et la carte de félicitations n'ont pas été photographiées).
 * Même traitement JPEG 640 px sans EXIF/GPS. Voir
 * docs/11-DECISIONS-ET-RISQUES.md (D025).
 *
 * Clé : setSlug → numberRaw (identifiant stable de la carte dans cards.ts).
 */
import generated from "./card-images.generated.json";

export interface CardImage {
  /** Chemin public, sans basePath. */
  src: string;
  /** Nom du fichier d'origine fourni (traçabilité). */
  photo: string;
}

const CARD_IMAGES = generated as Record<string, Record<string, CardImage>>;

const basePath = process.env.NEXT_BASE_PATH || "";

/** URL de la photo de la carte, ou null si aucune photo n'est disponible. */
export function getCardImageUrl(setSlug: string, numberRaw: string): string | null {
  const image = CARD_IMAGES[setSlug]?.[numberRaw];
  return image ? `${basePath}${image.src}` : null;
}
