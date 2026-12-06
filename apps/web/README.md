# Bella Sara Dex — première version du site (V0 visuelle)

Première version front-end, **sans backend ni compte réel**. Objectif : donner une
forme concrète à la spécification de `docs/05-UX-UI-ET-PARCOURS.md` (bandeau,
liste chronologique des séries, page de série, case à cocher + modale de
variante) pour validation avant de brancher une vraie base de données.

## Ce qui est démontré

- Bandeau d'en-tête avec titre personnalisable (`src/config/site.ts`).
- Palette pastel validée (fond rose très clair, étiquettes mauves, étoiles
  décoratives en CSS — aucun visuel officiel Bella Sara).
- Liste verticale de **33 séries**, triée par ordre chronologique réel
  (année + mois quand connu), avec un réglage pour remonter les cartes promo
  en tête de liste.
- Page de série : affiche les 5 références de cartes partielles connues
  (*Second Series*) avec leurs réserves, ou un message explicite plutôt
  qu'une liste inventée pour les 32 autres séries.
- Carte : photo de la carte si disponible (`src/data/card-images.ts`, série
  Bella Silver pour l'instant), sinon placeholder ; agrandissable au clic, case « je l'ai », puis
  modale proposant d'ajouter une version brillante ou une autre langue.

## Ce qui n'est PAS fait

Pas de compte, pas d'authentification, pas de base de données, pas d'image
de carte de source tierce (seulement les photos de la porteuse, D023), pas d'anglais (FR seulement pour
cette v0), pas de tests automatisés pour ce front. Les cases « possédée » et
les variantes ajoutées ne vivent que dans le `localStorage` du navigateur :
elles disparaissent si on vide le cache et ne sont vues par personne d'autre.

## Données

Les séries (`src/data/sets.ts`) et les 5 références de cartes
(`src/data/cards.ts`) sont recopiées depuis `services/etl/data/*.csv`, avec
la même source et les mêmes réserves (voir les commentaires en tête de
fichier). Ne pas modifier ces données ici sans mettre à jour le seed ETL
correspondant.

## Lancer en local

```powershell
cd apps/web
npm install
npm run dev
```

Puis ouvrir http://localhost:3000.

## Build de production

```powershell
npm run build
npm run start
```
