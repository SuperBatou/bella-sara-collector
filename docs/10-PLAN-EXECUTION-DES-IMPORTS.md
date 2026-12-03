# 10 — Plan d'exécution de l'ETL et critères techniques

**Mission :** extraire le maximum de données existantes **sans saisie humaine répétitive**, tout en respectant droits/conditions et en évitant les faux rapprochements. Ce fichier est un contrat de développement, **pas une preuve que des données ont été importées**.

## 1. Chaîne de traitement

```text
[Inventaire/permissions source]
        -> [Fichier/API autorisé]
        -> [Dépôt brut privé + SHA256]
        -> [Parseur propre à la source]
        -> [StagedSet / StagedPrinting / StagedMedia / StagedPrice]
        -> [Normalisation sans perte]
        -> [Rapprochement déterministe]
        -> [Scoring de candidats + conflits]
        -> [Validation groupée Mélina]
        -> [Publication transactionnelle + provenance]
        -> [Rapport de couverture / trous / doublons]
```

## 2. Structure de répertoire proposée

```text
apps/web/                       # Next.js PWA, API, back-office
services/etl/
  src/collectors/               # 1 source = 1 module adaptateur
  src/parsers/                  # CSV, JSON, HTML autorisé, PDF texte
  src/normalizers/              # Alias, langues, numéros, foils
  src/matching/                 # Clés déterministes + candidats
  src/publishers/               # Staging -> catalogue
  src/audits/                   # Provenance, détection conflits
  tests/fixtures/              # Échantillons synthétiques/autorisé
packages/schema/                # Types & schémas partagés
infra/migrations/               # PostgreSQL, versionné
ops/source-manifests/           # Droits/contacts/versions par source
ops/import-reports/             # Bilans sans infos personnelles
```

## 3. Un adaptateur par source

Chaque collecteur doit exposer les mêmes capacités :

```python
class SourceAdapter:
    source_id: str

    def check_permission(self) -> dict: ...
    def discover(self) -> list[dict]: ...
    def extract(self, pointer: dict) -> bytes: ...
    def parse(self, payload: bytes) -> list[dict]: ...
    def validate(self, records: list[dict]) -> list[dict]: ...
```

L'adaptateur peut se limiter à **importer un fichier fourni volontairement**. Ne jamais convertir l'absence d'API en permission de scraping agressif. Tout connecteur a son drapeau `enabled` par environnement, son débit maximum, ses règles de cache et une commande `dry-run`.

## 4. Formats de staging (exemple fictif)

```json
{
  "source_id": "example-licensed-export",
  "source_record_key": "cards/123",
  "source_url": "https://example.invalid/cards/123",
  "raw_name": "Nom indiqué sur la carte",
  "raw_set": "Nom de série locale",
  "raw_number": "P1/5",
  "raw_language": "Français",
  "raw_market": "France",
  "raw_finish": "star foil",
  "raw_type": "promo",
  "media_refs": [],
  "source_published_at": null,
  "retrieved_at": "2026-11-22T00:00:00Z",
  "license_scope": "metadata-only",
  "content_sha256": "[calculé à l'import]"
}
```

Les valeurs ci-dessus sont des **exemples de structure**, pas l'existence affirmée d'une carte réelle ni d'un export disponible.

## 5. Conservation sans perte

- Toujours garder `raw_*` intact, y compris casse, accents, préfixes et ponctuation des numéros.
- `normalized_*` dans colonnes séparées avec `normalizer_version` et `normalization_notes`.
- Stocker le **pays de distribution** et la **langue imprimée** comme deux dimensions différentes.
- Date de sortie peut être seulement `year` (ne pas inventer jour/mois), `era` ou `unknown`.
- Nomenclature des finitions extensible : une variante locale inconnue devient `other + raw_finish`, pas `standard`.
- Un nom de personnage peut être un alias de design ; une traduction peut être propre à une impression.

## 6. Matching : procédure graduelle

### Étape 1 — Source stable

Si `source_id + external_key` existe déjà, comparer le checksum. Identique → rien à faire ; différent → nouvelle version, changement de champs en audit, pas d'écrasement de décisions humaines.

### Étape 2 — Clés physiques fortes

Comparer édition établie, numéro original, langue, finition et autres attributs discriminants. Les valeurs inconnues ne se comportent **jamais** comme des jokers permettant de fusionner sans preuve.

### Étape 3 — Candidats

Utiliser nom normalisé/alias, concordance de séries, illustrations hachées perceptuellement **seulement sur images licitement traitées**, et indices d'édition pour proposer plusieurs hypothèses. **Le score ne tranche jamais à lui seul les cas risqués**.

### Étape 4 — Revue

En cas de contradiction, générer une tâche de revue avec les deux sources, champ divergent, preuves, édition probable et option « conserver séparées ». Les décisions restent versionnées.

### Étape 5 — Publication

Déployer uniquement les champs autorisés et validés, avec origine et date ; réémettre les compteurs d'édition et invalider les caches. Fusion de deux IDs : conserver alias/redirections vers le survivant.

## 7. Contrôles automatiques essentiels

