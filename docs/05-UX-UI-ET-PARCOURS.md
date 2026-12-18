# 05 — UX, interface et parcours

## 1. Direction artistique

**Univers souhaité :** féerique, doux, élégant et lisible, inspiré de l'atmosphère du collectionnisme Bella Sara, sans reproduire les logos, interfaces, illustrations ou typographies protégés du produit officiel sans autorisation. Priorité à la manipulation d'inventaires massifs : la beauté ne doit pas ralentir la recherche.

- Palette précisée par le porteur (03 et 04/12/2026) : le **fond de page** (pas le bandeau) est **rose** avec de petites **étoiles blanches à 4 branches scintillantes** (N/S/E/O, pas des points) ; blocs/étiquettes de nom de série en **mauve doux**. Ambiance pastel et douce, à décliner ensuite en mode sombre équivalent (contrastes AA à vérifier, cf. §11).
- **Bandeau d'accueil** : recevra une photo de chevaux fournie par le porteur (pas de fond étoilé dessus, pas de visuel officiel Bella Sara en attendant) ; le titre et l'accroche restent en surimpression.
- Cartes en grille avec grande vignette **si visuel autorisé**, sinon silhouette/placeholder neutre et métadonnées lisibles. Photo de carte **agrandissable au clic** (lightbox/zoom), fermeture facile, alternative clavier.
- Badges discrets : langue, édition, type foil, statut de vérification.
- Version mobile pour cocher vite dans un classeur ; desktop pour recherche avancée, tableaux et validation en lots.
- **Barre fixe toujours visible au défilement** (coin haut gauche : menu ☰ ; coin haut droit : icône compte/connexion) ; **bouton « remonter en haut »** visible après défilement — explicitement demandé, à ne pas retirer sans redemander.
- Navigation de base (dans le menu ☰) : **Explorer · Ma collection · Mes recherches · Marché · Profil** ; menu « Administration » selon rôle. Seul « Explorer » est actif tant que comptes/inventaire (V1) n'existent pas ; les autres s'affichent désactivés (« Bientôt »), jamais comme s'ils fonctionnaient déjà.
- Avant la liste des séries : un **espace de présentation** (texte d'intro + emplacements d'image) plutôt qu'un saut direct à la liste.

## 2. Page d'accueil

- **Bandeau d'en-tête** : zone décorative (déclinaison du §1 : fond pastel, étoiles), titre du site **personnalisable par l'administrateur** (ex. par défaut « Bella Sara Dex »), sans réutiliser de logo/visuel officiel protégé.
- **Liste verticale de toutes les séries** (une ligne/bloc par série — étiquette mauve sur fond clair, pas une grille de tuiles), triée par **ordre chronologique de sortie** (jamais alphabétique) ; chaque entrée ouvre la page de la série.
- **Depuis le 08/12/2026 (D029) :** les séries « certificate » suivent le même regroupement que les promos (bas de liste par défaut, remontées ensemble par la même case) ; espacement doublé aux deux frontières de groupe (Bella Series / reste, principal / promo). La mention « Exclusive Danemark/Suède/Norvège » sous les 4 « Bella Series » a été retirée de cette liste à la demande de la porteuse.
- Barre de recherche universelle, recherche par numéro + série, accès rapide « Ajouter mes cartes », récemment documentées et annonces, en complément de la liste.
- Ne pas afficher une grande « cote totale » sans expliquer la couverture estimée.

**Ouvert :** date de référence du tri chronologique à confirmer quand les marchés d'une même série sortent à des dates différentes (première édition mondiale vs édition suivie par l'utilisateur).

## 3. Page d'une série

- En-tête avec nom canonique, alias locaux, liste d'éditions disponibles, année/source si connue.
- Filtres persistants : édition, langue, catégorie, finition, statut vérification, « mes manquantes ».
- Mode galerie et mode tableau ; navigation clavier, recherche immédiate et tri par numéro **imprimé**.
- Cocher une carte et quantité sans quitter la grille ; états indéterminés si la variante est ambiguë.
- **Compteur contextualisé** : `23/48 cartes standard FR confirmées` plutôt que `23/48` non défini.
- **Langue d'affichage** : la série s'affiche dans la langue choisie à la création du compte (ex. français) ; si aucune édition n'existe dans cette langue, repli sur la langue d'origine disponible (jamais de traduction inventée). Les **versions alternatives en d'autres langues** de la même carte restent accessibles, jamais fusionnées silencieusement.
- **Cartes promo** : affichées **en fin de liste** par défaut ; un **module/réglage** permet de les faire remonter en tête si l'utilisateur le préfère.

