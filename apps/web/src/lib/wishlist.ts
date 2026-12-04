/**
 * Liste de souhaits "je la veux" — démo locale uniquement (localStorage du navigateur).
 * Pas de compte ni de backend pour l'instant (cf. docs/01-PRODUIT-FONCTIONNEL.md §4, V1).
 */

function storageKey(setSlug: string, numberRaw: string): string {
  return `bella-sara-dex:wishlist:${setSlug}:${numberRaw}`;
}

export function isCardWishlisted(setSlug: string, numberRaw: string): boolean {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(storageKey(setSlug, numberRaw)) === "1";
}

export function setCardWishlisted(
  setSlug: string,
  numberRaw: string,
  wishlisted: boolean
): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(storageKey(setSlug, numberRaw), wishlisted ? "1" : "0");
}
