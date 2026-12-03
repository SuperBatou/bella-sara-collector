# 04 — Architecture technique cible

**Objectif :** plateforme robuste, économiquement légère au départ, importable depuis de multiples sources, testable et extensible sans dépendance irréversible à une marketplace.

## 1. Stack proposée (choix provisoires)

| Couche | Proposition | Pourquoi / réserve |
| --- | --- | --- |
| Frontend | Next.js + React + TypeScript | Web SEO, PWA et pages publiques ; version à figer au démarrage |
| Style | Tailwind + composants accessibles | Mobile d'abord ; design original Bella Sara Collector, non copie du site officiel |
| Backend | Route handlers/serveur Next.js pour produit ; workers dédiés aux imports | Sépare navigation des collectes longues |
| Base relationnelle | PostgreSQL managé, migrations SQL / ORM à choisir | Relations et sources vérifiables ; pas de décision imposée de fournisseur |
| Authentification | Fournisseur compatible OAuth/email, sessions sécurisées | Éviter construction d'auth maison ; RLS ou contrôle d'accès strict |
| Médias | Stockage objet S3-compatible, p. ex. Cloudflare R2 | Coûts prévisibles ; droits et scans séparés ; URLs signées privées |
| Recherche | PostgreSQL full text + trigrammes pour V0 ; moteur dédié ensuite si besoin | Alias multi-langues et fautes de frappe |
| Imports | Python (requests/httpx, BeautifulSoup/parseurs uniquement si autorisés, pandas pour fichiers, pydantic) | ETL reproductible avec tests ; éviter OCR si PDF textuel |
| Files de tâches | Queue persistante (Postgres / Redis / service externe) | Idempotence, retry, monitoring et reprise |
| Déploiement | Vercel possible pour web + service worker séparé | Ne pas exécuter les longs imports dans une fonction serverless limitée |
| Observation | Journaux structurés, erreurs, compteurs d'import, sauvegardes | Détecter conflits et régressions |

Le choix d'un fournisseur précis (Supabase, Neon ou PostgreSQL managé indépendant) et du moteur d'authentification est **à arbitrer**. Ne pas confondre le catalogue mondial avec les données utilisateur : permissions et cycles de vie différents.

## 2. Diagramme

```mermaid
flowchart LR
    S[Sources autorisées : dumps, API, CSV, archives] --> W[Connecteurs Python]
    W --> ST[Staging brut privé + empreintes]
    ST --> N[Normalisation + provenance]
    N --> M{Rapprochement ?}
    M -->|Confiance forte| C[Catalogue candidat]
    M -->|Doute/conflit| R[File de revue experte]
    R --> C
    C --> P[(PostgreSQL)]
    X[Médias aux droits clarifiés] --> O[(Stockage objet privé/public)]
    P --> API[API applicative]
    O --> API
    API --> UI[PWA FR/EN]
    UI --> U[Inventaires privés]
    UI --> L[Annonces et échanges]
    L --> E[eBay si autorisé]
    L --> V[Exports Vinted / autres]
```

## 3. Séparation des domaines

- **Référentiel public** : séries, éditions, impressions, textes, sources, historique de corrections, médias diffusable.
- **Données privées** : inventaires, souhaits, photos des exemplaires, coûts d'achat, prix de vente non publics, informations personnelles.
- **Zone d'intégration** : documents bruts, captures candidates non publiques, logs de collecteurs, jetons tiers, licences et pièces justificatives.
- **Domaine marchand** : annonces, réservations, statut plateforme externe, commandes éventuelles ; aucune donnée bancaire brute sur le serveur.

## 4. Interfaces API (proposition)

