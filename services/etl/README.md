# Bella Sara Collector — import initial (V0.2)

**Objectif :** créer la base de départ et centraliser les catalogues existants, avec un maximum d'automatisation et **sans inventer les variantes**. Import local de mise en route : **pas une base mondiale complète** et **pas une migration de production PostgreSQL**.

## Ce qui est fourni

- `bella_import.py` — importeur Python 3.10+, CLI Windows/Linux/macOS.
- `output/bella_sara_staging.sqlite3` — base SQLite initiale préremplie et vérifiée.
- `data/seed_sets.csv` — **33 séries/sous-séries** transcrites de la page « Card Series » du wiki Bella Sara, révision du 21/06/2026 (oldid 106271) : 4 « Bella Series » 2005-2006 exclusives Danemark/Suède/Norvège ; 21 « Bella Sara Series » dont une annoncée mais non sortie ; 5 séries promo ; 2 certificats ; 1 série non confirmée.
- `data/seed_cards_wiki_excerpt.csv` — **5 références partielles** de *Second Series* connues via l'index public du wiki. **Aucune finition, langue ou édition n'a été déduite.**
- `data/seed_cards_wiki_series_pages.csv` — **2495 références** transcrites le 04/12/2026 depuis les 33 pages de série liées depuis « Card Series » (onglet anglais uniquement, pas de pages de carte individuelles). Toutes marquées en revue (`missing_variant_identifiers`) : langue/édition/marché/finition non documentés par la source pour la quasi-totalité. Plusieurs séries ont un total affiché par le wiki différent de leur propre tableau de cartes, et certaines pages très longues n'ont été lues que partiellement (onglets non anglais, certaines sections Energy) — voir `journal d'implémentation` du 04/12/2026 dans `docs/11-DECISIONS-ET-RISQUES.md` pour le détail série par série avant toute communication publique de complétude.
- `sources.json` — registre des sources, droits et limites connus.
- `output/export/*.csv` — exports prêts à consulter.
- `examples/*` — données **fictives pour tests uniquement**, ne pas importer dans le catalogue officiel.
- `tests/*` — tests automatiques hors réseau.

**Sources des données de démarrage :**
- [Bella Sara Wiki — Card Series](https://bellasara.wiki.gg/wiki/Card_Series)
- [Bella Sara Wiki — Second Series](https://bellasara.wiki.gg/wiki/Second_series)

Contenus éditoriaux du wiki indiqués **CC BY-SA 4.0 sauf indication contraire** ; cette mention ne couvre pas automatiquement les illustrations. Les noms, numéros et années sont traités ici comme métadonnées avec traçabilité de leur source. Avant republication, vérifier les conditions applicables et les attributions nécessaires.

## 1. Démarrage sous Windows (PowerShell)

Extraire le ZIP, puis ouvrir PowerShell dans le dossier `bella-sara-collector/services/etl` :

```powershell
cd "C:\CHEMIN\VERS\bella-sara-collector\services\etl"
py -3 --version
py -3 -m pip install -r requirements.txt
py -3 bella_import.py report
py -3 bella_import.py export
```

La base préchargée `output/bella_sara_staging.sqlite3` est incluse. Pour recréer un fichier neuf (déplacer ou supprimer le précédent d'abord) :

```powershell
py -3 bella_import.py init
py -3 bella_import.py seed
py -3 bella_import.py report
py -3 bella_import.py export
```

**Les exports seront placés dans** `output/export/` : `sets.csv`, `printings.csv`, `review_queue.csv`, `review_summary.csv` et `prices.csv`.

## 2. Importer un export existant autorisé

À privilégier : les propriétaires des catalogues nous fournissent un CSV, un TSV ou un JSON avec leurs champs et l'autorisation de les exploiter. Pour un fichier Excel : *Fichier → Enregistrer sous → CSV UTF-8*.

### Format des cartes

| Colonne | Exemple / commentaire |
|---|---|
| `source_record_key` | Identifiant stable **dans cette source** ; fortement recommandé |
| `name` | Nom indiqué dans la source |
| `set` | Série / collection |
| `number` | Numéro imprimé brut, ex. `59/97` |
| `language` | `fr`, `en`, `de`, `nl`, `da`… ; vide si inconnu |
| `market` | `FR`, `US`, `EU`, `DK`… ; vide si inconnu |
| `finish` | `standard`, `flat_foil`, `star_foil`, `other`… ; vide si inconnu |
| `edition` | Identifiant/tirage **explicitement documenté** ; vide si inconnu |
| `card_type` | `horse`, `energy`, `promo`, `checklist`… |
| `publisher`, `variant` | Facultatifs, utiles pour les ambiguïtés |
| `source_url` | URL de la fiche d'origine |

Accepte également certains en-têtes français (`nom`, `serie`, `numero`, `langue`, `pays`, `finition`), ainsi que les fichiers JSON `[{...},{...}]` ou `{"cards":[...]}`.

Commande, avec **simulation avant écriture** :

```powershell
py -3 bella_import.py import-file "C:\Exports\bella_sara.csv" --source "catalogue-partenaire" --kind cards --dry-run
py -3 bella_import.py backup --out "output\backup-avant-import.sqlite3"
py -3 bella_import.py import-file "C:\Exports\bella_sara.csv" --source "catalogue-partenaire" --kind cards
py -3 bella_import.py report
py -3 bella_import.py export
```

Pour un export des séries, remplacer `--kind cards` par `--kind sets`. Ne pas utiliser le même `--source` pour deux exports qui n'emploient pas la même nomenclature d'identifiants.

**Sécurité des rapprochements :** une ligne avec édition/pays/langue/numéro/finition incertains reste provisoire. Deux cartes de même nom et de même numéro ne sont **pas fusionnées** si ces informations manquent. Les conflits sont consignés dans `review_queue.csv`.

## 3. Pages HTML sauvegardées

Lorsque la source autorise la récupération ou qu'un partenaire livre un export HTML :

```powershell
py -3 bella_import.py import-html "C:\Exports\second-series.html" --source "wiki-html-autorise" --set "Second Series" --url "https://bellasara.wiki.gg/wiki/Second_series" --dry-run
py -3 bella_import.py import-html "C:\Exports\second-series.html" --source "wiki-html-autorise" --set "Second Series" --url "https://bellasara.wiki.gg/wiki/Second_series"
```

Le parseur ne garde que les tableaux dont il reconnaît au moins 3 couples `nom + numéro de la forme 12/97`. Il **ne devine pas** la langue, le tirage ou le motif holographique. Les variantes locales doivent venir d'une source spécifique et/ou de la validation de Mélina.

Pour importer une page HTML recensant les séries : ajouter `--kind sets` et **ne pas** fournir `--set`.

## 4. Import expérimental via MediaWiki (accès à vérifier)

**Ce mode n'a pas été testé en direct contre l'API du wiki** : l'environnement de création ne donne pas accès au réseau sortant, et le site peut bloquer l'automatisation (403). Aucun contournement n'est prévu.

Après vérification de la licence, des conditions du site et du fichier `robots.txt` :

```powershell
py -3 bella_import.py wiki --contact "VOTRE_ADRESSE_EMAIL" --agree-terms --pages "Card Series" "Second Series" --max-pages 2 --dry-run
```

Retirer `--dry-run` si le test est probant. Pour parcourir davantage de séries déjà répertoriées :

```powershell
py -3 bella_import.py wiki --contact "VOTRE_ADRESSE_EMAIL" --agree-terms --max-pages 20 --delay 3
```

Le script contrôle `robots.txt` avant chaque requête et s'arrête en cas de 401/403/429. Les pages HTML obtenues via l'API sont cachées localement dans `output/cache/`. **Ne pas publier automatiquement les fichiers du cache.** La page « Card Series » peut être incluse explicitement avec `--pages` pour compléter les séries ; sinon, les séries du fichier de démarrage sont parcourues.

**En cas de blocage** : demander un export MediaWiki aux administrateurs, ou importer des fichiers obtenus avec permission. Ne pas passer par un proxy ou une technique de contournement.

## 5. Importer des observations de prix

Les prix sont des observations, **pas des cotations générées**. Les ventes déclarées comme confirmées restent au statut `pending_verification` en attendant une vérification humaine.

Colonnes requises :

- `source_record_key` (identifiant observation)
- `printing_source` et `printing_source_record_key` (relient la valeur à une carte importée)
- `observation_type` : `asking_price`, `verified_sale` ou `expert_opinion`
- `amount` : montant en devise (ex. `12,50`)
- `currency` : `EUR`, `USD`, `GBP`…
- `observed_at` : date de l'observation (`AAAA-MM-JJ` conseillé)
- `proof_url` pour une `verified_sale` (obligatoire)

```powershell
py -3 bella_import.py import-file "C:\Exports\observations-prix.csv" --source "historique-prix-partenaire" --kind prices --dry-run
py -3 bella_import.py import-file "C:\Exports\observations-prix.csv" --source "historique-prix-partenaire" --kind prices
```

Le script n'interroge **aucun service de vente en direct** et n'invente aucune estimation. Un prix non rattaché à une carte identifiable est conservé en revue, pas affecté arbitrairement.

## 6. Que voit Mélina ?

`review_summary.csv` regroupe d’abord les problèmes par série/type pour permettre les validations par lots. `review_queue.csv` contient ensuite les cas détaillés, notamment :
- `missing_variant_identifiers` : langue, édition, pays ou finition non prouvés.
- `possible_same_printing` : rapprochement possible, mais incertain.
- `physical_key_name_conflict` : des sources décrivent différemment une même clé physique.
- `source_card_changed` : la donnée de la source a changé après import, sans écraser la version validée.
- `unmatched_price` : prix sans cible identifiée.

**Ce fichier ne constitue pas encore une interface de validation**. Il permettra d'alimenter un back-office ultérieur. On peut filtrer par type et importer par lots afin de réserver l'expertise de Mélina aux cas difficiles.

## 7. Validations et limites

- Idempotence vérifiée : relancer `seed` n'ajoute pas de fiches en double.
- Six tests automatiques inclus ; tests hors réseau : `py -3 -m pip install pytest` puis `py -3 -m pytest -q tests`.
- Base locale de **staging uniquement** ; les tables opérationnelles PostgreSQL/Next.js restent à créer.
- **Ne pas importer la collection privée de Mélina comme s'il s'agissait du catalogue mondial** ; celle-ci devra avoir une table inventaire séparée et un consentement explicite.
- **Aucune image** n'est aspirée, copiée ou publiée.
- Licence/conditions à confirmer avant toute publication de contenus issus de sites tiers.
- Le parseur HTML fonctionne sur des checklists structurées ; les autres modèles nécessiteront des adaptateurs dédiés.
- Pour un très gros import, prévoir des transactions, journaux d'exécution, restauration, validations de schéma et surveillance plus aboutis. Le script est une **V0.2 de démarrage**, pas un extracteur universel.

**Étape suivante :** obtenir un export structuré complet du Wiki, de CCG Trader ou d'un partenaire, en évaluer la qualité sur un lot pilote et ajouter un adaptateur spécifique si nécessaire.
