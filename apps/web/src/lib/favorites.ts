/**
 * Cartes "favorites/prioritaires" dans la wishlist — démo locale uniquement
 * (localStorage), comme le reste de la possession/wishlist. Demande du
 * 07/12/2026 : étoile à côté de ✓/♥, indépendante des deux (une carte peut
 * être en wishlist ET favorite en même temps, c'est même le seul endroit où
 * l'étoile est affichée).
 */

function storageKey(setSlug: string, numberRaw: string): string {
  return `bella-sara-dex:favorite:${setSlug}:${numberRaw}`;
}

export function isCardFavorite(setSlug: string, numberRaw: string): boolean {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(storageKey(setSlug, numberRaw)) === "1";
}

export function setCardFavorite(setSlug: string, numberRaw: string, favorite: boolean): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(storageKey(setSlug, numberRaw), favorite ? "1" : "0");
}
