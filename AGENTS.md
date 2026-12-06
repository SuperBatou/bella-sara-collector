# AGENTS.md — Consignes pour toute IA ou équipe poursuivant le projet

## Contexte obligatoire

Projet **Bella Sara Collector**, spécifié le **22 novembre 2026**. Objectif : équivalent international de Pokécardex pour les cartes Bella Sara, couvrant catalogue, inventaires, valeurs sourcées, annonces et échanges. Mélina est l'experte catalogue ; le porteur prend en charge le produit et le développement. **Priorité de travail : récupérer/normaliser les données existantes avec permission, minimiser la saisie manuelle.**

**Lire dans cet ordre :** `README.md`, `docs/02-SOURCES-ET-STRATEGIE-IMPORT.md`, `docs/03-MODELE-DE-DONNEES.md`, `docs/10-PLAN-EXECUTION-DES-IMPORTS.md`, `docs/09-JURIDIQUE-ET-CONFORMITE.md`, puis les autres documents selon tâche.

## Règles de développement à respecter

1. **Ne pas confondre** personnage, design, série, édition, impression physique et exemplaire utilisateur.
2. Aucune donnée importée sans source/version. **Ne jamais** écraser silencieusement une correction experte.
3. Un scan public exige des droits clarifiés ; une licence de texte wiki ne donne pas licence sur les images.
4. Ne pas contourner anti-bot/CAPTCHA ni aspirer massivement des bases tierces sans permission. Privilégier exports accordés.
5. Chaque import doit avoir mode `dry-run`, journal et métriques, checksum, reprise, rollback, idempotence et tests.
6. Marquer l'incertitude : inconnu n'est ni anglais ni standard ni 0 €.
7. Ne jamais présenter un prix d'annonce comme une vente. Sources, devise, état et preuve doivent rester associés.
8. Toute donnée privée est isolée côté serveur et cachée par défaut. Ne jamais ouvrir l'inventaire privé d'un membre à un expert sans consentement.
9. Développer FR/EN initialement, internationalisation extensible et accessibilité mobile.
10. La marketplace avec paiement interne **n'est pas validée** ; ne pas développer sans décision et audit réglementaire.
11. Éviter d'inventer des cartes, totaux, éditions, prix, raretés ou API. Les exemples synthétiques doivent rester étiquetés comme tels.
12. Lorsque l'IA ajoute une capacité importante, **mettre à jour les documents concernés** et le journal de décisions/risques avant de déclarer la fonctionnalité terminée.
13. **Aucune information légale ou de copyright visible dans le contenu du site** (mentions « non officiel » / « non affilié », droits, licences, sources et attributions, réserves juridiques). Tout va uniquement sur la page `/mentions-legales` (`apps/web/src/app/mentions-legales/page.tsx`), accessible par le petit lien du pied de page (D022, demande de la porteuse du 04/12/2026).

## État du code existant

**Importeur V0.2 disponible** : `services/etl/bella_import.py` (SQLite + CSV/JSON/HTML, mode API Wiki expérimental), tests dans `services/etl/tests`, exécutable avec `python -m pytest -q services/etl/tests`. Lire `services/etl/README.md` avant toute évolution. La base locale contient 33 séries/sous-séries (dont les 4 « Bella Series » 2005-2006, exclusives Danemark/Suède/Norvège, ajoutées le 03/12/2026) et 2500 références de cartes transcrites des 33 pages de série du wiki le 04/12/2026 (source `wiki-series-pages`) ; **toutes marquées `missing_variant_identifiers`** (langue/édition/marché/finition non documentés par la source pour la quasi-totalité), pas de scan/image de source tierce publié (seules les photos des propres cartes de la porteuse, série Bella Silver, sont affichées — D023), pas d'import mondial vérifié. Ne pas présenter l'API Wiki comme déjà vérifiée ; ne pas publier les médias ou les données sans contrôle des droits.

## Priorité immédiate à proposer

Établir un registre de sources, vérifier accès/permissions, définir un petit échantillon documentaire licite, implémenter migration SQL + connecteur d'import CSV/JSON, normaliseur sans perte et détecteur de conflits en `dry-run`, puis interface de revue de Mélina.

## Definition of Done d'une fonctionnalité

- Fonctionne sur jeu d'essai, y compris cas langue/édition/foil ambigu ; tests automatisés pertinents.
- Droit d'usage des données/médias confirmé et tracé.
- Permissions et confidentialité testées avec plusieurs comptes.
- Audit des sources, erreurs et changements consultable.
- Ergonomie mobile et anglais/français vérifiés.
- Documentation et décision enregistrées ; migration réversible ou procédure de restauration établie.

## Convention Git / issue

Issues en français claires, tags `catalog`, `import`, `review`, `media-rights`, `inventory`, `pricing`, `marketplace`, `security`, `i18n`. Une PR qui ajoute une source doit joindre son manifeste de permissions et ses fixtures autorisées. Les vrais identifiants, tokens OAuth, photos privées, preuves financières et données personnelles sont exclus du dépôt.

## Source de vérité de la spécification

Ce dossier n'est pas l'affirmation que les données ont été téléchargées, que des licences ont été obtenues ou que les fonctionnalités sont disponibles. Les décisions nouvelles sont à consigner dans `docs/11-DECISIONS-ET-RISQUES.md`.
