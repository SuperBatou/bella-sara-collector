/**
 * Suivi "je la possède" — démo locale uniquement (localStorage du navigateur).
 * Pas de compte ni de backend pour l'instant (cf. docs/01-PRODUIT-FONCTIONNEL.md §4, V1).
 *
 * Depuis le 06/12/2026, une carte peut être possédée dans plusieurs langues à
 * la fois (quand la série documente ses langues disponibles, cf.
 * data/series-languages.ts) : `owned-langs:*` garde la liste des langues
 * cochées, synchronisée avec le drapeau simple `owned:*` (possédée dans au
 * moins une langue, ou langue non précisée).
 */

function storageKey(setSlug: string, numberRaw: string): string {
  return `bella-sara-dex:owned:${setSlug}:${numberRaw}`;
}

function languagesKey(setSlug: string, numberRaw: string): string {
  return `bella-sara-dex:owned-langs:${setSlug}:${numberRaw}`;
}

export function isCardOwned(setSlug: string, numberRaw: string): boolean {
  if (typeof window === "undefined") return false;
  if (window.localStorage.getItem(storageKey(setSlug, numberRaw)) === "1") return true;
  return getOwnedLanguages(setSlug, numberRaw).length > 0;
}

export function setCardOwned(setSlug: string, numberRaw: string, owned: boolean): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(storageKey(setSlug, numberRaw), owned ? "1" : "0");
  if (!owned) {
    window.localStorage.removeItem(languagesKey(setSlug, numberRaw));
  }
}

/** Langues cochées comme possédées pour cette carte (liste vide si aucune ou non précisée). */
export function getOwnedLanguages(setSlug: string, numberRaw: string): string[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(languagesKey(setSlug, numberRaw));
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/** Coche/décoche une langue possédée ; garde `owned:*` synchronisé (possédée dès qu'au moins une langue est cochée). */
export function setCardLanguageOwned(
  setSlug: string,
  numberRaw: string,
  language: string,
  owned: boolean
): void {
  if (typeof window === "undefined") return;
  const current = new Set(getOwnedLanguages(setSlug, numberRaw));
  if (owned) current.add(language);
  else current.delete(language);
  window.localStorage.setItem(languagesKey(setSlug, numberRaw), JSON.stringify([...current]));
  window.localStorage.setItem(storageKey(setSlug, numberRaw), current.size > 0 ? "1" : "0");
}

export function countOwnedForSet(
  setSlug: string,
  cards: { numberRaw: string }[]
): number {
  if (typeof window === "undefined") return 0;
  return cards.filter((c) => isCardOwned(setSlug, c.numberRaw)).length;
}