**Résolu (06/12/2026, D026) :** le module promo s'applique aux deux niveaux évoqués ci-dessus : sur l'accueil, les **séries** de type promo sont regroupées tout en bas de la liste (plus mélangées à l'ordre chronologique) ; sur chaque page de série, les **cartes** de type promo internes à la série (`cardType === "promo"`, ex. le Tao promo de Bella Wise Warriors) sont affichées après les autres avec un espace visuel. Cocher « Remonter les promos en tête » inverse l'ordre.

**Précisé (18/12/2026, D038) :** la case n'utilise plus un seul réglage partagé — chaque page (l'accueil, et chacune des pages de série) mémorise son propre choix indépendamment (`localStorage` par page). Cocher la case sur une série donnée ne modifie ni l'accueil ni les autres séries.

**Sous-groupes visuels au sein d'une série (18/12/2026, D038) :** certaines séries affichent désormais un espace visuel (sans changer le classement ni l'ordre des cartes) entre leurs sous-groupes internes — ex. objets avant les cartes brillantes (Bella Wise Warriors), cartes normales puis brillantes puis stickers (Treasures, Royalty), normales puis brillantes (First/Second/Northern/Ancient Lights). Marqueur explicite par série (`card-group-gaps.ts`), pas déduit d'un motif de numéro — certains sous-groupes (ex. les 5 brillantes nommées de Wise Warriors) n'ont pas de motif commun.

**Revenu au groupement standard (10/12/2026, D031) :** le découpage en onglets de Native Lights (D028, révisé D030) est abandonné à la demande de la porteuse — la série affiche à nouveau une seule catégorie de cartes comme toute autre série, sans numéro sous la vignette (rejoint les 4 « Bella Series » dans `HIDE_NUMBER_SLUGS`, `CardTile.tsx`) ; elle fournira ses propres photos nommées à l'avenir. `data/series-tabs.ts` a été supprimé.

**Scindée en deux séries (17/12/2026, D034) :** « Native Lights » devient « Native Lights (US) » (inchangée, 75 cartes) et une nouvelle série « Native Lights (EU) » apparaît juste en dessous dans la liste de l'accueil, avec un total `/65` (sourcé de la page wiki, galeries International/UK English jamais transcrites card par carte) affiché via le nouveau champ `CardSet.declaredTotal` plutôt qu'en inventant 65 noms de carte. Seule la carte promo Nisqually y est cataloguée pour l'instant.

**Même scission pour Magical Friends et Baby Bella (18/12/2026, D038) :** chacune devient « … (US) » (inchangée) suivie d'une nouvelle série vide « … (EU) » juste en dessous, en attendant que la porteuse précise la numérotation EU (différente de l'US). La carte promo Keetowah, déplacée depuis Native Lights (EU) vers Native Lights (US) (avec sa photo), rejoint Nisqually comme seule carte restante documentée dans Native Lights (EU).

## 4. Fiche d'une impression

```text
[Recto autorisé]  [Verso autorisé]
Nom local | Nom canonique | # imprimé
Série • édition • pays/marché • langue • finition
Statut : vérifiée / probable / litigieuse

[+ Ajouter à ma collection] [♡ Rechercher] [Vendre un double]

Variantes proches : FR standard | EN flat foil | EU star foil …
Prix : ventes vérifiées / prix demandés / estimation
Sources : [preuve 1] [preuve 2] — dernière vérification
[Signaler une erreur]
```

Si le visuel est incertain ou non licencié, la fiche reste **entièrement utilisable** sur ses métadonnées.

## 5. « Ma collection » : l'écran majeur

