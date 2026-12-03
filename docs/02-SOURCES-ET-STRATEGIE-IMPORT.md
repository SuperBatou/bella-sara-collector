# 02 — Sources et stratégie de récupération maximale

**Date de vérification documentaire : 22 novembre 2026.** Liens publics repérés et décrits ; **aucun export massif ou droit de réutilisation obtenu** à cette date.

## 1. Ordre de priorité des gisements

| Priorité | Source | Ce qu'on peut en tirer | Accès technique envisagé | Attention |
| --- | --- | --- | --- | --- |
| P0 | [Bella Sara Wiki — séries](https://bellasara.wiki.gg/wiki/Card_Series) et [Types of Cards](https://bellasara.wiki.gg/wiki/Types_of_Cards) | Taxonomie internationale, variantes, références et promos | Examiner API MediaWiki/dumps/export avec l'équipe du wiki ; sinon exports autorisés | Pages parfois bloquées à l'accès automatisé ; contenu textuel potentiellement CC BY-SA 4.0, images à droits distincts |
| P0 | [CCG Trader](https://www.ccgtrader.net/games/bella-sara-tcg/) | Listes de séries et références de cartes, y compris premières séries danoises et promos | Demander export CSV/JSON/API/accord d'interopérabilité ; vérifier disponibilité | Pas d'API publique vérifiée ; ne pas dupliquer intégralement sans accord |
| P0 | [Unofficial Bella Sara Database](https://www.unofficialbellasaradatabase.com/bella-sara-cards) | Séries, différenciation des variantes, repères de prix, exemples de ventes | Solliciter les administrateurs ; export structuré si autorisé ; extraction ciblée seulement | Prix communautaires ≠ transactions, droits du contenu à clarifier |
| P0 | [Bella SaraRCHIVE](https://m30wler.wixsite.com/bellasararchive) | Archive de scans HD téléchargeables (lien Drive annoncé) | Contacter l'autrice pour métadonnées, fichier source, autorisation et attribution | L'archive **déduplique** des cartes et retire les foils non exclusifs ; elle indique que ses images proviennent de ModelEquus ; droit de redistribution à éclaircir |
| P1 | [Site officiel — Card Gallery](https://bellasara.com/) | Références officielles et visuels de certaines séries | Partenariat/autorisation explicite, recherche d'archives, checklists | Bella Sara Company ApS affirme des droits sur les visuels ; ne pas copier sans autorisation |
| P1 | [Coleka — cartes Bella Sara](https://www.coleka.com/fr/cartes-de-collection/cartes-bella-sara_r10065) | Nomenclature et éditions françaises ; signaux de marché | Privilégier partenariat/export autorisé | Le site affichait 1 181 entrées et 12 collections lors de la vérification, **non exhaustif mondialement** ; pas de reprise intégrale sans accord |
| P1 | [LastSticker](https://www.laststicker.com/cards/s/bella_sara/) | Checklists par édition, quelques séries et échanges | Demande de données/interop ; comparaison manuelle ponctuelle si besoin | Totaux et subdivisions ne sont pas nécessairement comparables aux autres sites |
| P1 | [Bella Sara Trading Post — checklists](https://bellasaratradingpost.weebly.com/checklists.html) | Liens vers checklists historiques et PDFs officiels | Retrouver fichiers originaux, licences, Archive.org si nécessaire | PDF parfois indisponibles ; versions, émetteurs et formats à vérifier |
| P2 | [Bella Sara Digital Archive](https://sarabella.neocities.org/) | Contexte historique, informations d'archive | Liaison documentaire ; contact contributeurs | Axé davantage sur anciens jeux que sur les cartes |
| P2 | [Reddit r/BellaSara](https://www.reddit.com/r/BellaSara/) | Découverte de masterlists communautaires, cas rares et preuves | Solliciter les auteurs originaux et obtenir les fichiers/permissions | Témoignages à recouper ; ne pas collecter les données personnelles des auteurs |
| P2 | Collections privées volontaires, dont Mélina | Complétion, cas rares, photos de comparaison, contrôle qualité | Import volontaire CSV/Excel et galerie autorisée | Importer seulement ce qui est consenti ; aucune exposition automatique de la collection |

### Points confirmés lors de la recherche

- CCG Trader liste notamment **Silver, Gold, Copper, Wise Warriors**, les séries internationales jusqu'à **Herds From North of North**, des promos et box sets : https://www.ccgtrader.net/games/bella-sara-tcg/.
- Bella SaraRCHIVE annonce une **archive de scans HD** et précise que les foils non exclusifs et certains doublons ont été retirés : https://m30wler.wixsite.com/bellasararchive.
- L'Unofficial Database sépare les prix « Community Price » des prix « Online Listing » et illustre certaines ventes sur ses fiches : https://www.unofficialbellasaradatabase.com/bella-sara-cards/2nd-series.
- Coleka affiche un sous-ensemble français (1 181 entrées lors de la consultation) : https://www.coleka.com/fr/cartes-de-collection/cartes-bella-sara_r10065.
- Le site officiel montre une galerie de cartes et affirme le copyright 2005–2026 : https://bellasara.com/.

## 2. Stratégie : sources **complémentaires**, et non une « meilleure base » unique

1. **Structure générale** : séries et checklists officielles/historiques + CCG Trader + wiki.
2. **Détails d'édition/variantes** : wiki et expertise de Mélina, appuyés par photos/preuves d'impression.
3. **Visuels** : archives HD **après vérification des droits**, images partagées par ayants droit et scans expressément autorisés.
4. **Données françaises** : Coleka et collection volontaire pour alias FR, numérotation, promos magazines.
5. **Cotes** : historique de ventes réelles documentées et éventuelles contributions volontaires, avec prix communautaires comme **opinions** séparées.
6. **Contrôle croisé** : LastSticker, PDFs et checklists scannées avec l'autorisation requise.

## 3. Réduire au minimum le travail de Mélina

**Cible : automatiser les 90 % répétitifs, ne lui montrer que les exceptions** (objectif interne, pas taux garanti).

- Ne jamais demander de valider une fiche déjà confirmée par une preuve suffisante et des concordances fortes.
- Afficher seulement les **différences** entre sources, les variantes introuvables, les scans sans carte et les numéros incohérents.
- Accepter des **décisions groupées** par série (par ex. « cette numérotation correspond à l'édition FR ») propagées uniquement aux fiches éligibles.
- Permettre de joindre une preuve une fois et l'associer à plusieurs fiches.
- Générer automatiquement les statistiques de trous dans le catalogue.
- L'import de l'inventaire de Mélina doit être facultatif et ne doit pas conditionner la construction du catalogue.

## 4. Plan d'acquisition des données, par niveau de sécurité

**Niveau A — Métadonnées libres/autorisation documentée** : importer normalement (licence/accord, attribution, conditions respectées).

**Niveau B — Métadonnées accessibles mais droits imprécis** : conserver un *registre des sources et des pointeurs*, demander un accord, puis importer après validation. L'accès public n'est **pas** une licence de copie.

**Niveau C — Images tierces ou base substantielle** : pas de téléchargement massif/publication avant permission appropriée ; licence éventuelle du texte ne couvre pas nécessairement les illustrations.

**Niveau D — Données personnelles du marché, comptes utilisateurs, contenus protégés bloqués** : pas de moissonnage non autorisé, pas de contournement CAPTCHA, de connexion ni de restriction technique.

## 5. Fiche de qualification de source (obligatoire)

Champs : `source_id`, `name`, `base_url`, `owner_contact`, `asset_class` (metadata/text/image/price), `access_method`, `permission_status` (`unknown`,`requested`,`granted`,`denied`,`restricted`), `license`, `attribution_text`, `allowed_uses`, `restrictions`, `last_checked_at`, `reviewer`, `terms_url`, `robots_url`, `rate_limit`, `retention_policy`, `notes`.

**Règle :** une source autorisée pour les **métadonnées** n'est pas automatiquement autorisée pour les **scans**.

## 6. Recommandation d'outils d'import

- Préférence 1 : dump/export fourni par les administrateurs, API documentée, ZIP/CSV/Google Sheets transférés volontairement.
- Préférence 2 : API de type MediaWiki/export (pour le wiki **à vérifier** : disponibilité, accès et autorisations).
- Préférence 3 : récupération de pages publiques **limitée et autorisée**, avec identification du robot, cache, plafond de fréquence, respects des exclusions et possibilité d'arrêt.
- Import PDFs : extraction textuelle de checklists, puis **validation des structures** ; OCR réservé aux documents sans texte et légalement traitables.
- Sources historiques : Internet Archive seulement si les conditions de consultation, de réutilisation et les droits sur les contenus sont compatibles.
- Conserver fichiers sources et empreintes SHA-256 dans une zone de staging **non publique**, selon les droits de conservation applicables.

## 7. Fiabilité / conflits / dédoublonnage

**Ne jamais fusionner sur `nom` seul.** Une candidature de rapprochement inclut : éditeur/production, série, édition, pays/market, langue, numéro tel qu'imprimé, type de carte, finition et signe distinctif. Certains champs peuvent être inconnus.

- Correspondance forte : identifiant source stable et clés physiques identiques + preuve indépendante.
- Correspondance probable : concordance partielle, pas de contradiction, visuels similaires ; **validation en file**.
- Contradiction : numéro/finition/langue différents → **deux entrées** ou conflit à résoudre ; pas de fusion silencieuse.
- Les variantes « absentes de la source A » peuvent être présentes dans B, jamais supprimées sur cette seule base.
- Archiver les anciennes valeurs après correction et les associer à la source d'origine.

## 8. Démarches de partenariat prioritaires

1. Contacter **Bella SaraRCHIVE** pour export structuré, provenance ModelEquus et droit d'afficher les scans sur le futur site.
2. Contacter **les administrateurs du Bella Sara Wiki** pour méthode d'export, licences/images et éventuelle collaboration plutôt qu'aspiration concurrente.
3. Contacter **CCG Trader** pour export des cartes/sets et identification des variantes couvertes.
4. Contacter **l'équipe de l'Unofficial Database** pour métadonnées, catégories de prix, preuve de ventes et cadre de partenariat.
5. Contacter **Bella Sara Company ApS** pour accord d'affichage d'illustrations/cartes et usage nominatif de la marque dans un site de fans commercialisable.
6. Examiner Coleka et LastSticker comme référentiels de correspondance, éventuellement en partenariat.

Ne jamais promettre « toutes les cartes disponibles » tant que le périmètre des variantes n'est pas audité.

## 9. Inventaire initial des séries à examiner

**Familles principales citées dans les sources** (liste de départ, non preuve d'exhaustivité) : Bella Silver, Bella Gold, Bella Copper, Wise Warriors, First Series, Second Series, Northern Lights, Ancient Lights, Mythology, Native Lights, Magical Friends, Baby Bella, Treasures, Royalty, Bella's Ball, Sunflowers, Moonfairies, Starlights, Spring Carnival, Summer Camp, Winter Festival, The Best of Bella Sara, Magical Chibis, Herds from North of North, Foals et promotions (magazines, jeux, cadeaux, box sets, etc.).

**Ne pas reprendre mécaniquement les numéros de séries français comme équivalents aux séries américaines.** Définir `set_family`, `edition` et `printing` comme des niveaux distincts.