| Contrôle | Alerte / règle |
| --- | --- |
| Source sans permission | Publication bloquée pour le périmètre non autorisé |
| Scan sans droit identifié | Asset privé, image placeholder |
| Doublon sur `source_id+key+checksum` | Ne pas réécrire |
| Même numéro / langue / série mais foil différent | Candidat à **deux impressions**, jamais fusion aveugle |
| Nom différent, autres marqueurs identiques | Proposition de traduction/alias, revue si doute |
| Langue ou marché inconnu | Conserver `unknown`, ne pas inventer |
| Checklist 60 cartes / import 57 | Rapport de **3 entrées à vérifier**, seulement si périmètre compatible |
| Prix saisi sans type | Rejet ; `asking_price` et `verified_sale` distincts |
| Vente de lot | Ne pas multiplier en fausses ventes unitaires |
| Relecture experte ancienne | Alerte sur changement de source, pas d'écrasement |

## 8. Rapport attendu à la fin de chaque import

```text
Source : [nom] — run [UUID]
Autorisation : [métadonnées / images / restrictions]
Fichiers reçus : N, records analysés : N
Séries candidates : N | éditions : N | impressions : N
Nouvelles fiches : N | mises à jour : N | identiques : N
Fusion candidates : N | conflits : N | rejetées : N
Images autorisées : N | images privées : N
Prix demandés : N | ventes confirmées : N | avis experts : N
Taux d'automatisation : N %
Pièces soumises à Mélina : N
Erreurs + références : ...
```

## 9. Réduire le volume de manipulation : méthode par vagues

**Vague 1 — séries / checklists** : importer les listes structurées avec langue/édition, numéros, noms, types. Sans images, le moteur de correspondance peut déjà être évalué.

**Vague 2 — preuves et différences nationales** : croiser les métadonnées issues des autres catalogues, détecter variations et promos.

**Vague 3 — images** : faire correspondre les scans autorisés aux designs, en vérifiant qu'une illustration unique peut servir de référence visuelle à plusieurs impressions **sans induire en erreur sur l'édition montrée**.

**Vague 4 — prix** : importer des **références** de prix autorisées et des observations de marché admissibles, avec type de preuve.

**Vague 5 — validation experte** : proposer à Mélina **uniquement les divergences** en lots priorisés. Si elle apporte un fichier de sa collection, l'exécuter dans un import privé séparé.

## 10. Questions d'accès à résoudre par source

| Source | Export possible ? | API documentée vérifiée ? | Droit d'import / redistribution ? | Visuels publiables ? |
| --- | --- | --- | --- | --- |
| Bella Sara Wiki | À demander / tester | **Non confirmé ici** | Texte CC BY-SA à cadrer, dump/attribution à négocier | À vérifier individuellement |
| CCG Trader | À demander | Non confirmée | À demander | À demander |
| Unofficial Database | À demander | Non confirmée | À demander | À demander |
| Bella SaraRCHIVE | ZIP de scans annoncé | S/O | À demander | **Non acquis** (provenance ModelEquus) |
| Coleka | À demander | Non confirmée | À demander | À demander |
| Officiel | Galerie disponible | Non confirmée | Consentement écrit souhaité | **Non acquis** |
| Collections volontaires | Oui, si fichier partagé | S/O | Consentement granulaire | Autorisation explicite requise |

## 11. Sprint de preuve de faisabilité

Produire un `sources.yaml` avec permissions, un importeur de CSV volontaire, `staging` SQL, un normaliseur de série/langue/foils, un dédoublonneur **en simulation**, puis une interface d'examen avec **5–10 cas synthétiques couvrant les erreurs classiques**. Ensuite seulement intégrer un vrai export autorisé. On mesure le taux de fiche non ambiguë avant de passer à grande échelle.

## 12. Critères d'achèvement de l'ETL V0

- Rejouable et idempotent, traitement par lot avec reprise partielle.
- Les données publiques ont provenance visible ; les données sous droits inconnus ne le sont pas.
- Tous les conflits documentés, pas de disparition de variantes par « nettoyage ».
- Les changements sont diffables et restaurables.
- Les corrections expertes priment sur des valeurs auto-ingérées jusqu'à nouvelle revue.
- L'interface affiche la couverture réelle par édition et **non un total artificiellement exhaustif**.

## 13. Prototype livré — V0.2 (22/11/2026)

Code opérationnel : [`../services/etl/bella_import.py`](../services/etl/bella_import.py) ; guide [`../services/etl/README.md`](../services/etl/README.md).

Implémenté : SQLite de staging, fichiers CSV/TSV/JSON, analyse de tableaux HTML de checklists, accès MediaWiki expérimental avec vérification robots.txt, registre des sources, historique des versions brutes SHA-256, identification physique conservatrice, file de revue regroupée, import de prix sourcés, `--dry-run`, sauvegarde SQLite et exports CSV. Six tests hors réseau réussissent.

La base livrée contient **29 séries/sous-séries** et **5 références partielles**, sans langue/édition/finition inventée. Les sources externes majeures n'ont pas encore fourni d'export complet et l'accès API MediaWiki n'est pas confirmé. L'étape de publication contrôlée vers PostgreSQL, la modération UI et les médias sous licence sont **hors périmètre V0.2**.

La prochaine évolution doit ajouter des adaptateurs spécifiques aux exports réels autorisés, des contrôles systématiques par source, une correspondance multi-source explicite et la publication transactionnelle dans le schéma PostgreSQL final. Le fichier SQLite de staging n'est pas le schéma PostgreSQL de production.
