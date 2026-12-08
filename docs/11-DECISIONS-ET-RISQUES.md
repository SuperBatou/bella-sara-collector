# 11 — Décisions, hypothèses, risques et questions ouvertes

**Mise à jour : 22/11/2026 — document vivant.**

## Décisions validées

| ID | Décision | Portée |
| --- | --- | --- |
| D001 | Construire un équivalent Bella Sara de Pokécardex | Catalogue + collection + cotation + vente/échanges |
| D002 | Ambition internationale : langues, régions, éditions et variantes | Modèle de données dès le début |
| D003 | Réutiliser au maximum les données existantes | Imports et partenariat avant toute saisie manuelle massive |
| D004 | Mélina rejoint l'effort en expertise collection | Référente des différenciations et des validations complexes |
| D005 | Priorité au catalogue V0 puis inventaire V1 | Ventes et reconnaissance photo viennent ensuite |
| D006 | Les prix devront distinguer faits et opinions | Ventes vérifiées, annonces, repères experts distincts |
| D007 | Projet orienté web responsive / installation sur téléphone | PWA proposée, détails techniques encore à valider |
| D008 | Accueil : liste verticale des séries triée par ordre chronologique de sortie (pas alphabétique, pas de grille de tuiles) | `docs/05-UX-UI-ET-PARCOURS.md` §2 |
| D009 | Bandeau d'en-tête décoratif avec titre personnalisable (ex. par défaut « Bella Sara Dex ») | `docs/05-UX-UI-ET-PARCOURS.md` §2 |
| D010 | Page de série affichée dans la langue de compte avec repli sur la langue d'origine si indisponible ; versions alternatives toujours accessibles séparément | `docs/05-UX-UI-ET-PARCOURS.md` §3, `docs/01-PRODUIT-FONCTIONNEL.md` §8 |
| D011 | Cartes promo en fin de liste par défaut, avec module pour les remonter en tête | `docs/05-UX-UI-ET-PARCOURS.md` §3 — portée exacte (par série et/ou accueil) à préciser |
| D012 | Palette pastel : fond de page rose avec étoiles blanches à 4 branches scintillantes (pas le bandeau, qui recevra une photo de chevaux), étiquettes de série mauves, photo de carte agrandissable au clic | `docs/05-UX-UI-ET-PARCOURS.md` §1 |
| D014 | Barre fixe (menu ☰ à gauche, compte à droite) visible en permanence au défilement + bouton « remonter en haut » après défilement | `docs/05-UX-UI-ET-PARCOURS.md` §1 |
| D015 | Espace de présentation (texte + emplacements d'image) entre le bandeau et la liste des séries, plutôt qu'un accès direct à la liste | `docs/05-UX-UI-ET-PARCOURS.md` §1-2 |
| D016 | Fiche carte en modale (numéro/date série/langue/artiste/type/finition, « Inconnu » si non documenté) + case « je la possède » ; cartes non possédées grisées dans la grille ; jauge violette possédé/total sur la liste des séries | `docs/05-UX-UI-ET-PARCOURS.md` §6 bis |
| D017 | Pas d'image de carte scannée publiée sur le site tant que les droits ne sont pas clarifiés (AGENTS.md règle 3, risque R01) ; extraction du wiki limitée aux 33 pages de série, jamais aux pages individuelles de carte (pas de crawl de masse, AGENTS.md règle 4) | `docs/02-SOURCES-ET-STRATEGIE-IMPORT.md`, `docs/09-JURIDIQUE-ET-CONFORMITE.md` |
| D013 | Ordre de priorité confirmé : catalogue complet d'abord (V0), puis case à cocher possédée/non possédée + modale d'ajout de variante (brillante / autre langue) en V1 ; reste des fonctionnalités détaillé plus tard | `docs/05-UX-UI-ET-PARCOURS.md` §6, `docs/01-PRODUIT-FONCTIONNEL.md` §3-4 |
| D018 | Authentification réelle future : service externe (Supabase) plutôt qu'un mot de passe géré uniquement côté client | Choix fait par la porteuse le 04/12/2026 (question posée car le site est un export statique sans backend) ; implémentation différée, en attente des identifiants Supabase |
| D019 | Pas de scraping ni de hotlink des images de carte du wiki Bella Sara, même pour éviter techniquement d'avoir besoin de la licence | Refus motivé le 04/12/2026 (AGENTS.md règle 3, droits non clarifiés même sur les pages File: individuelles, cf. R01) ; seules des photos fournies directement par la porteuse peuvent être publiées |
| D020 | Langue d'interface selon le navigateur : français fixe pour la porteuse, anglais/italien/néerlandais/allemand pour les autres (anglais par défaut sinon) | `docs/05-UX-UI-ET-PARCOURS.md` §12, demande du 04/12/2026 |
| D021 | Retrait du bandeau d'avertissement « Décompte indicatif » sur les pages de série, à la demande explicite de la porteuse, malgré la réserve de AGENTS.md règle 6 (marquer l'incertitude) que ce bandeau servait à respecter | Décision prise en connaissance de cause le 04/12/2026 après qu'une alternative (garder le texte, changer seulement le style) a été proposée et refusée ; les données sous-jacentes (`series-meta.generated.json`, `fetchNotes`/`totalStatedOnPage`) ne sont pas supprimées, seulement retirées de l'affichage public |
| D022 | Toutes les informations légales, de copyright et de source sont regroupées sur la page `/mentions-legales`, liée en pied de page ; plus rien de tel dans le contenu des autres pages | Demande de la porteuse du 04/12/2026 ; AGENTS.md règle 13 |
| D023 | Affichage des photos de cartes prises par la porteuse sur ses propres exemplaires (première série : Bella Silver, 45/45 cartes), dans les vignettes et les fiches ; les images de sources tierces restent exclues (D019 inchangée) | Demande de la porteuse du 06/12/2026. Risque résiduel : la photo est la sienne, mais l'illustration reproduite reste protégée par le droit d'auteur de ses titulaires — décision prise par la porteuse, à réexaminer si le site devient public à grande échelle ou sur demande de retrait |
| D024 | Langue confirmée « English » pour les 4 séries « Bella Series » (Bella Silver, Gold, Copper, Wise Warriors — 214 cartes), d'après la connaissance directe de la porteuse sur ses propres exemplaires ; faux numéro wiki (« unnumbered... ») masqué sous la vignette pour ces 4 séries ; champs Artiste/Type/Finition retirés de la fiche carte pour **toutes** les séries (toujours non documentés par la source, jamais remplis) | Demande de la porteuse du 06/12/2026 ; source déclarée `porteuse-connaissance-directe` dans `services/etl/sources.json` (AGENTS.md règle 2) |
| D025 | Affichage des photos de cartes prises par la porteuse sur ses propres exemplaires de la série Bella Wise Warriors (46/57 cartes le 06/12/2026, complétée à 57/57 le 08/12/2026 avec les 10 cartes équipement et la carte de félicitations, code d'activation masqué) | Demande de la porteuse du 06/12/2026, même traitement que D023 (JPEG 640 px sans EXIF/GPS, images tierces toujours exclues) |
| D026 | Lot d'ajustements UX du 06/12/2026 : bandeau renommé « Gérer sa collection Bella Sara » ; cases « Ma collection »/« Ma wishlist » en fond plein mauve + texte blanc ; espace visuel entre le groupe « Bella Series » et le reste de la liste ; séries promo regroupées tout en bas par défaut (plus mélangées à l'ordre chronologique), case à cocher pour les remonter en tête (reprend D011) ; même case à cocher + espace ajoutés sur chaque page de série pour les cartes promo internes à la série (`cardType === "promo"`) ; sélecteur de langue(s) possédée(s) par carte (plusieurs langues possibles simultanément) quand la série documente ses langues (20 séries, nouvelle donnée `series-languages.ts`) ; tri chronologique/alphabétique ajouté sur la page wishlist (déjà présent sur la collection) ; jauge de progression de l'accueil : les cartes `cardType === "promo"` ne sont plus comptées (pour une série promo elle-même, rien n'est exclu) | Demande de la porteuse du 06/12/2026. Les langues disponibles par série sont une donnée de série, pas de carte (ne remplissent pas `CardReference.language`, AGENTS.md règles 1/11). Les cartes brillantes/foil ne sont **pas** exclues de la jauge : la source ne les marque pas par un champ structuré, seulement par des notes en texte libre trop peu fiables pour un filtre automatique (règle 6, ne pas deviner) — limitation signalée à la porteuse plutôt que contournée par une heuristique |
| D027 | Lot d'ajustements UX du 07/12/2026 : bouton « tout sélectionner » en tête de chaque page de série (ajout en masse à la collection ou à la wishlist) ; la coche « possédée » ouvre désormais une petite modale de choix de langue dès la grille de cartes (pas seulement dans la fiche détaillée), avec deux raccourcis (« langue principale » = langue du navigateur, « toutes les langues ») ou sélection précise ; après 3 choix identiques d'affilée, la modale est sautée (choix appliqué directement) jusqu'au retour sur la page de toutes les séries ; case « tout ajouter à la wishlist » pour les cartes non obtenues sur la page wishlist ; message libre ajouté en tête de la page wishlist (utile au partage) | Demande de la porteuse du 07/12/2026. Même limitation que D026 pour les cartes brillantes/foil, reconfirmée et non recontournée (règle 6) ; le raccourci « même langue » est une préférence de session (`sessionStorage`), pas un réglage durable |
| D028 | Page Native Lights divisée en 6 onglets : « Communes » (cartes 1-28), « Rares US » (29-45), « Objets » (46-55) — ces trois mappent exactement sur des cartes déjà cataloguées, aucune carte déplacée ni renommée — plus « Promos US / Rares EU » et « Promos (Keetowah, Nisqually) », vides et marqués « catégorie connue mais aucune carte cataloguée », et « Autres (non classées) » qui regroupe les 17 cartes « S1/17»-« S17/17 » et les 3 promos non nommées déjà cataloguées, qui ne correspondent à aucune des 5 catégories annoncées | Demande de la porteuse du 08/12/2026 (répartition en 5 onglets selon sa connaissance directe de la série, réponse « Tout » à la question sur la source exacte). Conflit constaté avec les données déjà transcrites (ni « S1-S17 » ni « Keetowah »/« Nisqually » ne correspondent) signalé et clarifié avant implémentation (AskUserQuestion) ; la porteuse a demandé de laisser les 17 cartes « S » telles quelles pour l'instant plutôt que de les rattacher à une catégorie sans certitude (AGENTS.md règles 2, 6, 11) — aucune carte Keetowah/Nisqually n'a été inventée faute de détails sourcés |
| D029 | Lot d'ajustements UX du 08/12/2026 : les séries « certificate » (Baby Bella Certificates, Dreamriders Certificates) suivent désormais le même regroupement que les promos (bas de liste par défaut, remontées ensemble par la même case) ; ligne « Exclusive Danemark/Suède/Norvège » retirée de la liste d'accueil ; espacement doublé entre le groupe « Bella Series » et le reste, et entre les séries principales et les promos (`mt-4` → `mt-9`) ; **les cartes brillantes/foil sont maintenant exclues du total et du compte possédé partout** (`isShinyCard`, détection fiable par motif de numéro source `S<n>/<total>` ou `F<n>/<total>`, vérifiée sans exception sur 773 cartes : leur nom correspond toujours à une carte de base existante, et leur champ `finish`, quand renseigné, décrit un foil/brillant) ; sur la wishlist : bouton « ↶ Annuler » sous la case « tout ajouter » (ne retire que les cartes réellement ajoutées par cette action, pas celles déjà en wishlist avant) ; bouton « Valider »/« Modifier » pour le message libre (évite l'enregistrement à chaque frappe) ; étoile « favorite/prioritaire » sous chaque carte de la wishlist (indépendante de ✓/♥) + case pour les remonter en haut de chaque série | Demande de la porteuse du 07-08/12/2026. La détection des brillantes est un motif structurel de la source elle-même (déjà transcrit, pas une déduction) — contrairement à la tentative précédente basée sur les notes en texte libre (D026), jugée alors trop peu fiable ; celle-ci est vérifiée à 0 exception et documentée en commentaire dans `data/cards.ts` |

## Hypothèses non encore vérifiées

- Les administrateurs des bases existantes accepteront un export ou un partenariat.
- Les conditions de réutilisation permettront d'héberger des visuels de cartes sur un site public.
- Une proportion substantielle des variantes est déjà décrite et récupérable sans validation individuelle.
- Les vendeurs pourront connecter leur compte eBay avec les autorisations nécessaires.
- Les données de prix seront assez abondantes pour fournir des fourchettes fiables sur une part significative des impressions.

Aucune de ces hypothèses ne doit être transformée en promesse publique.

## Risques et mitigation

| ID | Risque | Gravité | Réponse |
| --- | --- | --- | --- |
| R01 | Droits images et marque | Critique | Permissions écrites, placeholders, retrait et crédits |
| R02 | Extraction non autorisée de catalogues tiers | Critique | Contrats/export/API avec consentement et contrôle par source |
| R03 | Fusion erronée FR/US/DE ou foil | Critique | Clés physiques, preuve, revue experte, annulation de fusion |
| R04 | Prix trompeurs par manque de ventes | Forte | Fiabilité affichée, abstention quand insuffisant |
| R05 | Épuisement de Mélina par validations | Forte | Validation uniquement des exceptions, regroupement des cas |
| R06 | Saisie trop lente pour gros collectionneurs | Forte | Grille par série, import CSV, quantité/doubles, scanner plus tard |
| R07 | Dépendance aux API marketplace | Forte | Export manuel fiable d'abord, connecteurs optionnels |
| R08 | Atteinte aux collections privées | Critique | ACL/RLS, tests d'accès, privées par défaut, backups |
| R09 | Coûts de stockage/scan et requêtes | Moyenne | Dérivées optimisées autorisées, quotas, cache et reporting |
| R10 | Communautés percevant une captation de leur travail | Forte | Partenariats, attribution, échanges de corrections |
| R11 | Marketplace interne trop complexe | Forte | Paiement interne reporté ; étude juridique avant décision |
| R12 | Chiffres « complétude » erronés | Forte | Totaux par périmètre sourcé, inconnus explicites |

## Questions ouvertes prioritaires

1. **Données** : quelles sources permettront réellement un export / affichage public ; quelles restrictions et formes d'attribution ?
2. **Marque/visuels** : quelles autorisations Bella Sara Company ApS accepterait-elle pour un projet communautaire pouvant devenir commercial ?
3. **Mélina** : sous quel format dispose-t-elle d'un éventuel inventaire, si elle souhaite le partager ? **Pas bloquant pour la V0.**
4. **Tech** : hébergement PostgreSQL/auth et budget mensuel maximal souhaité ?
5. **Communauté** : profils publics opt-in, contributions modérées ; politique sur utilisateurs mineurs ?
6. **Ventes** : marketplace interne **avec** paiements un jour, ou aide à la vente externe seulement ?
7. **Cotations** : les preuves de ventes seront-elles obtenues via contributions, partenariat, ou source de données sous licence ?
8. **Marque produit** : garder « Bella Sara Collector » comme nom de travail ou choisir un nom indépendant non susceptible de confusion ?

## Décisions différées

- Prestataire exact de base de données/auth.
- Nom de domaine et marque définitive.
- Modèle économique : gratuit/freemium/abonnement/commission.
- Paiement intégré et périmètre de marketplace.
- Échelle exacte des états des cartes ; critères de rareté experts.
- Choix des services de reconnaissance photo et de traduction.

## Format du journal des décisions

Pour chaque nouvelle décision, ajouter : `ID`, `date`, `question`, `options`, `décision`, `motif`, `décideurs`, `conséquences`, `documents modifiés`, `statut`.


## Journal d’implémentation — 22 novembre 2026, ETL V0.2

- Livré : `services/etl/bella_import.py`, registre `sources.json`, base locale SQLite, semences documentaires et six tests hors réseau.
- La base contient initialement 29 séries/sous-séries et 5 références partielles issues du Wiki Bella Sara ; **aucune variante n'est présumée vérifiée**.
- Les outils importent CSV/TSV/JSON et, sous réserve de formats compatibles, des tableaux HTML ; l'accès API MediaWiki est expérimental et non confirmé.
- Les URLs et droits de provenance sont conservés ; aucune image importée ; aucune cote réelle disponible.
- L'identification conservatrice interdit la fusion aveugle d'impressions lorsque langue/édition/marché/finition manquent.
- P0 suite : obtenir les accords/exports, créer l'adaptateur de source le plus riche et brancher une interface de revue destinée à Mélina.
- Risque : certaines checklists possèdent des présentations HTML variées nécessitant des parseurs spécifiques, le parseur générique n'est pas exhaustif.
- Risque : le modèle de staging SQLite ne remplace pas les migrations PostgreSQL du produit final.

## Journal d'implémentation — 3 décembre 2026, séries « Bella » 2005-2006

- Source : [Bella Sara Wiki — Card Series](https://bellasara.wiki.gg/wiki/Card_Series), révision du 21/06/2026 (oldid 106271), lecture d'une seule page publique (pas de contournement anti-bot, pas d'aspiration de masse).
- Constat : la page distingue une section « Bella Series » (Bella Silver sept. 2005, Bella Gold déc. 2005, Bella Copper mars 2006, Bella Wise Warriors oct. 2006 — « exclusive to Denmark, Sweden, and Norway ») absente du fichier `services/etl/data/seed_sets.csv` (29 lignes), antérieure et distincte de la série « Bella Sara » qui commence avec « First Series » (oct. 2006).
- Ajout de ces 4 lignes avec `set_type=bella_series` (type dédié pour ne pas les confondre avec la série « Bella Sara » principale, cf. règle AGENTS.md n°1) ; total désormais **33 séries/sous-séries**. Aucune carte individuelle de ces 4 séries n'a été transcrite (hors périmètre de la page listée) : aucune invention d'impression.
- Tests mis à jour (`services/etl/tests/test_importer.py`, compte 29→33, `source_versions` 34→38) ; suite complète relancée et verte. Sauvegarde prise avant réexécution (`output/backup-avant-maj-bella-series.sqlite3`) ; `seed` relancé : idempotent, 0 doublon, 0 erreur.
- Documents mis à jour en conséquence : `AGENTS.md` (état du code), `services/etl/README.md` (décompte des séries).
- **Limite identifiée (non corrigée ici) :** le tri `ORDER BY release_year, slug` (exports `sets.csv`/rapport) n'ordonne pas par mois réel dans une même année (ex. 2007 : Second Series mars, Northern Lights juin, Ancient Lights oct., Mythology nov. ne sortent pas dans cet ordre alphabétique). Pour la liste chronologique de la page d'accueil (D008), il faudra soit un champ de tri numérique (année+mois), soit un classement manuel validé par Mélina avant mise en production.
- Aucune image, prix ou carte individuelle supplémentaire n'a été importée ; droits d'image toujours non évalués pour ce projet.

## Journal d'implémentation — 3 décembre 2026, première version du site (`apps/web`)

- Livré : squelette Next.js 15 / React 19 / TypeScript / Tailwind sous `apps/web`, conforme à la stack cible de `docs/04-ARCHITECTURE-TECHNIQUE.md` §1 (choix provisoire déjà documenté, pas un nouveau choix).
- Reprend fidèlement D008-D013 et §1-3/§6 de `docs/05-UX-UI-ET-PARCOURS.md` : bandeau personnalisable (`src/config/site.ts`), liste verticale chronologique des 33 séries avec module « promos en tête » (réglage persistant `localStorage`), page de série avec repli et avertissements d'incertitude, case à cocher + modale « version brillante / autre langue », photo agrandissable (placeholder, aucune image réelle).
- Les 33 séries et les 5 références de cartes partielles viennent de `services/etl/data/*.csv` (mêmes sources, mêmes réserves) ; recopiées en TypeScript (`apps/web/src/data/`) plutôt que lues depuis la base SQLite, faute de backend pour l'instant — **aucune nouvelle donnée inventée**.
- **Corrige localement** le tri chronologique (`setsInChronologicalOrder` trie par année puis mois réel) ; la limite notée plus haut (export CSV/SQL encore trié par année+alphabétique) n'est pas corrigée côté `services/etl`, seulement contournée côté front — reste à faire avant de brancher une vraie base.
- Pas de compte, pas de confidentialité réelle, pas de backend : toute donnée « possédée »/« variante ajoutée » reste dans le navigateur local, perdue au nettoyage du cache. Definition of Done non applicable en entier (pas de test automatisé ajouté pour ce front — à faire avant de considérer une fonctionnalité « terminée »).
- Prochaine étape suggérée : tests (Playwright/Vitest), page des cartes promo si elle doit être une entrée distincte de l'accueil (question ouverte §3), puis vrai backend/compte avant tout accès public à une collection personnelle.

## Journal d'implémentation — 4 décembre 2026, retours esthétique/navigation (D012 révisé, D014, D015)

- Retour du porteur : le fond rose + étoiles était sur le bandeau au lieu du fond de page ; les étoiles devaient être des sparkles à 4 branches (N/S/E/O), pas des points ; le bandeau recevra une vraie photo de chevaux (à venir, non fournie ici).
- Appliqué : fond de page (`bg-stars-pink`, `apps/web/src/app/globals.css`) rose avec sparkle SVG généré (pas un visuel officiel) ; bandeau redevenu une zone neutre avec cadre pointillé et texte « photo de chevaux à venir » (`apps/web/src/components/Hero.tsx`), prêt à recevoir l'image fournie séparément.
- Ajouté : barre fixe menu/compte (`TopBar.tsx`, `MenuDrawer.tsx`, `AccountButton.tsx`) et bouton « remonter en haut » (`BackToTop.tsx`) — explicitement demandés comme importants, ne pas retirer sans redemander. Le menu n'active que « Explorer » ; les autres entrées sont visibles mais marquées « Bientôt », pour ne pas laisser croire à une fonctionnalité déjà disponible (AGENTS.md règle 11).
- Ajouté : `IntroSection.tsx`, espace de présentation avant la liste des séries, texte sobre + emplacements d'image marqués « à venir » — pas de contenu inventé sur des fonctionnalités non construites.
- Suppression de `Header.tsx` (remplacé par `Hero.tsx` + `TopBar.tsx`), devenu sans référence.
- Build de production revérifié (export statique OK) avant republication.

## Journal d'implémentation — 4 décembre 2026, import des 33 listes de cartes (source `wiki-series-pages`)

**Demande :** recenser toutes les cartes de chaque série depuis le wiki fourni, alimenter le site, fiche carte en modale avec case « je la possède », jauge de progression par série.

**Collecte :** 4 agents, chacun borné à un sous-ensemble fixe des 33 pages de série déjà identifiées (liens exacts obtenus depuis `Card_Series`), **sans suivre aucun lien vers une page de carte individuelle** (pas de crawl de masse, AGENTS.md règle 4). Aucune page bloquée (pas de 403/429/CAPTCHA). 2662 lignes brutes → **2495 cartes retenues** après suppression de 167 doublons exacts (même série+nom+numéro) détectés pendant la consolidation.

**Import :** `services/etl/data/seed_cards_wiki_series_pages.csv` → `python bella_import.py import-file --kind cards --dry-run` puis import réel, source déclarée dans `sources.json` (`wiki-series-pages`, licence à vérifier, images explicitement exclues). Résultat : 2495 créations, 0 erreur ; **2500 `reviews_open`** (`missing_variant_identifiers` quasi systématique — langue/édition/marché/finition non documentés par la source pour la quasi-totalité, donc **aucune fusion de variante n'a été tentée**, conformément à la règle « pas de fusion sans identification physique complète ») + 5 `possible_same_printing` (noms identiques à des numéros différents dans une même série, ex. Mythology) à trancher par Mélina, pas par une heuristique.

**Réserves connues par série (à lire avant de présenter une série comme complète ou de calculer un taux de complétion) :**
- **Comptages qui ne correspondent pas au total affiché par le wiki lui-même** (incohérence de la source, non résolue par nous) : Bella Gold, Bella Copper, Northern Lights, Ancient Lights, Mythology, Magical Friends, Baby Bella, Treasures, Royalty, Bella's Ball, Sunflowers, Spring Carnival, Summer Camp.
- **Pages tronquées à la lecture** (dépassaient la limite d'une requête de récupération unique ; onglets non anglais, parfois des sections Energy, non lus pour rester dans un fetch borné, pas une seconde requête) : Second Series (~200k/298k caractères lus), et les 8 séries du lot 2 (Mythology → Sunflowers, ~1/3 de pages de 140-300k caractères).
- **Sections Energy introuvables dans le texte lu malgré un onglet annoncé** : First Series, Northern Lights, Ancient Lights.
- **Comptage volontairement incomplet signalé par la source elle-même** : Foals (« 45 of 55 »), Baby Bella Certificates (« Exact Number Unknown »).
- **« Foals - 2017 Promos » pourrait être une réimpression/variante d'un autre set promo** (comparaison recto/verso 2013↔2017 vue sur la page) — à vérifier avant de la traiter comme une série pleinement distincte.
- Détail complet, série par série : `apps/web/src/data/series-meta.generated.json` (`totalStatedOnPage`, `fetchNotes`) et la colonne correspondante affichée sur chaque page de série du site (« Décompte indicatif »).

**Droits d'image (rappel R01/D017) :** aucune des 33 pages ne donne de licence/droit pour les scans de cartes — seule la licence de texte CC BY-SA du site, qui ne couvre pas les images (AGENTS.md règle 3). Une page (Dreamriders Certificates) contient une note vague indiquant qu'une information aurait été « copiée sans permission » ailleurs — signalé, non exploité. **Aucune image n'a été téléchargée ni publiée** ; le site garde un placeholder silhouette partout. Artiste/illustrateur : absent de toutes les pages lues, champ `artist` donc `null` sur les 2495 cartes — c'est fidèle à la source, pas un oubli.

**Site :** `apps/web/src/data/cards.ts` importe désormais `cards.generated.json` (2495 cartes) au lieu des 5 cartes codées en dur ; fiche carte en modale (numéro, date de série, langue, artiste, type, finition — « Inconnu » si non documenté) avec case « je la possède » ; cartes non possédées grisées dans la grille ; jauge violette possédé/total sur l'accueil, avec repli explicite « Cartes non encore répertoriées » là où il n'y a pas encore de données (nulle part après cet import, mais le code le gère si une série future en manque).

**Pas fait / explicitement hors de ce lot :** aucune image, aucun prix, aucune donnée d'artiste inventée ; pas de résolution des incohérences de comptage du wiki (laissées à Mélina) ; pas de nouvel import ETL vers PostgreSQL (toujours une base SQLite de staging) ; pas de contact pris avec les détenteurs de droits.

## Journal d'implémentation — 4 décembre 2026, correctif des 2495 URL source mal encodées

**Bug constaté en vérifiant le site publié** : les 2495 `source_url` générées lors de la consolidation portaient des guillemets encodés en trop (ex. `https://bellasara.wiki.gg/wiki/%22Second_Series%22` au lieu de `https://bellasara.wiki.gg/wiki/Second_Series`), rendant le lien « Source » de chaque fiche carte invalide. Corrigé dans `apps/web/src/data/cards.generated.json` (2495 lignes), `apps/web/src/data/series-meta.generated.json` (33 lignes) et `services/etl/data/seed_cards_wiki_series_pages.csv` (2495 lignes) ; base SQLite de staging réinitialisée puis réimportée à l'identique sur les comptages (33 séries, 2500 impressions, 2533 versions brutes, 2505 revues ouvertes — inchangé, seule l'URL était fautive).

**Risque process noté en passant (non corrigé ici) :** en réimportant pour vérifier le correctif, un enchaînement `import-file --dry-run` suivi du même `import-file` réel sur la même base a produit un doublement des `raw_versions`/`reviews_open` (5028/5000 au lieu de 2533/2505), alors que le mode simulation annonce « aucune modification permanente ». Contourné ici en relançant sur une base fraîche sans repasser par le dry-run intermédiaire. À investiguer avant de s'appuyer sur l'enchaînement dry-run→réel comme garanti idempotent (AGENTS.md règle 5).

## Journal d'implémentation — 4 décembre 2026, retouches UI (cases possession/wishlist, bandeau, dates)

- Ajout des deux cases de bascule sous chaque vignette de carte (✓ possédée / ♥ wishlist, indépendantes) — précisé en D016 bis de `docs/05-UX-UI-ET-PARCOURS.md`, stockage `localStorage` uniquement.
- Retrait des deux pastilles blanches des lignes de la liste des séries (badge de type et piste de jauge), puis retrait du texte du badge lui-même sur demande explicite : la ligne n'affiche plus que le nom, la région éventuelle, la date et la jauge.
- Dates abrégées sur 3 lettres (`Sep 2005` au lieu de `Septembre 2005`) via `formatDateLabel()` dérivée du mois déjà connu — aucun nouveau mois inventé, les libellés sans mois (année seule, "Printemps 2013 (annoncée, non sortie)") restent inchangés.
- **Bandeau d'accueil** : image fournie directement par la porteuse dans la conversation (pas une image du wiki, pas un visuel officiel Bella Sara — donc hors du champ de la réserve de droits d'AGENTS.md règle 3, qui concerne les scans tiers) ; enregistrée dans `apps/web/public/images/hero-banner.jpg` et affichée via `next/image` dans `Hero.tsx`. Le bandeau placeholder en pointillés est retiré.

## Journal d'implémentation — 4 décembre 2026, pages « Ma collection »/« Ma wishlist », refus droits d'image, décision auth (D018-D020)

- **Retrait du texte « par série »** des deux raccourcis d'accueil ajoutés précédemment (demande explicite, pas de changement de logique).
- **Pages « Ma collection » (`apps/web/src/app/collection/page.tsx`) et « Ma wishlist » (`apps/web/src/app/wishlist/page.tsx`)** livrées : regroupent `ALL_CARDS` par série via `isCardOwned`/`isCardWishlisted` (`localStorage`, même limite de persistance que le reste — rien n'est un vrai compte) ; « Ma collection » propose un tri chronologique ou alphabétique, « Ma wishlist » reste chronologique et exclut les cartes déjà possédées. Nouveau `apps/web/src/lib/wishlist.ts`, miroir de `ownership.ts`.
- **Demande d'authentification réelle (bouton « Compte »)** : le site étant un export statique sans serveur, question posée à la porteuse sur l'option technique ; **D018** retenue (Supabase), implémentation différée tant que les identifiants ne sont pas fournis. `AccountButton.tsx` reste un placeholder « Bientôt » dans l'intervalle.
- **Demande d'ajout des images de carte depuis le wiki, puis de hotlink pour contourner la licence** : les deux refusées (**D019**). Vérification concrète effectuée sur une page `File:` individuelle du wiki (`File:2nd_01_alibi.jpg`) : aucune licence/droit sur l'image elle-même, seule la licence CC BY-SA du texte du site s'affiche en pied de page (ne couvre pas les images, AGENTS.md règle 3). Le hotlink ne résout pas le problème de droit (affichage public non autorisé reste un affichage public non autorisé) et a aussi été refusé pour fragilité technique. Aucune image de carte n'a été ajoutée.
- **Internationalisation par langue du navigateur (D020)** : nouveau module `apps/web/src/i18n/` (`translations.ts` : dictionnaire fr/en/it/nl/de, ~70 clés ; `LanguageContext.tsx` : détection `navigator.language`, français fixe pour la porteuse non applicable techniquement — voir limite ci-dessous, repli anglais). Tous les composants/pages affichant du texte utilisateur sont passés par `useLocale()`/`t()` ; `formatDateLabel()` (`apps/web/src/data/sets.ts`) prend désormais la langue en paramètre pour abréger les mois dans la bonne langue (ex. « Dec »/« Dez »/« Dic » au lieu de toujours « Déc »).
  - **Limite documentée** (`docs/05-UX-UI-ET-PARCOURS.md` §12) : export statique sans serveur → premier rendu toujours en français avant bascule post-hydratation vers la langue détectée ; pas de préférence enregistrée, redétection à chaque visite.
  - **Restent non traduits par choix** (données du catalogue, pas du texte d'interface) : noms de série/carte, notes de région, libellés de date sans mois connu (ex. « Printemps 2013 (annoncée, non sortie) ») — éviter d'inventer une traduction de données sourcées (AGENTS.md règle 11).
  - Vérifié manuellement dans le navigateur de prévisualisation pour les 5 langues (accueil, page de série, fiche carte en modale) en simulant `navigator.language` ; build de production (`NEXT_BASE_PATH` + `next build`) revérifié sans erreur avant publication.

## Journal d'implémentation — 4 décembre 2026, retrait du bandeau d'avertissement des pages de série (D021)

- **Demande** : retirer le texte des bandeaux blancs en haut de la liste des cartes de chaque page de série (le bandeau `⚠ Décompte indicatif : le wiki indique N carte(s)...` / avertissement de page tronquée, affiché sur 13+ séries selon les réserves listées plus haut dans ce journal).
- **Alerte soulevée avant d'agir** : ce bandeau était le seul mécanisme d'affichage respectant AGENTS.md règle 6 (« marquer l'incertitude ») pour les séries où le compte de cartes diverge de ce qu'indique le wiki, ou où la page source a été lue tronquée. Deux options proposées à la porteuse : garder le texte en changeant seulement le style, ou retirer tout le bandeau. **Elle a choisi le retrait complet**, en connaissance de la réserve.
- **Fait** : suppression du bloc JSX conditionnel (`hasCaveat`) dans `apps/web/src/components/SeriesPageContent.tsx` ; nettoyage en cascade du code devenu mort (prop `meta` retirée de `SeriesPageContent`, lecture de `series-meta.generated.json` retirée de `apps/web/src/app/series/[slug]/page.tsx`, clés de traduction `series.caveatLabel`/`series.caveatMismatch` retirées des 5 dictionnaires `apps/web/src/i18n/translations.ts`).
- **Pas supprimé** : le fichier `apps/web/src/data/series-meta.generated.json` lui-même (33 entrées `totalStatedOnPage`/`fetchNotes`) et les réserves documentées plus haut dans ce journal restent disponibles pour un usage futur (ex. interface de revue de Mélina évoquée dans AGENTS.md « Priorité immédiate »), seul l'affichage public est retiré.
- **Conséquence à connaître** : les visiteurs du site ne voient plus que le compte de cartes recensées sur chaque page de série, sans indication que ce chiffre peut différer de celui du wiki ou être incomplet pour les séries concernées ; cette information reste uniquement dans ce document et dans les données générées.

## Journal d'implémentation — 4 décembre 2026, page « Informations légales » (D022)

- Nouvelle page `/mentions-legales` (5 langues) et pied de page (`Footer.tsx`) avec un seul petit lien.
- Retirés du reste du site : « non officiel » (bandeau, présentation, description de la page), ligne « Source » de l'accueil, des pages de série et des fiches carte, réserves sur la langue/édition/finition, motif de droits sous l'image absente.
- Ajoutés sur la page : non-affiliation (formulation de `docs/09` §1), droits des titulaires, sources par série, licence CC BY-SA 4.0 du texte du wiki, fiabilité des données.
- **Manque encore** (non inventé) : identité de l'éditeur, contact et procédure de retrait, hébergeur, politique de confidentialité (`docs/09` §7).

## Journal d'implémentation — 6 décembre 2026, photos de la série Bella Silver (D023)

- **Source** : archive `Archive1.zip` fournie par la porteuse, 45 photos HEIC `IMG_4216` → `IMG_4260` (prises le 04/12/2026 entre 19:48:14 et 19:53:44 d'après l'EXIF ; ordre des noms de fichiers = ordre de prise de vue). Les fichiers `__MACOSX/` de l'archive sont ignorés.
- **Association** : l'ordre de prise de vue correspond exactement à l'ordre des 45 cartes `bella-silver` du site (alphabétique wiki, Angel → Yellow). **Chaque association a été vérifiée visuellement sur le nom imprimé de la carte** (aucune déduction).
- **Traitement** : conversion HEIC → JPEG 640 px de haut, qualité 80, **métadonnées EXIF (dont localisation GPS) non recopiées** ; fichiers `apps/web/public/images/cards/bella-silver/NN-nom.jpg` (~2,5 Mo au total).
- **Code** : `apps/web/src/data/card-images.generated.json` (setSlug → numberRaw → chemin + nom du fichier d'origine pour traçabilité) et `apps/web/src/data/card-images.ts` (`getCardImageUrl`). `CardTile.tsx` affiche la photo dans la vignette (toujours grisée si non possédée) et en grand dans la fiche ; sinon silhouette 🐴 et mention « Image non disponible » comme avant. `next.config.mjs` expose `NEXT_BASE_PATH` aux composants client pour que les chemins d'image fonctionnent sur GitHub Pages.
- **Non modifié** : aucune donnée de carte (langue, édition, finition restent inconnues) ; les photos ne servent pas de preuve de variante.
- **Vérifié** : 45 images chargées sans erreur sur `/series/bella-silver/` (serveur de dev), fiche Diamond contrôlée à l'écran.
- **Archive d'origine** : `Archive1.zip` laissée à la racine, non versionnée (photos sources volumineuses).

## Journal d'implémentation — 6 décembre 2026, langue confirmée et simplification de la fiche carte (D024)

- **Donnée mise à jour** : `language` passé de `null` à `"English"` pour les 214 cartes des 4 séries « Bella Series » (Bella Silver 45, Bella Gold 51, Bella Copper 61, Bella Wise Warriors 57), d'après la connaissance directe de la porteuse sur ses propres exemplaires — pas une déduction ni une donnée inventée (AGENTS.md règle 11). Source déclarée `porteuse-connaissance-directe` dans `services/etl/sources.json` (règle 2 : aucune donnée sans source).
- **Fichiers modifiés** : `services/etl/data/seed_cards_wiki_series_pages.csv` (seed ETL, 214 lignes) et `apps/web/src/data/cards.generated.json` (données du site, 214 entrées) — seul le champ `language` change, rien d'autre n'est touché sur ces lignes.
- **Faux numéro masqué** : ces 4 séries n'ont pas de numéro imprimé réel (le wiki assigne une position alphabétique ou d'ordre de page, cf. champ `note` des cartes) ; le sous-titre `unnumbered (...)` sous la vignette est désormais masqué pour ces 4 séries uniquement (`HIDE_NUMBER_SLUGS` dans `apps/web/src/components/CardTile.tsx`). Le champ « Numéro » de la fiche en modale n'est pas concerné par cette demande et continue de l'afficher.
- **Champs retirés de la fiche carte pour toutes les séries** : Artiste, Type, Finition — ces champs n'ont jamais été renseignés par la source (`artist`/`finish` toujours `null`, `cardType` toujours `"unknown"` sauf quelques exceptions Energy/Promo/Règles non affichées autrement) et sont désormais jugés inutiles à l'affichage. Les clés de traduction correspondantes (`card.artist`, `card.type`, `card.finish`, `cardType.*`) retirées des 5 dictionnaires i18n. **Les données elles-mêmes ne sont pas supprimées** (`artist`, `cardType`, `finish` restent dans `cards.generated.json`), seul l'affichage est retiré — même principe que D021.
- **Vérifié** : build de production sans erreur ; fiche Angel (Bella Silver) contrôlée dans le navigateur de prévisualisation — « Langue : English » affiché, pas de sous-titre de numéro sous la vignette, pas de champ Artiste/Type/Finition ; série First Series (hors des 4) contrôlée pour confirmer que son numéro réel (`1/55`) reste affiché normalement.

## Journal d'implémentation — 6 décembre 2026, photos de la série Bella Wise Warriors (D025)

- **Source** : archive `Archive 2.zip` fournie par la porteuse, 46 photos HEIC `IMG_4491` → `IMG_4536`. Les fichiers `__MACOSX/` de l'archive sont ignorés.
- **Association** : **contrairement à Bella Silver, l'ordre de prise de vue ne correspond pas exactement à l'ordre alphabétique wiki** (deux inversions constatées : Rubin photographiée avant Resident, Sun avant Stribes). Chaque photo a donc été identifiée individuellement par son nom imprimé plutôt que par déduction d'ordre, puis reclassée selon l'ordre catalogue (wiki) pour la numérotation des fichiers. 46 des 57 cartes de la série sont couvertes ; les 10 cartes « équipement » (Flying Horseshoe, Grooming, Hoof Care, Jodhpurs, Jumping Saddle, Riding Boots, Riding Lesson, Rug (Blanket), Training Saddle, Treasure Key) et la Congratulations Card n'ont pas été photographiées et restent sans image.
- **Traitement** : conversion HEIC → JPEG 640 px de haut, qualité 85, métadonnées EXIF (dont GPS) non recopiées ; fichiers `apps/web/public/images/cards/bella-wise-warriors/NN-nom.jpg`.
- **Code** : entrées ajoutées dans `apps/web/src/data/card-images.generated.json` sous la clé `bella-wise-warriors` (même mécanisme que D023, aucun changement de code nécessaire dans `CardTile.tsx`/`card-images.ts`).
- **Non modifié** : aucune donnée de carte autre que l'image (langue déjà confirmée par D024).
- **Vérifié** : 46 fichiers présents, un échantillon (Resident/Rubin, inversion vérifiée) recontrôlé sans EXIF.
- **Archive d'origine** : `Archive 2.zip` laissée à la racine, non versionnée (comme `Archive1.zip`, D023).
- **Complément du 8 décembre 2026** : archive `Archive 3.zip` (11 photos, `IMG_4745` → `IMG_4756`, 10 JPG + 1 PNG, sans EXIF) couvrant les 11 cartes manquantes. Ordre de prise de vue = ordre catalogue, **chaque association vérifiée sur le nom imprimé**. Fichiers `47-flying-horseshoe.jpg` → `57-congratulations-card.jpg` (JPEG 640 px, qualité 80). **Le code d'activation unique imprimé sur la Congratulations Card (code Bellacard lié à l'exemplaire de la porteuse) a été masqué** avant publication (AGENTS.md : pas d'identifiant/jeton dans le dépôt). Série désormais à 57/57 photos. `Archive 3.zip` laissée à la racine, non versionnée.

## Journal d'implémentation — 6 décembre 2026, lot d'ajustements UX (D026)

- **Bandeau** : `hero.tagline` (5 langues) et `SITE_CONFIG.tagline` (`apps/web/src/config/site.ts`, meta description) remplacés par « Gérer sa collection Bella Sara » / traductions équivalentes.
- **Raccourcis accueil** : `IntroSection.tsx`, fond `bg-bellamauve-300/40` → `bg-bellamauve-600` (plein), texte `text-bellamauve-700` → `text-white`.
- **Groupement des séries** : `SeriesList.tsx` affiche désormais par défaut `setsWithPromosLast()` (nouvelle fonction, `apps/web/src/data/sets.ts`) au lieu de l'ordre chronologique brut qui mélangeait les promos ; un espace visuel (`mt-4`) est ajouté à la frontière entre le groupe « Bella Series » et le reste, et à la frontière du groupe promo. La case à cocher existante (D011) garde son rôle : remonter les promos en tête (`setsWithPromosFirst`, inchangée).
- **Cartes promo internes à une série** : `SeriesPageContent.tsx` sépare désormais `cards` en `mainCards`/`promoCards` (`cardType === "promo"`), affichés en deux blocs avec un espace (`mt-8`) entre eux, et une case à cocher (clé i18n `home.promosFirst` réutilisée) pour inverser l'ordre des deux blocs. Préférence persistée dans le même `localStorage` que l'accueil (`PROMOS_FIRST_STORAGE_KEY`, nouveau fichier `apps/web/src/lib/preferences.ts`), donc un seul réglage partagé.
- **Jauge de progression (accueil)** : nouvelle fonction `getCountableCardsForSet(set)` dans `apps/web/src/data/cards.ts` — exclut les cartes `cardType === "promo"` du total et du compte possédé pour une série principale ; une série qui est elle-même de type promo (`setType === "promo"`, ex. Plushie Promos) garde toutes ses cartes (rien à exclure, sinon elle afficherait 0/0 à tort). Les cartes brillantes/foil ne sont pas exclues (pas de champ structuré fiable, voir tableau de décisions ci-dessus).
- **Langue(s) possédée(s)** : nouveau fichier `apps/web/src/data/series-languages.ts` (`SERIES_LANGUAGES`, 20 séries, liste fournie par la porteuse le 06/12/2026, source `porteuse-connaissance-directe`). `apps/web/src/lib/ownership.ts` gère désormais, en plus du drapeau simple `owned:*`, un ensemble de langues possédées par carte (`owned-langs:*`, plusieurs langues possibles à la fois), synchronisé avec le drapeau simple. `CardTile.tsx` affiche un sélecteur de langues (cases à cocher multiples) dans la fiche, uniquement quand la série possède une entrée dans `SERIES_LANGUAGES` ; l'ancien bouton de démo générique « Autre langue » est retiré (remplacé par ce sélecteur réel), le bouton démo « Version brillante » reste inchangé (hors demande).
- **Tri de la wishlist** : `apps/web/src/app/wishlist/page.tsx` reçoit le même sélecteur chronologique/alphabétique que « Ma collection » (clés i18n `collection.sortBy`/`chronological`/`alphabetical` réutilisées).
- **Vérifié** : build de production sans erreur ; page d'accueil contrôlée (bandeau, cases pleines, groupe Bella Series séparé, promos en bas puis remontées via la case) ; page de série Bella Wise Warriors contrôlée (Tao (promo) isolé avec espace, case à cocher fonctionnelle) ; fiche d'une carte Second Series contrôlée (sélecteur 7 langues, plusieurs cases cochables) ; wishlist contrôlée (tri alphabétique/chronologique).

## Journal d'implémentation — 7 décembre 2026, sélection en masse, modale de langue et message wishlist (D027)

- **Modale de langue** (`apps/web/src/components/LanguageChoiceModal.tsx`, nouveau) : proposée dès que la coche « possédée » est activée sur la grille d'une série dont les langues sont documentées (`CardTile.tsx`, fonction `requestOwned`) — avant, le choix de langue n'existait que dans la fiche détaillée (pills manuelles, toujours présentes, inchangées). Deux raccourcis (« langue principale », résolue depuis la langue d'interface détectée via `mainLanguageForLocale` dans `data/series-languages.ts` ; « toutes les langues ») + sélection précise.
- **Raccourci « même langue 3 fois d'affilée »** (`apps/web/src/lib/quick-language.ts`, nouveau, `sessionStorage`) : après 3 choix identiques consécutifs, la modale est sautée et la langue est appliquée directement (`getQuickChoice`) ; remis à zéro au retour sur la page d'accueil (`SeriesList.tsx`, `clearQuickChoice`) pour ne pas appliquer la langue d'une série à une autre série par erreur après un long moment.
- **Tout sélectionner** (`SeriesPageContent.tsx`) : deux boutons en tête de chaque page de série — tout ajouter à la collection (ouvre la modale de langue une fois pour toute la série si elle est documentée, puis l'applique à toutes les cartes affichées) et tout ajouter à la wishlist. Un compteur `bulkVersion` force le remontage des `CardTile` pour qu'ils relisent `localStorage` après l'écriture en masse.
- **Wishlist** (`apps/web/src/app/wishlist/page.tsx`) : case « tout ajouter » pour les cartes non obtenues (action ponctuelle, pas une préférence persistée — la case se décoche d'elle-même) ; `<textarea>` de message libre persistée (`bella-sara-dex:wishlist-note`), affichée avant les listes de séries.
- **Vérifié** : build de production sans erreur ; tests ETL (6/6) ; navigateur — modale de langue ouverte sur une carte de Second Series (raccourci « Langue principale (French) », 7 pills), confirmée 3 fois d'affilée sur des cartes différentes, 4ᵉ carte cochée sans modale (langue appliquée directement) ; page wishlist contrôlée (textarea et case « tout ajouter » affichées). Boutons « tout sélectionner » vérifiés visuellement (accessibilité) sur la page de série ; le clic effectif des deux boutons et l'action « tout ajouter » de la wishlist n'ont pas été rejoués en direct faute de temps disponible dans cette session — à revérifier à la prochaine occasion.

## Journal d'implémentation — 8 décembre 2026, onglets Native Lights, brillantes, certificates et ajustements wishlist (D028, D029)

- **Détection des brillantes/foil** (`apps/web/src/data/cards.ts`, `isShinyCard`) : motif `/^[SF]\d+\/\d+$/` sur `numberRaw`. Vérifié par script sur l'ensemble du catalogue (773 cartes concernées, 18 séries) : chaque carte « S »/« F » a un nom identique à une carte de base déjà numérotée dans la même série (0 exception), et son champ `finish`, quand renseigné (71 % des cas), décrit explicitement un foil (« Mirror foil », « Flat foil »… ). Les préfixes « P »/« PS » (promo, `cardType` déjà « promo ») et « L » (carte lenticulaire, finish différent) et « st » (story) ont été vérifiés séparément et exclus à dessein : ce ne sont pas des brillantes. `getCountableCardsForSet` exclut maintenant aussi `isShinyCard` partout (avant/après : Native Lights 75→55, Mythology 144→110, etc., conforme aux totaux « 55 cartes » attendus par la porteuse).
- **Native Lights, 6 onglets** (`apps/web/src/data/series-tabs.ts`, nouveau ; `SeriesPageContent.tsx`) : voir D028. Remplace, pour cette série uniquement, le groupement promo/non-promo par un sélecteur d'onglets ; les cartes non rattachées à une des 5 catégories annoncées restent visibles dans « Autres » plutôt que masquées.
- **Certificates avec les promos** (`apps/web/src/data/sets.ts`, `isPromoGroup`) : `setsWithPromosFirst`/`Last` et la frontière visuelle de `SeriesList.tsx` traitent maintenant `setType === "certificate"` comme `"promo"`.
- **Accueil** : ligne `regionNote` (« Exclusive Danemark… ») retirée de la liste des séries ; espacement de groupe `mt-4` → `mt-9`.
- **Wishlist** (`apps/web/src/app/wishlist/page.tsx`) : `handleAutoAddChange` ne mémorise que les cartes réellement ajoutées (`undoKeys`) pour un retrait exact via `handleUndoAutoAdd` ; le message libre passe par un brouillon (`noteDraft`) validé par un bouton plutôt qu'enregistré à chaque frappe ; nouveau module `apps/web/src/lib/favorites.ts` (`isCardFavorite`/`setCardFavorite`) ; `CardTile` reçoit un nouveau prop optionnel `showFavorite` (étoile ★, jaune une fois active) utilisé uniquement sur cette page, et `onFavoriteChange` pour forcer le nouveau tri quand la case « favoris en haut » est active.
- **Vérifié** : build de production sans erreur ; tests ETL (6/6) ; navigateur — accueil (ligne région absente, Native Lights 0/55, Mythology 0/110, certificates regroupées avec les promos en bas) ; page Native Lights (6 onglets, bascule fonctionnelle, onglet vide affichant le message attendu, onglet « Autres » listant bien les 17 « S »/3 promos) ; wishlist (étoile favorite affichée et cliquable, case « tout ajouter » suivie d'« ↶ Annuler » qui retire exactement les 2495 cartes ajoutées, message validé puis affiché avec bouton « Modifier »).
