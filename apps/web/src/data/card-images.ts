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
