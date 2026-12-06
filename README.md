# Bella Sara Collector

> **Dossier maître du projet — v0.2, 22 novembre 2026**  
> Statut : cadrage validé ; **prototype ETL V0.2 opérationnel** en SQLite, sans import massif réel.  
> Projet indépendant et non officiel, sans affiliation revendiquée avec Bella Sara Company ApS.

## Vision

Créer le **Pokécardex des cartes Bella Sara** : un catalogue international de référence, exploitable pour suivre une collection, ses manquants et ses doubles, estimer les valeurs **avec preuves et incertitude**, puis préparer ou publier des annonces de vente et organiser des échanges.

**Priorité absolue : réutiliser intelligemment les sources existantes pour minimiser les saisies.** Le rôle de l'expertise humaine est de trancher les ambiguïtés, corriger les collisions et documenter les raretés, pas de retaper des milliers de fiches.

## Équipe et responsabilités envisagées

- **Mélina — référente catalogue et expertise collection** : arbitrages sur éditions, variantes, raretés, qualité des données et règles de validation. D'après les informations fournies par le porteur du projet, sa collection figure parmi les plus importantes au monde ; ce classement n'a pas été vérifié indépendamment et ne doit pas être publié sans son accord.
- **Porteur du projet — produit et technique** : architecture, automatisation des imports, interface, sécurité, ventes, intégrations et mise en production.
- **Communauté — contributions contrôlées** : sources documentaires, corrections, nouveaux scans sous droits appropriés, preuves de transactions et traductions.

## Périmètre et décision de séquencement

| Phase | Livrable principal | Condition de sortie |
| --- | --- | --- |
| V0 | Référentiel cartes/éditions/variantes et imports traçables ; explorateur public | Identification reproductible, sources conservées, contrôle qualité |
| V1 | Comptes, inventaires, souhaits, doubles, exports | Ajouter une carte en quelques secondes, confidentialité robuste |
| V2 | Historique de prix et fourchettes fiables | Prix demandés ≠ ventes confirmées ; transparence des preuves |
| V3 | Annonces, lots, échange et outils eBay/Vinted | Aucun inventaire vendu deux fois ; processus conforme |
| V4 | Reconnaissance photo et aide à la saisie | Confirmation obligatoire quand ambiguïté langue/édition/foil |

La **marketplace avec paiement intégré** est une piste ultérieure, **non décidée**. Le premier objectif commercial est l'aide à la vente sur des plateformes existantes et entre collectionneurs.

## Principes non négociables

1. Une **illustration/personnage** n'est pas une **édition**, ni une **impression physique**.
2. Deux cartes visuellement proches peuvent avoir des identifiants de collection distincts (langue, pays, numérotation, impression, finition, promotion).
3. Toute donnée importée doit porter sa **source, sa date, sa méthode, son statut de validation et ses droits de réutilisation**.
4. Aucune publication automatique d'images protégées ou réplication massive d'une base tierce sans autorisation/licence adaptée.
5. Ne jamais présenter un **prix demandé** comme un **prix de vente réalisé** ; ne jamais inventer une cote.
6. Les collectionneurs gardent la main sur visibilité de leur inventaire, prix, photos et coordonnées.
7. Une opération d'import doit être **rejouable, contrôlable, réversible** et ne jamais écraser silencieusement une correction humaine.
8. Français et anglais à l'ouverture ; modèle compatible avec toutes les langues.

## Cartographie du dossier

