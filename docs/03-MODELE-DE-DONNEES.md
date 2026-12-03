# 03 — Modèle de données et règles d'identification

**But :** préserver la différence entre concept, carte éditoriale, **impression physique précise** et exemplaire possédé par un utilisateur. Le modèle est conçu pour PostgreSQL ; SQL ci-dessous = **base de départ**, non migration de production validée.

## 1. Granularité

```text
Personnage / sujet (optionnel)
  └─ Design / carte éditoriale (visuel + contenu de référence)
      └─ Série / famille (ex. Mythology)
          └─ Édition de série (éditeur + marché/pays + tirage)
              └─ Impression physique identifiable
                  ├─ Localisation (texte + langue)
                  ├─ Numéro imprimé / variante / finition
                  ├─ Sources de preuve et médias
                  ├─ Exemples possédés par des collectionneurs
                  └─ Observations de prix et annonces
```

**Principe :** l'identifiant technique (`UUID`) est immuable. Les identifiants humains ou sourcés peuvent changer, se dupliquer ou être absents. On ne déduit pas la langue du seul pays de vente.

## 2. Entités minimales

| Entité | Description / champs notables |
| --- | --- |
| `subjects` | Personnage/cheval, noms, alias, relations facultatives |
| `card_designs` | Concept de carte : sujet, version d'illustration, type, description neutre |
| `set_families` | Série canonique et alias multilingues |
| `set_editions` | Séries publiées par éditeur/année/zone/édition ; liens parent/reprint |
| `card_printings` | **Unité canonique collectionnable** : `design_id`, `edition_id`, langue, numéro brut et normalisé, finition, promo, indicateurs physiques, statut |
| `printing_texts` | Noms, citations et descriptions selon langue, avec sources |
| `media_assets` | Fichiers/URLs externes, rôle, droits, auteur, checksum, état de publication |
| `sources` | Producteur, accès, licence, statut de permission |
| `source_records` | Données brutes et identifiant externe, empreinte, date, statut de parse, trace |
| `source_assertions` | Qui affirme quoi, sur quelle impression et avec quelle preuve |
| `matches` | Candidats de rapprochement + score/raison + décision experte |
| `user_items` | Exemplaires personnels individualisés, état, photos, localisation, statut de visibilité |
| `wishlist_entries` | Recherche par impression exacte ou critères flexibles |
| `price_observations` | Ventes constatées, annonces, références éditoriales, source, devise, état |
| `price_estimates` | Résultats calculés/versionnés, plage, effectif, confiance |
| `listings` / `listing_items` | Annonce et exemplaires réservés ; canal externe ou interne |
| `contributions` / `review_events` | Propositions, modération, décisions et historisation |

### Attention aux données inconnues

Une langue `NULL` signifie « inconnue », pas « anglais ». Un prix `NULL` signifie « pas de cote », pas « 0 € ». Une carte « présumée non brillante » n'est pas identique à une finition effectivement vérifiée `standard`.

## 3. Champs physiques de `card_printings`

- `edition_id`, `card_design_id`, `number_raw`, `number_sort_key`.
- `language_code` BCP 47 (`fr`, `en`, `de`, `da`, etc.) ; `market_code` de l'édition (FR, EU, US…) distinct.
- `finish_code` (`standard`, `flat_foil`, `star_foil`, `patterned_foil`, `lenticular`, `unknown`, `other`) ; liste versionnée, extensible.
- `card_type_code` (`horse`, `energy`, `story`, `checklist`, `rules`, `promo`, `other`, `unknown`) ; nomenclature validable avec Mélina.
- `printing_notes`, `variant_signature` structurée pour détails de bordure, texture, logo, code, promo et dimension ; ne pas stocker de code unique d'activation imprimé sur une carte personnelle dans le catalogue.
- `verification_status` (`proposed`, `cross_checked`, `expert_verified`, `disputed`, `retired`) ; `confidence_score` documentaire, non valeur commerciale.
- `is_official` distinct de `is_custom/fan_made` pour ne pas intégrer les créations de fans dans le dénominateur officiel.

## 4. SQL de démarrage (schéma simplifié, à migrer proprement)