- Tableau de bord : total d'exemplaires, références uniques, doubles, complétion par édition suivie, références recherchées.
- Regrouper par série, langue, édition, classeur/emplacement, état et statut vente.
- Mode « rangement dans mes classeurs » : sélectionner un album utilisateur, page, rangée et poche.
- Import via CSV/XLSX (aperçu, colonnes suggérées, candidats, erreurs et import rejouable).
- Import de captures ou photos : aide à identifier ; aucun engagement d'exactitude si édition/foil non visibles.
- Export tabulaire de ses données, y compris identifiants du catalogue, sans exporter les visuels tiers sans droit.

## 6. Ajout en masse sans friction

**Priorité confirmée par le porteur (03/12/2026) :** d'abord recenser l'intégralité des cartes existantes (catalogue, V0) ; la case à cocher et la modale ci-dessous viennent **ensuite** (V1). Les fonctionnalités suivantes (vente, échanges, reconnaissance…) seront précisées plus tard, pas d'urgence à les détailler maintenant.

1. Choisir une série puis l'édition et la langue.
2. Ouvrir la grille numérotée.
3. Sous chaque carte, une **case à cocher** « possédée / non possédée ». Au clic sur la carte (ou sa case), une **fenêtre modale** affiche la version de base de la carte et propose d'ajouter aussi, séparément, une **version brillante (foil)** ou une **version dans une autre langue** — sans jamais fusionner ces variantes avec la version de base.
4. Appui répété incrémente les doubles ; appui long ouvre l'état et les notes.
5. Enregistrer en lot et afficher les conflits de version éventuels.
6. Si une carte n'existe pas dans le catalogue : entrée provisoire personnelle + proposition de contribution.

**Important :** la manipulation du stock appartient à l'utilisateur, pas à l'équipe d'administration. Mélina peut valider la fiche canonique sans voir les possessions privées des membres.

### 6 bis. Fiche carte en modale et indicateurs de possession (précisé le 04/12/2026)

- Clic sur une carte → **modale** avec image (placeholder tant que les droits visuels ne sont pas clarifiés), numéro, date (celle de la série, les cartes n'ont pas de date individuelle documentée), langue — chaque champ inconnu affiche « Inconnu », jamais une valeur devinée. Les champs artiste/type/finition, jamais renseignés par la source, ont été retirés de l'affichage le 06/12/2026 (D024) ; les données restent dans `cards.generated.json` si elles doivent être réaffichées un jour.
- Pour les 4 séries « Bella Series » (Bella Silver, Gold, Copper, Wise Warriors) : le wiki n'assigne pas de vrai numéro imprimé, seulement une position alphabétique ou d'ordre de page — ce faux numéro est masqué sous la vignette (grille) pour ces 4 séries depuis le 06/12/2026, mais reste visible dans le champ « Numéro » de la modale.
- Dans la modale : case **« Je possède cette carte »** ; une fois cochée, propose d'ajouter aussi une version brillante (démo, non persistée) ou, **depuis le 06/12/2026 (D026)**, de cocher la ou les **langues réellement possédées** — plusieurs langues à la fois pour une même carte sont possibles — quand la série concernée documente ses langues disponibles (`data/series-languages.ts`, 20 séries ; sinon le sélecteur n'est pas affiché, pour ne pas proposer un choix inventé).
- **Depuis le 07/12/2026 (D027) :** cocher « possédée » directement sur la grille (pas seulement dans la fiche détaillée) ouvre une petite **modale de choix de langue** quand la série documente ses langues — deux raccourcis (« langue principale » = langue de l'interface détectée, « toutes les langues ») ou sélection précise. Après **3 choix identiques d'affilée**, la modale est sautée et le choix précédent est réappliqué directement, pour accélérer l'ajout en grand nombre ; ce raccourci est remis à zéro dès le retour sur la page de toutes les séries. En tête de chaque page de série, deux boutons **« Tout ajouter à la collection »** et **« Tout ajouter à la wishlist »** appliquent l'action à toutes les cartes affichées (la première ouvre la même modale de langue, une seule fois pour toute la série).
- **Précisé (18/12/2026, D038) :** une carte peut être possédée dans **plusieurs langues à la fois**. Pour une série qui documente ses langues, cliquer ✓ sur une carte déjà possédée **rouvre** la modale de choix de langue (pour en ajouter une autre) au lieu de décocher la carte — décocher complètement se fait toujours depuis la fiche détaillée (case « Je possède cette carte », ou retrait langue par langue).
- Dans la grille d'une série : une carte **possédée reste pleinement visible** ; une carte **non possédée est grisée/estompée** (pas masquée, reste cliquable pour la cocher).
- Sur la liste des séries (accueil) : **jauge violette** possédé/total par série, avec le compte `possédées/total` à son extrémité ; si aucune carte n'est encore répertoriée pour une série, afficher « Cartes non encore répertoriées » plutôt qu'une jauge à 0 trompeuse. **Depuis le 06/12/2026 (D026)**, les cartes promo internes à une série principale (`cardType === "promo"`) ne comptent ni dans le total ni dans le possédé de cette jauge ; une série qui est elle-même une série promo garde toutes ses cartes dans son propre décompte. **Depuis le 08/12/2026 (D029)**, les cartes brillantes/foil sont aussi exclues (motif de numéro source fiable, `isShinyCard` — voir docs/11, D029) : une série annoncée à 55 cartes n'affiche plus un total doublé par ses doublons brillants.
- Sous chaque vignette de la grille, deux cases côte à côte indépendantes de la modale (ajouté le 04/12/2026) : une case **✓** (verte une fois cochée) qui bascule « possédée » — c'est elle qui retire le grisé de la carte, pas un clic sur la vignette — et une case **♥** (rouge une fois cochée) pour la **wishlist** (« je la veux »), indépendante de la possession : une carte peut être à la fois non possédée et en wishlist. Les deux restent en couleur normale même quand la carte est grisée (le grisé ne s'applique qu'à l'image/nom cliquable). Démo locale uniquement (`localStorage`), comme le reste de la possession.

