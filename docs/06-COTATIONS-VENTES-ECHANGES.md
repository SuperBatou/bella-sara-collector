# 06 — Cotations, ventes et échanges

## 1. Philosophie des prix

Bella Sara Collector ne doit **jamais présenter une estimation de prix comme une vérité de marché**. La cote dépend de l'impression physique précise, de la langue, du foil, de l'état et de la disponibilité de ventes comparables.

Trois familles de données **séparées dans la base et l'interface** :

1. `verified_sale` : transaction réalisée, montant et date suffisamment vérifiables, description de l'objet, preuve (anonymisée).
2. `asking_price` : prix actuellement proposé / ancien prix demandé ; **ne prouve pas la vente**.
3. `expert_opinion` : référence communautaire ou appréciation de Mélina, avec auteur, contexte et date ; **ne prouve pas la vente**.

La [Unofficial Bella Sara Database](https://www.unofficialbellasaradatabase.com/bella-sara-cards/2nd-series) distingue déjà des prix communautaires et des prix d'annonces. Ce site est une **source à contacter**, pas une cote officielle automatiquement réutilisable.

## 2. Champs obligatoires d'une observation

`printing_id` ou groupe candidat si ambigu, `source_id`, `source_url`/preuve, `observation_type`, `observed_at`, `amount_minor`, `currency`, `condition_code`, `shipping_cost`, `fees_handling`, `lot_card_count`, `notes`, `verified_by`, `quality_flag`, `rights_status`.

Pour les lots, si on ignore les prix individuels, **ne pas diviser arbitrairement** le prix du lot pour créer des « ventes unitaires vérifiées ».

## 3. Algorithme de V2 (spécification, pas encore implémenté)

- Filtrer d'abord **même impression** ; élargir à variante comparable seulement avec pondération explicite et avertissement.
- Exclure observations douteuses, doublons de transaction, frais non identifiables si le comparatif l'exige et états incompatibles.
- Restituer les prix d'origine et effectuer conversion de devise seulement pour l'affichage, avec date et source du cours ; pas de mélange silencieux.
- Si nombre minimal de ventes directes comparables suffisant, utiliser médiane et intervalle robuste (`P25–P75` si effectif raisonnable, ou bornes explicitement non statistiques pour petits échantillons).
- Limiter l'influence des extrêmes ; conserver les observations brutes auditées.
- Évaluer la fiabilité selon **quantité de ventes, fraîcheur, précision d'identification, état comparable et indépendance des sources**.
- Afficher « donnée insuffisante » au lieu de multiplier une cote d'une autre carte par un coefficient arbitraire.

### Niveaux de confiance proposés

| Niveau | Signification |
| --- | --- |
| Élevé | Plusieurs ventes indépendantes récentes de la même impression, états comparables |
| Moyen | Quelques ventes comparables ; un peu d'extrapolation signalée |
| Faible | Très peu de données, variante ou état incertain, opinion davantage qu'historique |
| Non estimable | Aucune base convenable ; pas de chiffre de valeur produit |

Les seuils exacts seront **calibrés sur de vraies données** et configurables, pas fixés arbitrairement à ce stade.

## 4. Valeur d'une collection

`valorisation_observable = somme(estimations exploitables des exemplaires)` avec affichage de : nombre de cartes prises en compte, nombre de cartes sans cote, dispersion, valeur basse/centrale/haute, devise et date. Un **total partiel** ne doit jamais être nommé « valeur totale » sans qualification.

Détecter et exclure du total les cartes vendues, non possédées ou entrées en double par erreur. Prévoir une valorisation « avec doubles », « références uniques » et « exemplaires en vente ».

## 5. Sources eBay : possibilités réelles

- **Browse API** : recherche de **listings actifs** via accès développeur adéquat ; ils produisent des prix **demandés**.
- **Sell Inventory API** : création/gestion de stocks et publication d'offres pour les **comptes vendeurs autorisés** via OAuth et exigences de compte ; possibilité de listing par SKU propre.
- **Marketplace Insights** : historique des ventes eBay, mais API à accès **restreint** ; ne pas concevoir V2 comme si cet accès était ouvert à tous.
- Aucune aspiration non autorisée des pages de ventes terminées. Étudier les preuves de transactions envoyées volontairement par membres et partenariats autorisés.

Références : https://developer.ebay.com/develop/get-started/get-started-on-a-buying-application ; https://developer.ebay.com/develop/api/sell/inventory_api ; https://developer.ebay.com/api-docs/sell/static/inventory/publishing-offers.html.

## 6. Vinted et autres sites

La documentation de **Vinted Pro Integrations** indique que l'API officielle est réservée à un nombre limité de comptes **Vinted Pro autorisés**. Elle prévoit gestion des articles et webhooks, mais ne doit pas être confondue avec une API publique pour particuliers.

- Pour les particuliers : **brouillon exportable** (texte et photos appartenant au vendeur) ; mise en ligne effectuée par le vendeur.
- Pour les comptes Pro autorisés : connecteur optionnel et test en sandbox, sans présumer d'admissibilité.
- Éviter toute automatisation non autorisée du site/app Vinted, même si des API privées non documentées existent.

Référence : https://pro-docs.svc.vinted.com/.

## 7. Cycle d'annonce

```text
DRAFT -> READY -> PUBLISHING -> ACTIVE -> RESERVED -> SOLD
                           |          |           |
                          ERROR      PAUSED     CANCELLED
                                      |
                                    ACTIVE
```

- L'annonce possède un `channel`, `external_listing_id`, `seller_user_id`, `listing_items`, prix et conditions de transport, statut de synchronisation.
- Ne jamais réutiliser un exemplaire réservé comme disponible sans annulation explicite.
- Avec plusieurs canaux, la synchronisation n'est fiable que si chaque canal expose une API/notification autorisée ; sinon signaler les contrôles manuels nécessaires.
- Générer une **idempotency key** pour éviter les publications répétées après erreur réseau.

## 8. Brouillon de vente (une ou plusieurs cartes)

Le titre doit inclure les informations identifiantes **confirmées** : Bella Sara, nom local, série, numéro, langue et foil le cas échéant. Description : état détaillé, particularités, photos **réelles de l'exemplaire**, défauts, composition exacte des lots. Le texte ne doit pas affirmer une rareté ou une édition non prouvée.

Exemple non marchand, valeurs illustratives :

```text
Titre : Bella Sara – [Nom] – [Série] – [Numéro] – [Langue] – [Finition]
État : [critère choisi et défauts visibles]
Description : Carte originale, version précisément indiquée ci-dessus.
Photos : vues réelles de l'exemplaire vendu.
Prix demandé : [prix choisi par le propriétaire]
```

## 9. Échanges

Moteur simple : intersecter **doubles publics** d'A avec **recherches publiques** de B, puis réciproquement. Matching précis par impression, ou par critères si l'utilisateur accepte des langues/foils alternatifs. Ne pas afficher le contenu des inventaires privés.

## 10. Marketplace intégrée : décision différée

Des paiements internes exigeraient PSP autorisé, lutte contre fraude et litiges, gestion de modération, formalités fiscales et réglementaires, conditions vendeurs, suivi d'expédition et protection de données. Étudier coûts/obligations avant d'annoncer la fonctionnalité. **V3 vise d'abord des annonces et l'aide à la vente externe.**