```sql
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE sources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  homepage_url text NOT NULL,
  permission_status text NOT NULL DEFAULT 'unknown',
  metadata_license text,
  image_license text,
  attribution text,
  permission_notes text,
  checked_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE source_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  source_id uuid NOT NULL REFERENCES sources(id),
  external_key text NOT NULL,
  source_url text,
  content_sha256 text NOT NULL,
  raw_data jsonb NOT NULL,
  imported_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (source_id, external_key, content_sha256)
);

CREATE TABLE set_families (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  canonical_slug text NOT NULL UNIQUE,
  canonical_name text NOT NULL,
  first_release_year integer,
  official_status text NOT NULL DEFAULT 'needs_review'
);

CREATE TABLE set_editions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  set_family_id uuid NOT NULL REFERENCES set_families(id),
  edition_key text NOT NULL UNIQUE,
  publisher text,
  market_code text,
  print_run_label text,
  release_year integer,
  parent_edition_id uuid REFERENCES set_editions(id),
  verification_status text NOT NULL DEFAULT 'proposed'
);

CREATE TABLE card_designs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  subject_name text,
  artwork_label text,
  description text,
  verification_status text NOT NULL DEFAULT 'proposed'
);

CREATE TABLE card_printings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  edition_id uuid NOT NULL REFERENCES set_editions(id),
  design_id uuid REFERENCES card_designs(id),
  number_raw text,
  number_sort_key text,
  language_code text,
  finish_code text NOT NULL DEFAULT 'unknown',
  card_type_code text NOT NULL DEFAULT 'unknown',
  variant_signature jsonb NOT NULL DEFAULT '{}'::jsonb,
  verification_status text NOT NULL DEFAULT 'proposed',
  is_official boolean,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE printing_texts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  printing_id uuid NOT NULL REFERENCES card_printings(id),
  language_code text NOT NULL,
  display_name text NOT NULL,
  caption text,
  source_record_id uuid REFERENCES source_records(id)
);

CREATE TABLE source_assertions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  source_record_id uuid NOT NULL REFERENCES source_records(id),
  printing_id uuid REFERENCES card_printings(id),
  field_name text NOT NULL,
  asserted_value jsonb NOT NULL,
  reviewed_by uuid,
  review_status text NOT NULL DEFAULT 'unreviewed',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE media_assets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  printing_id uuid REFERENCES card_printings(id),
  source_record_id uuid REFERENCES source_records(id),
  storage_key text,
  external_url text,
  role text NOT NULL,
  sha256 text,
  rights_status text NOT NULL DEFAULT 'unknown',
  attribution text,
  is_public boolean NOT NULL DEFAULT false,
  CHECK (NOT is_public OR rights_status = 'cleared')
);

CREATE TABLE user_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  printing_id uuid REFERENCES card_printings(id),
  status text NOT NULL DEFAULT 'collection',
  condition_code text NOT NULL DEFAULT 'ungraded',
  notes_private text,
  purchase_price_minor bigint,
  purchase_currency char(3),
  acquired_at date,
  is_public boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE price_observations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  printing_id uuid REFERENCES card_printings(id),
  source_record_id uuid REFERENCES source_records(id),
  observation_type text NOT NULL CHECK
    (observation_type IN ('verified_sale','asking_price','expert_opinion')),
  observed_at timestamptz NOT NULL,
  amount_minor bigint NOT NULL CHECK (amount_minor >= 0),
  currency char(3) NOT NULL,
  condition_code text,
  shipping_minor bigint,
  transaction_verified boolean NOT NULL DEFAULT false,
  proof_reference text,
  notes text
);

CREATE INDEX ix_printings_edition_number
  ON card_printings (edition_id, number_sort_key);
CREATE INDEX ix_printings_attrs
  ON card_printings (language_code, finish_code, card_type_code);
CREATE INDEX ix_source_assertions_printing
  ON source_assertions (printing_id, field_name);
CREATE INDEX ix_price_observations_lookup
  ON price_observations (printing_id, observation_type, observed_at DESC);
```

**Important :** ce SQL ne contient volontairement ni les tables complètes d'authentification, ni RLS, ni transactions d'inventaire, ni les tables `listings`, ni les contraintes finales de déduplication. Il n'est **pas à appliquer en production tel quel** : partir d'une migration versionnée et d'un modèle d'authentification établi.

## 5. Identité et collision

Une **clé candidate physique** combine `édition + numéro brut + langue + finition + signature additionnelle`. On ajoute les clés externes par source. Ne pas créer d'index unique global tant que les cas de numéros dupliqués, absents et promo ne sont pas qualifiés. Employer une table `external_identifiers (source_id, external_key, printing_id, confidence)`.

- Si deux sources donnent le même numéro mais des finitions différentes : **deux impressions**.
- Si le nom diffère entre langues mais la carte physique correspond à la même illustration : **design partagé**, impressions séparées.
- Si une série est réimprimée sans date claire : édition distincte si un marqueur vérifiable l'établit ; sinon conserver une possibilité non résolue.
- Si plusieurs sites comptent différemment les cartes : comparer leurs **périmètres et règles** avant de conclure à une erreur.

## 6. Vie d'un exemplaire personnel

Un `user_item` correspond à **un exemplaire physique** quand il est vendu/noté/photographié. Une saisie rapide peut agréger visuellement `quantité=6`, mais elle doit permettre de séparer 2 cartes abîmées et 4 neuves. Pour des gros volumes, un modèle hybride `inventory_lots(quantity)` + `inventory_units` peut optimiser l'import, avec individualisation à la vente.

Règle anti-double vente : dès qu'un exemplaire est attaché à une annonce active ou réservé, son état transactionnel empêche sa publication incompatible sur un autre canal (ou exige un avertissement / retrait synchronisé).

## 7. Séries et variantes : indicateurs de complétude

Conserver un `expected_count` **sourcé et contextualisé** pour chaque édition, avec champs `scope` et `count_basis`. Une collection peut être complète pour l'édition FR standard même si les promos mondiales n'ont pas de total fiable.

Mesures séparées : **couverture cataloguée**, **couverture confirmée**, **couverture images autorisées**, **couverture cotation**. Ne jamais les confondre.
