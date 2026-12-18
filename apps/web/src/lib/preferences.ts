/**
 * Préférence d'affichage "remonter les promos en tête" : une case par page
 * (accueil, et une par série), chacune mémorisée indépendamment — avant le
 * 18/12/2026 une seule clé était partagée partout (demande du 06/12/2026),
 * ce qui cochait/décochait toutes les pages à la fois (D038, demande de la
 * porteuse du 18/12/2026 : pouvoir cocher certaines séries et pas d'autres).
 */
export function promosFirstStorageKey(scope: "home" | string): string {
  return scope === "home"
    ? "bella-sara-dex:promos-en-tete:home"
    : `bella-sara-dex:promos-en-tete:series:${scope}`;
}
