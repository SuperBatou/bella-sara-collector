/**
 * Dictionnaire de traduction de l'interface (pas des données de cartes/séries,
 * qui restent telles que sourcées). Détection automatique de la langue du
 * navigateur (cf. LanguageContext.tsx) — demande explicite du 04/12/2026 :
 * français conservé pour l'utilisatrice, anglais/italien/néerlandais/allemand
 * pour les autres, anglais par défaut si la langue du navigateur n'est pas
 * l'une des cinq ci-dessous.
 */

export type Locale = "fr" | "en" | "it" | "nl" | "de";

export const SUPPORTED_LOCALES: Locale[] = ["fr", "en", "it", "nl", "de"];

type Dict = Record<string, string>;

const fr: Dict = {
  "common.loading": "Chargement…",
  "common.unknown": "Inconnu",

  "topbar.openMenu": "Ouvrir le menu",
  "topbar.account": "Compte",

  "menu.title": "Menu",
  "menu.close": "Fermer",
  "nav.explore": "Explorer",
  "nav.collection": "Ma collection",
  "nav.wishlist": "Ma wishlist",
  "nav.market": "Marché",
  "nav.profile": "Profil",
  "nav.soon": "Bientôt",

  "account.noAccount": "Pas encore de compte sur ce site.",
  "account.comingSoon":
    "La connexion et l'inventaire personnel arrivent dans une prochaine version.",

  "hero.tagline": "Catalogue communautaire des cartes Bella Sara — non officiel",

  "intro.description":
    "Un catalogue communautaire pour retrouver, série par série, les cartes Bella Sara — projet indépendant, non officiel.",
  "intro.collectionTitle": "Ma collection",
  "intro.collectionDesc": "Les cartes possédées",
  "intro.wishlistTitle": "Ma wishlist",
  "intro.wishlistDesc": "Les cartes recherchées",

  "home.allSeries": "Toutes les séries ({count})",
  "home.promosFirst": "Remonter les promos en tête",
  "home.notCatalogued": "Cartes non encore répertoriées",
  "home.sourcePrefix": "Source :",
  "home.sourceSuffix":
    "(révision du 21/06/2026) et pages de série individuelles (04/12/2026). Décomptes indicatifs, pas encore un catalogue mondial vérifié — voir chaque page de série.",

  "series.backToAll": "← Toutes les séries",
  "series.cardsListed":
    "{count} carte(s) répertoriée(s) — langue, édition et finition non documentées par la source pour la plupart, affichées comme inconnues plutôt que devinées.",
  "series.caveatLabel": "Décompte indicatif :",
  "series.caveatMismatch":
    "le wiki indique {total} carte(s) pour cette série, un chiffre différent de ce qui a pu être relevé ici. ",
  "series.notCatalogued":
    "Catalogue non encore renseigné pour cette série. Aucune carte n'est inventée tant qu'elle n'est pas documentée avec sa source (cf. AGENTS.md, règle 11).",
  "series.source": "Source :",

  "card.openSheet": "Ouvrir la fiche de {name}",
  "card.markOwned": "Marquer comme possédée",
  "card.removeOwned": "Retirer de la collection",
  "card.addWishlist": "Ajouter à la wishlist",
  "card.removeWishlist": "Retirer de la wishlist",
  "card.number": "Numéro",
  "card.seriesDate": "Série / date",
  "card.language": "Langue",
  "card.artist": "Artiste",
  "card.type": "Type",
  "card.finish": "Finition",
  "card.imageUnavailable":
    "Image non disponible pour cette fiche (droits de visuel non clarifiés).",
  "card.iOwnThis": "Je possède cette carte",
  "card.addVariant": "Ajouter aussi une autre version (démo locale) :",
  "card.variantShiny": "Version brillante",
  "card.variantLanguage": "Autre langue",
  "card.variantAdded": "✓ {label} ajoutée",
  "card.variantAddLabel": "+ Ajouter : {label}",

  "cardType.horse": "Cheval",
  "cardType.energy": "Énergie",
  "cardType.story": "Histoire",
  "cardType.checklist": "Checklist",
  "cardType.rules": "Règles",
  "cardType.promo": "Promo",
  "cardType.other": "Autre",
  "cardType.unknown": "Inconnu",

  "collection.title": "Ma collection",
  "collection.backHome": "← Accueil",
  "collection.count": "{count} carte(s) marquée(s) comme possédée(s)",
  "collection.sortBy": "Trier par :",
  "collection.chronological": "Chronologique",
  "collection.alphabetical": "Alphabétique",
  "collection.empty":
    "Vous n'avez encore marqué aucune carte comme possédée. Depuis une série, cochez ✓ sous une carte pour l'ajouter ici.",
  "collection.ownedCount": "{count} possédée(s)",

  "wishlist.title": "Ma wishlist",
  "wishlist.count": "{count} carte(s) recherchée(s), pas encore possédée(s)",
  "wishlist.empty":
    "Aucune carte en wishlist pour l'instant. Depuis une série, cochez ♥ sous une carte qui vous manque.",
  "wishlist.wantedCount": "{count} recherchée(s)",

  "backtotop.aria": "Remonter en haut de la page",

  "modal.close": "Fermer",
};