### 6 ter. Pages « Ma collection » et « Ma wishlist » (ajouté le 04/12/2026)

- Deux raccourcis dans l'espace de présentation de l'accueil (remplacent les deux « Image à venir »), aussi dans le menu ☰.
- **Ma collection** (`/collection`) : toutes les cartes marquées possédées, groupées par série ; tri par défaut chronologique (comme l'accueil), bascule possible vers l'ordre alphabétique des séries. Une série sans carte possédée n'apparaît pas dans la liste. **Depuis le 18/12/2026 (D038)** : case « Trier par langue » qui regroupe plutôt par langue réellement possédée (une carte possédée dans plusieurs langues apparaît dans chacun de ces groupes) ; les cartes sans langue documentée vont dans un groupe « Langue non précisée » affiché en dernier.
- **Ma wishlist** (`/wishlist`) : n'affiche que les cartes mises en wishlist **et pas encore possédées** — dès qu'une carte de la wishlist est cochée « possédée », elle quitte cette page (elle n'est plus « à chercher »). Une série sans carte en wishlist n'apparaît pas. Tri par défaut chronologique, bascule alphabétique possible (même sélecteur que « Ma collection », ajouté le 06/12/2026). Un champ de **message libre**, persisté et affiché en tête de la page, pour faire passer une idée de ce qu'on cherche en cas de partage ; il se valide par un bouton **« Valider »** (plutôt qu'enregistré à chaque frappe), puis s'affiche avec un bouton **« Modifier »** pour y revenir.
- Sous chaque carte de la wishlist, une **étoile ★** (jaune une fois cliquée) marque une carte « favorite/prioritaire », indépendante de ✓/♥ ; une case **placée sous le champ de message libre** remonte les favorites en haut de chaque série.
- **La case « Ajouter automatiquement toutes les cartes non obtenues à la wishlist » (D027) et son annulation (D029, D031) ont été entièrement retirées le 10/12/2026 (D032)**, la porteuse la jugeant trop risquée pour un usage courant ; toutes les cartes qui étaient en wishlist ont été retirées en même temps.
- Les deux pages réutilisent la fiche carte en modale et les cases ✓/♥ : on peut gérer sa collection/wishlist directement depuis ces pages, pas seulement depuis une page de série.

## 7. Marché : vendeur

- Depuis un double : `Créer une annonce` → copie de titre, édition, identifiant précis ; ajout état, photos personnelles, prix et frais.
- Option « composer un lot » : choix de plusieurs exemplaires avec tableau détaillé, calcul de total, décote manuelle.
- Prévisualisation avant copie/export/eBay ; estimation explicitement indicative.
- Tableau de vente : brouillons, actifs, réservés, vendus, retirés, source marketplace, erreurs de synchronisation.

## 8. Marché : acheteur et échanges

- Filtre « exactement cette impression », préférence langue, finition et état.
- Mes recherches + alertes opt-in ; fréquence et notifications paramétrables.
- Vue « échanges possibles » avec un autre membre seulement si chacun choisit de rendre ses disponibilités visibles.
- Masquer adresse, email et détails personnels jusqu'à une décision explicite de contact / transaction.

## 9. Administration de Mélina

- **Inbox de conflits**, triée par impact : nouvelle variante possible, contradiction entre sources, média manquant, prix aberrant.
- Pour un conflit : données de chaque source côte à côte, critères physiques, liens, zoom photo sous droits adéquats.
- Actions : `Valider`, `Créer une variante`, `Fusionner` (avec audit), `Différer`, `Demander preuve`, `Rejeter`.
- Validation en lot après présélection, mais interdiction de fusion automatique de variantes avec attributs opposés.
- Tableau par série : importées / confirmées / douteuses / données manquantes.
- Historique des décisions et bouton de révision avec raison obligatoire.

## 10. Microcopies et véracité

- Préférer « **Prix demandé** : 14 € » à « Valeur : 14 € ».
- « **Aucune vente comparable vérifiée** » plutôt qu'une moyenne inventée.
- « **Édition probable** : vérifiez le verso et la finition » plutôt qu'un badge de certitude.
- « **Image non disponible pour cette édition** » plutôt qu'une image d'une autre variante présentée comme authentique.
- « **Collection privée** » comme réglage par défaut.

## 11. Critères d'accessibilité

Contrastes AA, focus visible, navigation au clavier, alternatives textuelles, tailles tactiles suffisantes, animations réduites avec `prefers-reduced-motion`, filtres utilisables sans couleur seule, champs correctement labellisés et fonctionnement sur connexion mobile lente.

## 12. Internationalisation par langue du navigateur (ajouté le 04/12/2026)

- Demande explicite de la porteuse : elle reste toujours en français ; les autres personnes voient le site dans la langue de leur navigateur parmi **anglais, italien, néerlandais, allemand**, anglais par défaut si aucune de ces langues ne correspond.
- Détection côté client uniquement (`navigator.language`/`navigator.languages`), via `apps/web/src/i18n/LanguageContext.tsx` (`LanguageProvider`/`useLocale()`) ; pas de compte ni de préférence enregistrée pour l'instant, la détection se refait à chaque visite.
- **Limite technique à connaître** : le site est un export statique sans serveur (GitHub Pages) ; le premier rendu (avant hydratation JS) est donc toujours en français, puis le texte bascule vers la langue détectée juste après. Un bref affichage en français est normal pour les autres langues, ce n'est pas un bug.
- Couvre tout le texte d'interface (menu, boutons, fiches carte, pages « Ma collection »/« Ma wishlist », pages de série) ainsi que les abréviations de mois (ex. « Dec »/« Dez »/« Dic »/« Dec » selon la langue, au lieu de « Déc » toujours en français).
- **Reste en français dans toutes les langues** (données du catalogue, pas du texte d'interface, donc non traduites pour ne pas inventer de contenu) : noms de série et de carte (ex. « Bella Silver », « Second Series »), notes de région (« Exclusive Danemark / Suède / Norvège »), et les libellés de date sans mois connu (ex. « Printemps 2013 (annoncée, non sortie) »).

## 13. Informations légales (D022, 04/12/2026)

Aucune mention légale, de droits ou de source dans le contenu des pages. Tout est sur `/mentions-legales`, accessible par un petit lien en pied de page. Les marquages « Inconnu » des fiches restent : ce sont des données, pas des mentions légales.
