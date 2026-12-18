/**
 * Marque un espace visuel entre deux sous-groupes de cartes d'une série
 * (normales / brillantes / objets / stickers...), sans toucher à leur ordre
 * ni à leur classement (`cardType` inchangé, aucune carte déplacée au-delà
 * du réordonnancement déjà fait dans cards.generated.json). Clé : setSlug →
 * ensemble de `numberRaw` après lesquelles insérer l'espace (la carte dont le
 * `numberRaw` est listée est la DERNIÈRE du sous-groupe qui précède l'espace).
 *
 * Volontairement explicite plutôt que déduit d'un motif (ex. préfixe "S") :
 * certaines séries ont des sous-groupes qui ne suivent aucun motif commun
 * (ex. les 5 "brillantes" de Bella Wise Warriors, nommées individuellement,
 * pas préfixées). Demande de la porteuse du 18/12/2026 (D038).
 */
export const GROUP_GAP_AFTER: Record<string, Set<string>> = {
  "bella-wise-warriors": new Set(["unnumbered (wiki 50/50)"]), // après les 10 objets, avant les 5 brillantes (Cajus...)
  "first-series": new Set(["55/55"]), // avant les brillantes F1/9...
  "second-series": new Set(["97/97"]), // avant de futures brillantes (pas encore cataloguées)
  "northern-lights": new Set(["55/55"]), // avant les brillantes S1/17...
  "ancient-lights": new Set(["55/55"]), // avant les brillantes S1/17...
  treasures: new Set(["55/55", "S55/55"]), // normales | brillantes | stickers
  royalty: new Set(["55/55", "S55/55"]), // normales | brillantes | stickers
};