const en: Dict = {
  "common.loading": "Loading…",
  "common.unknown": "Unknown",

  "topbar.openMenu": "Open menu",
  "topbar.account": "Account",

  "menu.title": "Menu",
  "menu.close": "Close",
  "nav.explore": "Explore",
  "nav.collection": "My collection",
  "nav.wishlist": "My wishlist",
  "nav.market": "Marketplace",
  "nav.profile": "Profile",
  "nav.soon": "Coming soon",

  "account.noAccount": "No account on this site yet.",
  "account.comingSoon":
    "Sign-in and a personal inventory are coming in a future version.",

  "hero.tagline": "Community catalog of Bella Sara cards — unofficial",

  "intro.description":
    "A community catalog to find Bella Sara cards, series by series — independent, unofficial project.",
  "intro.collectionTitle": "My collection",
  "intro.collectionDesc": "Cards you own",
  "intro.wishlistTitle": "My wishlist",
  "intro.wishlistDesc": "Cards you're looking for",

  "home.allSeries": "All series ({count})",
  "home.promosFirst": "Move promos to the top",
  "home.notCatalogued": "Cards not catalogued yet",
  "home.sourcePrefix": "Source:",
  "home.sourceSuffix":
    "(revision of 21/06/2026) and individual series pages (04/12/2026). Indicative counts, not yet a verified worldwide catalog — see each series page.",

  "series.backToAll": "← All series",
  "series.cardsListed":
    "{count} card(s) listed — language, edition and finish mostly undocumented by the source, shown as unknown rather than guessed.",
  "series.caveatLabel": "Indicative count:",
  "series.caveatMismatch":
    "the wiki states {total} card(s) for this series, a different figure from what could be recorded here. ",
  "series.notCatalogued":
    "Catalog not yet filled in for this series. No card is invented until it is documented with its source (see AGENTS.md, rule 11).",
  "series.source": "Source:",

  "card.openSheet": "Open the sheet for {name}",
  "card.markOwned": "Mark as owned",
  "card.removeOwned": "Remove from collection",
  "card.addWishlist": "Add to wishlist",
  "card.removeWishlist": "Remove from wishlist",
  "card.number": "Number",
  "card.seriesDate": "Series / date",
  "card.language": "Language",
  "card.artist": "Artist",
  "card.type": "Type",
  "card.finish": "Finish",
  "card.imageUnavailable": "Image unavailable for this card (image rights not clarified).",
  "card.iOwnThis": "I own this card",
  "card.addVariant": "Also add another version (local demo):",
  "card.variantShiny": "Shiny version",
  "card.variantLanguage": "Other language",
  "card.variantAdded": "✓ {label} added",
  "card.variantAddLabel": "+ Add: {label}",

  "cardType.horse": "Horse",
  "cardType.energy": "Energy",
  "cardType.story": "Story",
  "cardType.checklist": "Checklist",
  "cardType.rules": "Rules",
  "cardType.promo": "Promo",
  "cardType.other": "Other",
  "cardType.unknown": "Unknown",

  "collection.title": "My collection",
  "collection.backHome": "← Home",
  "collection.count": "{count} card(s) marked as owned",
  "collection.sortBy": "Sort by:",
  "collection.chronological": "Chronological",
  "collection.alphabetical": "Alphabetical",
  "collection.empty":
    "You haven't marked any card as owned yet. From a series, tick ✓ under a card to add it here.",
  "collection.ownedCount": "{count} owned",

  "wishlist.title": "My wishlist",
  "wishlist.count": "{count} card(s) wanted, not owned yet",
  "wishlist.empty":
    "No cards in your wishlist yet. From a series, tick ♥ under a card you're missing.",
  "wishlist.wantedCount": "{count} wanted",

  "backtotop.aria": "Back to top",

  "modal.close": "Close",
};

