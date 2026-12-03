# 08 — Roadmap exécutable et backlog

**Convention :** `P0` bloquant, `P1` important, `P2` ultérieur. Pas de calendrier fictif ; chaque jalon est franchi par ses **critères de sortie**.

## Jalon A — Droits, échantillons et socle (pré-V0)

- [ ] **P0** Créer dépôt Git, README, licence du code (à choisir), templates issues/PR, CI.
- [ ] **P0** Valider le schéma `source`, droits par type d'asset, code de conduite de l'import.
- [ ] **P0** Contacter responsables Bella SaraRCHIVE, Bella Sara Wiki, CCG Trader, Unofficial Database, Bella Sara Company ApS ; tracer les réponses.
- [ ] **P0** Constituer **un petit lot documentaire autorisé** couvrant plusieurs langues, numérotations, foils et promos ; pas de collecte massive avant autorisations.
- [ ] **P0** Décider hébergeur PostgreSQL, auth, stockage, coûts, pays de stockage et sauvegardes.
- [ ] **P0** Écrire tests sur identifiants, alias, conflits et droits des images.

**Sortie :** accès légal documenté à au moins une source utile, échantillon reproductible, migration de schéma et pipeline exécutable localement.

## Jalon B — Agrégation internationale (V0 données)

- [ ] **P0** Connecteurs de jeux de données autorisés (CSV/JSON/API/dump).
- [ ] **P0** Index familles/séries, éditions, sous-ensembles de listes officielles et promos.
- [ ] **P0** Normalisation langues, pays, numéros et finitions sans perte des valeurs brutes.
- [ ] **P0** Historique `source_records`, contrôle de doublons, journal de décisions, import idempotent.
- [ ] **P0** Détection des collisions et page d'inspection ; mode « simulation » avant publication.
- [ ] **P0** Vérifier sur un lot de test les erreurs de fusion entre FR/EN/DE et foil standard/star/flat.
- [ ] **P1** Traitement de checklists PDF textuelles avec attribution.
- [ ] **P1** Images sous licence/permission et placeholders systématiques.

**Sortie :** réimporter deux fois les mêmes sources ne crée aucun nouveau doublon ; 100 % des données publiées possèdent une provenance et un statut de droits.

## Jalon C — Explorateur (V0 interface)

- [ ] **P0** Catalogue, série, fiche d'impression, recherche et filtres.
- [ ] **P0** Liens variantes et avertissement sur incertitudes.
- [ ] **P0** UI FR/EN et responsive ; indexation SEO des fiches publiques.
- [ ] **P0** Administration revue et validation groupée.
- [ ] **P1** Signalement utilisateur documenté ; corrections historisées.

**Sortie :** un visiteur retrouve une impression identifiée et distingue ses variantes ; une experte résout un conflit sans édition SQL manuelle.

## Jalon D — Collections (V1)

- [ ] **P0** Auth, rôles et contrôles serveur ; inventaire **privé par défaut**.
- [ ] **P0** Ajout simple / en lot, quantité, état par exemplaire, doubles, souhaits.
- [ ] **P0** Export CSV/JSON et suppression de compte.
- [ ] **P0** Import CSV/XLSX avec aperçu, correspondances candidates et validation utilisateur.
- [ ] **P1** Albums/classeurs virtuels, partage volontaire et cartes non identifiées.
- [ ] **P1** Synchronisation PWA et tolérance à une connexion instable (sans promettre offline complet).

**Sortie :** utiliser sa collection n'exige pas de saisie fastidieuse ; aucun utilisateur n'accède à l'inventaire privé d'un autre.

## Jalon E — Cotations (V2)

- [ ] **P0** Modèle ventes/prix demandés/opinions séparés.
- [ ] **P0** Références de prix admissibles, preuves anonymisées, contrôle des doublons.
- [ ] **P0** Fourchettes et niveaux de fiabilité, absence d'estimation si peu de données.
- [ ] **P1** Conversion de devise avec cours datés, transparence frais.
- [ ] **P1** Valeur partielle de collection et taux de couverture des cotes.

**Sortie :** aucun prix demandé ne devient une « vente confirmée » ; la provenance et l'incertitude sont visibles.

## Jalon F — Vente / échanges (V3)

- [ ] **P0** Brouillons à partir des exemplaires réels, photos propres, état, quantité.
- [ ] **P0** Lots intelligents et description exportable multi-langues.
- [ ] **P0** Inventaire verrouillé sur les cartes réservées/vendues.
- [ ] **P1** OAuth eBay et publication/gestion via API si comptes et permissions admissibles.
- [ ] **P1** Générateur Vinted pour usage manuel ; Pro API seulement pour comptes autorisés.
- [ ] **P1** Comparateur d'échanges opt-in ; annonces internes sans paiement au départ.
- [ ] **P2** Paiement interne seulement après étude juridique et PSP.

**Sortie :** préparer un lot en quelques clics, sans perte de précision de variante ni vente en double.

## Jalon G — Photo (V4)

- [ ] **P1** Prototype identification recto à partir du catalogue licite.
- [ ] **P1** OCR du numéro, classement visuel et candidats avec scores.
- [ ] **P1** Validation obligatoire foil/édition/état.
- [ ] **P2** Reconnaissance par lots, scan classeur, ajout groupé contrôlé.

**Sortie :** sur un banc de test représentatif, mesurer précision top-1/top-3 et taux de faux positifs ; l'utilisateur conserve le contrôle.

## Banc de tests continu

1. **Réimport** de la même source 3 fois : aucun doublon de fiches, média ou prix.
2. **Deux numérotations nationales** pour la même illustration : distinctes si physiquement distinctes.
3. **Deux foils** d'une même carte : distincts, chacun avec sa propre cote.
4. **Source contradictoire** : entrée litigieuse, pas d'écrasement de la validation experte.
5. **Image sans licence** : jamais servie publiquement.
6. **Collection privée** : impossible à lire via API par un autre compte.
7. **Vente** : un exemplaire réservé n'apparaît plus comme disponible dans un lot concurrent.
8. **Observation financière** : devise et type de prix conservés ; aucun taux de conversion sans date.
9. **Suppression RGPD** : données du membre retirées selon procédure, sources publiques du catalogue non altérées par erreur.

## Dépendances critiques

`accords de réutilisation -> imports publiables -> fiches fiables -> collections exactes -> annonces fiables -> cotations exploitables`.

**Stratégie si les licences tardent :** prototype fonctionnel avec **données fictives / minimales autorisées**, puis ingestion par partenariat ; ne pas contourner les droits pour tenir un calendrier.