| Verbe | Route | Public / accès |
| --- | --- | --- |
| GET | `/api/v1/sets` | Public, paginé, filtres |
| GET | `/api/v1/printings` | Public, recherche paginée |
| GET | `/api/v1/printings/:id` | Public, y compris provenance autorisée |
| GET | `/api/v1/printings/:id/prices` | Public, données agrégées et provenance autorisée |
| GET/POST | `/api/v1/me/items` | Utilisateur connecté |
| PATCH/DELETE | `/api/v1/me/items/:id` | Propriétaire |
| GET/POST | `/api/v1/me/wishlist` | Utilisateur connecté |
| POST | `/api/v1/me/listing-drafts` | Utilisateur connecté |
| POST | `/api/v1/contributions` | Utilisateur identifié, protections anti-abus |
| GET/POST | `/api/v1/admin/import-runs` | Admin technique |
| GET/POST | `/api/v1/admin/review-queue` | Relecteur habilité |
| POST | `/api/v1/integrations/ebay/callback` | Endpoint OAuth signé/validé |

Règles : contrat OpenAPI, vérification d'autorisation **côté serveur**, pagination, limites de débit, validation des champs, IDs stables, politique de versionning et tests automatisés.

## 5. Pipeline des données

- **Extract** : connecteur par source, authentification/permissions documentées, débit limité, entrées versionnées.
- **Stage** : stockage non public du payload autorisé, checksum, URL d'origine, date et version d'outil.
- **Parse** : conversion en modèle brut `StagedCard` et rapport d'erreurs.
- **Normalize** : alias de séries, langues BCP 47, numéros sans perte, types de foil extensibles.
- **Match** : correspondances déterministes et suggestions scorées ; aucune fusion irrémédiable.
- **Review** : contradictions → expert ; décisions groupées et justification.
- **Publish** : transaction atomique, nouvelles versions de fiches, purge/actualisation de cache.
- **Audit** : statistiques de lignes importées/rejetées/conflictuelles, sortie réexécutable.

**Idempotence** : même fichier + même version de parseur = mêmes données et aucun doublon supplémentaire.

## 6. Sécurité

- Secrets hors Git ; tokens eBay chiffrés au repos ; accès minimal et renouvellement.
- RLS si disponible et contrôles serveurs systématiques ; interdit de faire confiance aux filtres frontend pour isoler une collection.
- URLs signées pour les photos personnelles ; les visuels de catalogue restent privés tant que droits incertains.
- Scan de type MIME, limites de poids, métadonnées EXIF nettoyées sur publication, protection des uploads contre les fichiers malveillants.
- Logs **sans** tokens, adresses postales, images personnelles ou contenus de messages privés.
- Sauvegardes restaurables vérifiées, migration rollback/forward, suppression RGPD y compris dépendances et médias.
- Protection de recherche et soumissions contre bots, quotas et abus.

## 7. Stratégie média

Chaque asset : type (recto/verso/zoom), origine, auteur, empreinte, droit d'usage (`unknown`, `cleared`, `restricted`), attribution, fichier privé/public, date de révision. **Même si une photo se trouve sur le Web, ce n'est pas une permission d'affichage.**

Servir de petites dérivées web optimisées seulement si les droits de transformation sont acquis ; garder l'original privé avec les conditions applicables. Prévoir un composant `CardImage` avec placeholder, crédit et signalement.

## 8. Déploiement et exploitation

- Environnements `local`, `staging`, `production` avec bases et buckets distincts.
- Migrations SQL versionnées et jeux d'essai synthétiques ; ne pas tester sur la collection réelle de Mélina.
- CI : lint, TypeScript, tests unités/contrats, tests d'intégration base, tests end-to-end des parcours critiques.
- Plan de restauration de base, images et informations de provenance ; accès à la revue réservé aux rôles autorisés.
- Tableau d'administration pour les imports : état, progression, collisions, coût, licence, erreurs, relance partielle.

## 9. Architecture évolutive

Le premier déploiement peut être un monolithe web + worker ETL. Pas besoin de microservices. Séparer dès maintenant les contrats du catalogue, du marché et des inventaires permet une évolution ultérieure. Une API publique de consultation n'est envisagée qu'avec pagination, quota, licence et garanties de confidentialité.