const it: Dict = {
  "common.loading": "Caricamento…",
  "common.unknown": "Sconosciuto",

  "topbar.openMenu": "Apri il menu",
  "topbar.account": "Account",

  "menu.title": "Menu",
  "menu.close": "Chiudi",
  "nav.explore": "Esplora",
  "nav.collection": "La mia collezione",
  "nav.wishlist": "La mia wishlist",
  "nav.market": "Mercato",
  "nav.profile": "Profilo",
  "nav.soon": "Prossimamente",

  "account.noAccount": "Nessun account su questo sito per ora.",
  "account.comingSoon":
    "L'accesso e l'inventario personale arriveranno in una prossima versione.",

  "hero.tagline": "Catalogo comunitario delle carte Bella Sara — non ufficiale",

  "intro.description":
    "Un catalogo comunitario per ritrovare, serie per serie, le carte Bella Sara — progetto indipendente, non ufficiale.",
  "intro.collectionTitle": "La mia collezione",
  "intro.collectionDesc": "Le carte possedute",
  "intro.wishlistTitle": "La mia wishlist",
  "intro.wishlistDesc": "Le carte cercate",

  "home.allSeries": "Tutte le serie ({count})",
  "home.promosFirst": "Porta le promo in cima",
  "home.notCatalogued": "Carte non ancora catalogate",
  "home.sourcePrefix": "Fonte:",
  "home.sourceSuffix":
    "(revisione del 21/06/2026) e pagine delle singole serie (04/12/2026). Conteggi indicativi, non ancora un catalogo mondiale verificato — vedi ogni pagina di serie.",

  "series.backToAll": "← Tutte le serie",
  "series.cardsListed":
    "{count} carta/e elencata/e — lingua, edizione e finitura per lo più non documentate dalla fonte, mostrate come sconosciute anziché indovinate.",
  "series.caveatLabel": "Conteggio indicativo:",
  "series.caveatMismatch":
    "il wiki indica {total} carta/e per questa serie, una cifra diversa da quella qui rilevata. ",
  "series.notCatalogued":
    "Catalogo non ancora compilato per questa serie. Nessuna carta viene inventata finché non è documentata con la sua fonte (cfr. AGENTS.md, regola 11).",
  "series.source": "Fonte:",

  "card.openSheet": "Apri la scheda di {name}",
  "card.markOwned": "Segna come posseduta",
  "card.removeOwned": "Rimuovi dalla collezione",
  "card.addWishlist": "Aggiungi alla wishlist",
  "card.removeWishlist": "Rimuovi dalla wishlist",
  "card.number": "Numero",
  "card.seriesDate": "Serie / data",
  "card.language": "Lingua",
  "card.artist": "Artista",
  "card.type": "Tipo",
  "card.finish": "Finitura",
  "card.imageUnavailable":
    "Immagine non disponibile per questa scheda (diritti sull'immagine non chiariti).",
  "card.iOwnThis": "Possiedo questa carta",
  "card.addVariant": "Aggiungi anche un'altra versione (demo locale):",
  "card.variantShiny": "Versione scintillante",
  "card.variantLanguage": "Altra lingua",
  "card.variantAdded": "✓ {label} aggiunta",
  "card.variantAddLabel": "+ Aggiungi: {label}",

  "cardType.horse": "Cavallo",
  "cardType.energy": "Energia",
  "cardType.story": "Storia",
  "cardType.checklist": "Checklist",
  "cardType.rules": "Regole",
  "cardType.promo": "Promo",
  "cardType.other": "Altro",
  "cardType.unknown": "Sconosciuto",

  "collection.title": "La mia collezione",
  "collection.backHome": "← Home",
  "collection.count": "{count} carta/e segnata/e come posseduta/e",
  "collection.sortBy": "Ordina per:",
  "collection.chronological": "Cronologico",
  "collection.alphabetical": "Alfabetico",
  "collection.empty":
    "Non hai ancora segnato nessuna carta come posseduta. Da una serie, spunta ✓ sotto una carta per aggiungerla qui.",
  "collection.ownedCount": "{count} possedute",

  "wishlist.title": "La mia wishlist",
  "wishlist.count": "{count} carta/e cercata/e, non ancora posseduta/e",
  "wishlist.empty":
    "Nessuna carta nella wishlist per ora. Da una serie, spunta ♥ sotto una carta che ti manca.",
  "wishlist.wantedCount": "{count} cercate",

  "backtotop.aria": "Torna in cima",

  "modal.close": "Chiudi",
};