- [`docs/01-PRODUIT-FONCTIONNEL.md`](docs/01-PRODUIT-FONCTIONNEL.md) — vision, usages, parcours et critères d'acceptation.
- [`docs/02-SOURCES-ET-STRATEGIE-IMPORT.md`](docs/02-SOURCES-ET-STRATEGIE-IMPORT.md) — gisements réels, permissions, récupération maximale des données.
- [`docs/03-MODELE-DE-DONNEES.md`](docs/03-MODELE-DE-DONNEES.md) — entités, règles d'identification, contraintes et SQL de départ.
- [`docs/04-ARCHITECTURE-TECHNIQUE.md`](docs/04-ARCHITECTURE-TECHNIQUE.md) — stack, système, sécurité, tâches, API.
- [`docs/05-UX-UI-ET-PARCOURS.md`](docs/05-UX-UI-ET-PARCOURS.md) — écrans et ergonomie mobile/desktop.
- [`docs/06-COTATIONS-VENTES-ECHANGES.md`](docs/06-COTATIONS-VENTES-ECHANGES.md) — prix, annonces, lots, synchronisation.
- [`docs/07-QUALITE-CONTRIBUTIONS-ET-ROLE-MELINA.md`](docs/07-QUALITE-CONTRIBUTIONS-ET-ROLE-MELINA.md) — validation experte, provenance, audit.
- [`docs/08-ROADMAP-BACKLOG.md`](docs/08-ROADMAP-BACKLOG.md) — ordre de construction, tests, dépendances.
- [`docs/09-JURIDIQUE-ET-CONFORMITE.md`](docs/09-JURIDIQUE-ET-CONFORMITE.md) — propriété intellectuelle, RGPD, commerce.
- [`docs/10-PLAN-EXECUTION-DES-IMPORTS.md`](docs/10-PLAN-EXECUTION-DES-IMPORTS.md) — règles ETL détaillées et exemples de payloads.
- [`docs/11-DECISIONS-ET-RISQUES.md`](docs/11-DECISIONS-ET-RISQUES.md) — état des décisions et risques prioritaires.
- [`AGENTS.md`](AGENTS.md) — consignes de passation à une IA/équipe de développement.
- [`apps/web/`](apps/web/) — première version du site (Next.js), voir son propre README.

## Première version du site — V0 visuelle

Le dossier [`apps/web/`](apps/web/) contient une première version Next.js/TypeScript/Tailwind de l'explorateur (bandeau personnalisable, liste chronologique des 33 séries avec module « promos en tête », page de série, case à cocher + modale de variante). Démo locale seulement : pas de compte, pas de base de données réelle, pas d'image de carte de source tierce (seules les photos de la porteuse pour la série Bella Silver, D023). Voir [`apps/web/README.md`](apps/web/README.md) pour le lancer.

## Premier prototype de données — ETL V0.2

Le dossier [`services/etl/`](services/etl/) contient un importeur exécutable, une base SQLite de démarrage et un guide Windows.

- **33 séries** recensées à partir d'informations publiques du wiki (les 4 « Bella Series » 2005-2006 exclusives Scandinavie, les 21 « Bella Sara Series », dont promos, certificats, une série non sortie et une non confirmée).
- **5 références partielles** de cartes, dont les éditions/langues/finitions sont volontairement marquées inconnues.
- Import de fichiers CSV/TSV/JSON, tableaux HTML de checklists et mode expérimental API MediaWiki soumis aux permissions et à `robots.txt`.
- Journal des versions, conservation des sources, dédoublonnage conservateur, file de revue et exports CSV.
- **6 tests automatiques validés** lors du développement. Pas de scans HD et pas de cotations importées.

L'importeur est une **zone de staging** locale, et non le schéma SQL final de production ni un catalogue exhaustif.

## Travaux à lancer en premier

1. Faire l'**audit de disponibilité et de licences** des sources listées dans `02` ; demander en priorité l'accord pour exports et réemploi des visuels.
2. Monter un **pipeline d'ingestion** isolé qui produit un jeu de données de test avec provenance, sans le publier.
3. Importer d'abord les **séries et checklists**, puis les **références d'impressions**, ensuite seulement les **images** autorisées et les **prix**.
4. Tester les cas difficiles sur plusieurs éditions avec Mélina avant le grand import.
5. Exposer un explorateur V0 et un tableau de vérification réservé à l'équipe.

## Ce qui n'a PAS été fait

Ce dossier est une **spécification de projet**, pas une base Bella Sara déjà extraite. Aucun scraping de masse, téléchargement de galerie, récupération de compte ni synchronisation de marketplace n'a été exécuté. Les sources ont été repérées sur le Web et nécessitent un contrôle d'accès/conditions d'utilisation avant toute ingestion.

## Références

Sources et liens détaillés : `docs/02-SOURCES-ET-STRATEGIE-IMPORT.md`. Dernière vérification documentaire : **22/11/2026**. Les informations liées aux API, droits et marchés devront être revérifiées avant développement effectif.
