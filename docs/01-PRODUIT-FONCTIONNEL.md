# 01 — Produit et cahier des charges fonctionnel

**Version :** 0.1 · **État :** proposition opérationnelle pour V0–V4

## 1. Problème à résoudre

Les collectionneurs Bella Sara doivent actuellement croiser plusieurs sites pour identifier leurs cartes, comprendre les éditions locales, suivre leurs doubles et évaluer leur valeur. Un même nom peut représenter plusieurs éditions/numérotations/finitions. Une photo attrayante ne suffit pas à identifier l'objet physique en vente. Les données de prix sont très fragmentées.

**Promesse utilisateur :** « Je trouve la bonne version de ma carte, je l'ajoute à ma collection, je connais la qualité des données disponibles sur son prix, et je peux mettre mon exemplaire en vente sans tout retaper. »

## 2. Publics et besoins

| Profil | Besoin prioritaire | Fonction |
| --- | --- | --- |
| Débutante | Identifier une carte sans connaître la série | Recherche flexible, photos, filtres, assistance |
| Collectionneuse avancée | Compléter toutes les variantes mondiales | Référentiel précis, taux par édition/langue/finition |
| Vendeuse | Valoriser et céder rapidement des doubles | Stock individualisé, lots, annonce préremplie, export |
| Acheteuse | Ne pas confondre éditions/foil | Fiche détaillée, comparaison, recherche ciblée |
| Experte catalogue | Résoudre des fiches contradictoires sans retaper | File de validation et preuves côte à côte |
| Administrateur | Maintenir le service et les imports | Gestion des sources, audit, droits, reprise des tâches |

## 3. V0 : catalogue mondial

**Doit permettre :**

- Voir les **séries**, leurs éditions/reprints et les impressions physiques documentées ; afficher « complet », « partiel » ou « incomplet » sans prétendre connaître un total mondial certain.
- Rechercher par nom canonique, nom traduit, alias, série, numéro imprimé, année, pays de distribution, langue, finition, type promo et source.
- Afficher une fiche d'**impression physique** : recto/verso si autorisés, nom, série, marché, langue, numérotation, attributs vérifiés, identifiants externes, sources, niveau de certitude, variantes voisines.
- Distinguer « variante **confirmée** », « **probable** » et « **à documenter** ».
- Afficher un **placeholder** quand l'usage d'un scan n'est pas autorisé.
- Signaler une erreur et soumettre une preuve (URL, photo autorisée, checklist, référence).
- Importer et réconcilier plusieurs catalogues existants sans créer automatiquement des milliers de faux doublons.

**Ne doit pas :** mélanger un personnage et ses cartes ; considérer une série anglaise comme universelle ; générer un identifiant canonique à partir du seul nom du cheval.

## 4. V1 : inventaire personnel

- Compte, langue et devise préférée, paramètres de confidentialité.
- « J'ai / Je veux / En double / À échanger / À vendre » avec **quantités ou exemplaires distincts**.
- Attributs de l'exemplaire : état (échelle expliquée), défauts, photos personnelles, provenance facultative, coût d'acquisition facultatif, emplacement/classeur, date et notes privées.
- Ajout rapide sur la fiche carte ; ajout en masse par grille de série ; import CSV/XLSX et réconciliation des noms.
- Gestion d'une **version non identifiée** avec photographie et attribution ultérieure sans perte de données.
- Progression par **édition sélectionnée**, jamais uniquement « X % des Bella Sara mondiales » si le dénominateur est inconnu.
- Export CSV/JSON, sauvegarde et suppression du compte.
- Liste de souhaits partageable, inventaire privé par défaut ; profil public seulement sur consentement.
- Historique des modifications et annulations des actions destructives.

**Critère d'acceptation :** une collectionneuse peut cocher dix cartes connues d'une série sans rouvrir dix pages, et suivre séparément deux exemplaires de qualités différentes.

## 5. V2 : valorisation

- Prix **affichés par les vendeurs** séparés des **ventes réalisées vérifiées** et de l'**avis éditorial** d'expert.
- Pour chaque statistique : provenance, date, monnaie d'origine, nombre d'observations, état, variante, frais inclus/exclus, méthode.
- Fourchette de valorisation à fiabilité graduée ; si preuve insuffisante, afficher « non estimable ».
- Estimation optionnelle de la collection avec **couverture** : ex. part des exemplaires réellement cotés, jamais un total trompeur.
- Historique et tendances seulement quand observations comparables suffisantes.
- Contribution de transactions prouvées avec retrait/masquage des identifiants personnels.

## 6. V3 : vente et échanges

- Depuis « Mes doubles », sélectionner un ou plusieurs **exemplaires réels**, définir état/prix/photos/expédition ; produire un brouillon d'annonce.
- Générer des **lots intelligents** avec détail des cartes, variantes et prix unitaires de référence.
- Copier titres/descriptions multilingues, exporter photos personnelles autorisées ; l'utilisation d'un scan de catalogue en annonce dépend des droits.
- eBay : connexion vendeur et publication via API officielle **après validation des prérequis et autorisations** ; suivi de statut, rapprochement des annonces et stock.
- Vinted : génération d'annonce à copier en V1 des ventes ; **pas d'automatisation de comptes particuliers via API privée**. Intégration officielle seulement pour comptes Vinted Pro autorisés.
- Annonces internes simples / prise de contact et échanges à discuter avant l'étape paiement.
- Comparaison double↔souhait entre deux membres consentants.
- Anti-double vente : réservation, retrait, statut de vente, confirmation de transaction, synchronisation si API disponible.

## 7. V4 : reconnaissance de carte

- Photo recto ; redressement et recadrage côté appareil ; extraction **locale ou serveur** du nom/numéro si pertinent.
- Comparaison visuelle + OCR + métadonnées ; renvoyer **plusieurs candidats**, score et différences visibles.
- Confirmation manuelle de la langue, série et foil ; les finitions brillantes ne sont pas forcément identifiables par une photo unique.
- Respect des droits des images et de la confidentialité des photos utilisateurs.

## 8. Internationalisation et accessibilité

- UI FR/EN dès V0 ; noms originaux et traductions conservés comme données distinctes ; ajout d'autres langues sans migration majeure.
- Pays/market et langue séparés ; monnaie préférée distincte des monnaies d'observation.
- Fuseau et affichage des dates corrects ; tri accent-insensible ; recherche tolérante aux alias.
- Responsive mobile d'abord, PWA installable ; navigation clavier, contraste, textes alternatifs, états de chargement et erreurs.

## 9. Mesures de qualité produit

- **Taux d'import sans intervention** = fiches importées et rapprochées sans correction / fiches sources traitées.
- **Taux de conflit** et **erreurs détectées après publication**.
- **Complétude vérifiée** par série/édition et langue ; **couverture visuelle légalement affichable**.
- Temps médian pour ajouter une carte et créer un brouillon d'annonce.
- Part des estimations avec données de ventes réelles suffisantes.
- Zéro suppression silencieuse après mise à jour d'une source ; zéro publication d'image sans droit identifié.

## 10. Hors périmètre initial

Réseau social complet, paiements internes, stockage/expédition de cartes pour autrui, enchères, gradation authentifiée, reconnaissance automatique sans validation, création d'un TCG numérique, import de données privées d'autres comptes sans consentement.