const nl: Dict = {
  "common.loading": "Laden…",
  "common.unknown": "Onbekend",

  "topbar.openMenu": "Menu openen",
  "topbar.account": "Account",

  "menu.title": "Menu",
  "menu.close": "Sluiten",
  "nav.explore": "Verkennen",
  "nav.collection": "Mijn collectie",
  "nav.wishlist": "Mijn verlanglijst",
  "nav.market": "Markt",
  "nav.profile": "Profiel",
  "nav.soon": "Binnenkort",

  "account.noAccount": "Nog geen account op deze site.",
  "account.comingSoon":
    "Inloggen en een persoonlijke inventaris komen in een volgende versie.",

  "hero.tagline": "Communitycatalogus van Bella Sara-kaarten — niet officieel",

  "intro.description":
    "Een communitycatalogus om, serie per serie, Bella Sara-kaarten terug te vinden — onafhankelijk, niet-officieel project.",
  "intro.collectionTitle": "Mijn collectie",
  "intro.collectionDesc": "De kaarten die je bezit",
  "intro.wishlistTitle": "Mijn verlanglijst",
  "intro.wishlistDesc": "De kaarten die je zoekt",

  "home.allSeries": "Alle series ({count})",
  "home.promosFirst": "Promo's bovenaan zetten",
  "home.notCatalogued": "Nog niet gecatalogiseerde kaarten",
  "home.sourcePrefix": "Bron:",
  "home.sourceSuffix":
    "(herziening van 21/06/2026) en individuele seriepagina's (04/12/2026). Indicatieve aantallen, nog geen geverifieerde wereldwijde catalogus — zie elke seriepagina.",

  "series.backToAll": "← Alle series",
  "series.cardsListed":
    "{count} kaart(en) vermeld — taal, editie en afwerking grotendeels niet gedocumenteerd door de bron, weergegeven als onbekend in plaats van geraden.",
  "series.caveatLabel": "Indicatief aantal:",
  "series.caveatMismatch":
    "de wiki geeft {total} kaart(en) op voor deze serie, een ander aantal dan hier kon worden vastgelegd. ",
  "series.notCatalogued":
    "Catalogus voor deze serie nog niet ingevuld. Er wordt geen kaart verzonnen zolang die niet met haar bron is gedocumenteerd (zie AGENTS.md, regel 11).",
  "series.source": "Bron:",

  "card.openSheet": "Fiche van {name} openen",
  "card.markOwned": "Markeren als bezit",
  "card.removeOwned": "Verwijderen uit collectie",
  "card.addWishlist": "Toevoegen aan verlanglijst",
  "card.removeWishlist": "Verwijderen uit verlanglijst",
  "card.number": "Nummer",
  "card.seriesDate": "Serie / datum",
  "card.language": "Taal",
  "card.artist": "Artiest",
  "card.type": "Type",
  "card.finish": "Afwerking",
  "card.imageUnavailable":
    "Afbeelding niet beschikbaar voor deze fiche (beeldrechten niet verduidelijkt).",
  "card.iOwnThis": "Ik bezit deze kaart",
  "card.addVariant": "Ook een andere versie toevoegen (lokale demo):",
  "card.variantShiny": "Glanzende versie",
  "card.variantLanguage": "Andere taal",
  "card.variantAdded": "✓ {label} toegevoegd",
  "card.variantAddLabel": "+ Toevoegen: {label}",

  "cardType.horse": "Paard",
  "cardType.energy": "Energie",
  "cardType.story": "Verhaal",
  "cardType.checklist": "Checklist",
  "cardType.rules": "Regels",
  "cardType.promo": "Promo",
  "cardType.other": "Overig",
  "cardType.unknown": "Onbekend",

  "collection.title": "Mijn collectie",
  "collection.backHome": "← Home",
  "collection.count": "{count} kaart(en) gemarkeerd als bezit",
  "collection.sortBy": "Sorteren op:",
  "collection.chronological": "Chronologisch",
  "collection.alphabetical": "Alfabetisch",
  "collection.empty":
    "Je hebt nog geen enkele kaart als bezit gemarkeerd. Vink vanuit een serie ✓ aan onder een kaart om die hier toe te voegen.",
  "collection.ownedCount": "{count} in bezit",

  "wishlist.title": "Mijn verlanglijst",
  "wishlist.count": "{count} kaart(en) gezocht, nog niet in bezit",
  "wishlist.empty":
    "Nog geen kaarten op je verlanglijst. Vink vanuit een serie ♥ aan onder een kaart die je mist.",
  "wishlist.wantedCount": "{count} gezocht",

  "backtotop.aria": "Terug naar boven",

  "modal.close": "Sluiten",
};

