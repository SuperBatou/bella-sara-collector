/**
 * Suivi "je la possède" — démo locale uniquement (localStorage du navigateur).
 * Pas de compte ni de backend pour l'instant (cf. docs/01-PRODUIT-FONCTIONNEL.md §4, V1).
 */

function storageKey(setSlug: string, numberRaw: string): string {
  return `bella-sara-dex:owned:${setSlug}:${numberRaw}`;
}

export function isCardOwned(setSlug: string, numberRaw: string): boolean {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(storageKey(setSlug, numberRaw)) === "1";
}

export function setCardOwned(setSlug: string, numberRaw: string, owned: boolean): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(storageKey(setSlug, numberRaw), owned ? "1" : "0");
}

export function countOwnedForSet(
  setSlug: string,
  cards: { numberRaw: string }[]
): number {
  if (typeof window === "undefined") return 0;
  return cards.filter((c) => isCardOwned(setSlug, c.numberRaw)).length;
}