const de: Dict = {
  "common.loading": "Wird geladen…",
  "common.unknown": "Unbekannt",

  "topbar.openMenu": "Menü öffnen",
  "topbar.account": "Konto",

  "menu.title": "Menü",
  "menu.close": "Schließen",
  "nav.explore": "Entdecken",
  "nav.collection": "Meine Sammlung",
  "nav.wishlist": "Meine Wunschliste",
  "nav.market": "Marktplatz",
  "nav.profile": "Profil",
  "nav.soon": "Demnächst",

  "account.noAccount": "Noch kein Konto auf dieser Seite.",
  "account.comingSoon":
    "Anmeldung und ein persönliches Inventar kommen in einer zukünftigen Version.",

  "hero.tagline": "Community-Katalog der Bella-Sara-Karten — inoffiziell",

  "intro.description":
    "Ein Community-Katalog, um Bella-Sara-Karten Serie für Serie wiederzufinden — unabhängiges, inoffizielles Projekt.",
  "intro.collectionTitle": "Meine Sammlung",
  "intro.collectionDesc": "Die besessenen Karten",
  "intro.wishlistTitle": "Meine Wunschliste",
  "intro.wishlistDesc": "Die gesuchten Karten",

  "home.allSeries": "Alle Serien ({count})",
  "home.promosFirst": "Promos nach oben verschieben",
  "home.notCatalogued": "Noch nicht erfasste Karten",
  "home.sourcePrefix": "Quelle:",
  "home.sourceSuffix":
    "(Revision vom 21.06.2026) und einzelne Serienseiten (04.12.2026). Richtwerte, noch kein geprüfter weltweiter Katalog — siehe jede Serienseite.",

  "series.backToAll": "← Alle Serien",
  "series.cardsListed":
    "{count} Karte(n) erfasst — Sprache, Auflage und Ausführung von der Quelle größtenteils nicht dokumentiert, als unbekannt angezeigt statt geraten.",
  "series.caveatLabel": "Richtwert:",
  "series.caveatMismatch":
    "das Wiki gibt {total} Karte(n) für diese Serie an, eine andere Zahl als hier erfasst werden konnte. ",
  "series.notCatalogued":
    "Katalog für diese Serie noch nicht ausgefüllt. Es wird keine Karte erfunden, solange sie nicht mit ihrer Quelle dokumentiert ist (siehe AGENTS.md, Regel 11).",
  "series.source": "Quelle:",

  "card.openSheet": "Karteikarte von {name} öffnen",
  "card.markOwned": "Als besessen markieren",
  "card.removeOwned": "Aus der Sammlung entfernen",
  "card.addWishlist": "Zur Wunschliste hinzufügen",
  "card.removeWishlist": "Von der Wunschliste entfernen",
  "card.number": "Nummer",
  "card.seriesDate": "Serie / Datum",
  "card.language": "Sprache",
  "card.artist": "Künstler",
  "card.type": "Typ",
  "card.finish": "Ausführung",
  "card.imageUnavailable":
    "Bild für diese Karteikarte nicht verfügbar (Bildrechte nicht geklärt).",
  "card.iOwnThis": "Ich besitze diese Karte",
  "card.addVariant": "Auch eine weitere Version hinzufügen (lokale Demo):",
  "card.variantShiny": "Glänzende Version",
  "card.variantLanguage": "Andere Sprache",
  "card.variantAdded": "✓ {label} hinzugefügt",
  "card.variantAddLabel": "+ Hinzufügen: {label}",

  "cardType.horse": "Pferd",
  "cardType.energy": "Energie",
  "cardType.story": "Geschichte",
  "cardType.checklist": "Checkliste",
  "cardType.rules": "Regeln",
  "cardType.promo": "Promo",
  "cardType.other": "Sonstiges",
  "cardType.unknown": "Unbekannt",

  "collection.title": "Meine Sammlung",
  "collection.backHome": "← Startseite",
  "collection.count": "{count} Karte(n) als besessen markiert",
  "collection.sortBy": "Sortieren nach:",
  "collection.chronological": "Chronologisch",
  "collection.alphabetical": "Alphabetisch",
  "collection.empty":
    "Du hast noch keine Karte als besessen markiert. Hake in einer Serie ✓ unter einer Karte an, um sie hier hinzuzufügen.",
  "collection.ownedCount": "{count} besessen",

  "wishlist.title": "Meine Wunschliste",
  "wishlist.count": "{count} Karte(n) gesucht, noch nicht im Besitz",
  "wishlist.empty":
    "Noch keine Karten auf deiner Wunschliste. Hake in einer Serie ♥ unter einer Karte an, die dir fehlt.",
  "wishlist.wantedCount": "{count} gesucht",

  "backtotop.aria": "Nach oben",

  "modal.close": "Schließen",
};

export const TRANSLATIONS: Record<Locale, Dict> = { fr, en, it, nl, de };

export function translate(
  locale: Locale,
  key: string,
  vars?: Record<string, string | number>
): string {
  const template = TRANSLATIONS[locale]?.[key] ?? TRANSLATIONS.fr[key] ?? key;
  if (!vars) return template;
  return Object.entries(vars).reduce(
    (acc, [name, value]) => acc.replaceAll(`{${name}}`, String(value)),
    template
  );
}
