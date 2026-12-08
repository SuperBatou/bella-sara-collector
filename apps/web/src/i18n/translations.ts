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

  "hero.tagline": "Gérer sa collection Bella Sara",

  "intro.description": "Un catalogue communautaire pour retrouver, série par série, les cartes Bella Sara.",
  "intro.collectionTitle": "Ma collection",
  "intro.collectionDesc": "Les cartes possédées",
  "intro.wishlistTitle": "Ma wishlist",
  "intro.wishlistDesc": "Les cartes recherchées",

  "home.allSeries": "Toutes les séries ({count})",
  "home.promosFirst": "Remonter les promos en tête",
  "home.notCatalogued": "Cartes non encore répertoriées",

  "series.backToAll": "← Toutes les séries",
  "series.cardsListed": "{count} carte(s) répertoriée(s)",
  "series.notCatalogued":
    "Catalogue non encore renseigné pour cette série. Aucune carte n'est inventée tant qu'elle n'est pas documentée avec sa source (cf. AGENTS.md, règle 11).",
  "series.selectAllCollection": "Tout ajouter à la collection",
  "series.selectAllWishlist": "Tout ajouter à la wishlist",
  "series.tabUncatalogued": "Catégorie connue mais aucune carte cataloguée pour l'instant.",
  "series.tabUncataloguedShort": "pas encore cataloguée",

  "langModal.prompt": "Dans quelle(s) langue(s) possédez-vous cette carte ?",
  "langModal.promptBulk": "Dans quelle(s) langue(s) possédez-vous les cartes de cette série ?",
  "langModal.mainLanguage": "Langue principale ({language})",
  "langModal.allLanguages": "Toutes les langues",
  "langModal.pickManually": "Ou choisir précisément :",
  "langModal.confirm": "Valider",

  "card.openSheet": "Ouvrir la fiche de {name}",
  "card.markOwned": "Marquer comme possédée",
  "card.removeOwned": "Retirer de la collection",
  "card.addWishlist": "Ajouter à la wishlist",
  "card.removeWishlist": "Retirer de la wishlist",
  "card.number": "Numéro",
  "card.seriesDate": "Série / date",
  "card.language": "Langue",
  "card.imageUnavailable": "Image non disponible pour cette fiche.",
  "card.iOwnThis": "Je possède cette carte",
  "card.ownedLanguages": "Langue(s) possédée(s) :",
  "card.addFavorite": "Ajouter aux favoris (carte prioritaire)",
  "card.removeFavorite": "Retirer des favoris",
  "card.addVariant": "Ajouter aussi une autre version (démo locale) :",
  "card.variantShiny": "Version brillante",
  "card.variantAdded": "✓ {label} ajoutée",
  "card.variantAddLabel": "+ Ajouter : {label}",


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
  "wishlist.autoAddLabel": "Ajouter automatiquement toutes les cartes non obtenues à la wishlist",
  "wishlist.undoAutoAdd": "Annuler",
  "wishlist.noteLabel": "Message à afficher en haut de votre liste",
  "wishlist.notePlaceholder": "Par ex. : je recherche surtout les cartes en français…",
  "wishlist.noteValidate": "Valider",
  "wishlist.noteEdit": "Modifier",
  "wishlist.favoritesFirst": "Remonter les favoris/prioritaires en haut",

  "backtotop.aria": "Remonter en haut de la page",

  "modal.close": "Fermer",

  "footer.legal": "Informations légales",
  "legal.title": "Informations légales",
  "legal.statusTitle": "Statut du site",
  "legal.statusBody": "Projet indépendant, non officiel, non affilié à Bella Sara Company ApS.",
  "legal.rightsTitle": "Marque et droits d'auteur",
  "legal.rightsBody": "Bella Sara, ses illustrations et ses textes appartiennent à leurs ayants droit. Le site officiel affiche « © Bella Sara Company ApS ». Aucune image de carte n'est publiée ici : les droits sur les visuels ne sont pas clarifiés.",
  "legal.sourcesTitle": "Sources des données",
  "legal.sourcesBody": "Liste des séries et des cartes transcrite du Bella Sara Wiki (liste des séries : révision du 21/06/2026 ; pages de série : 04/12/2026), puis réorganisée pour ce catalogue.",
  "legal.license": "Sauf mention contraire, le texte du wiki est sous licence",
  "legal.licenseNoImages": "Cette licence ne couvre pas les images.",
  "legal.dataTitle": "Fiabilité des données",
  "legal.dataBody": "Les décomptes sont indicatifs : ce n'est pas encore un catalogue mondial vérifié. La langue, l'édition et la finition ne sont pas documentées par la source pour la plupart des cartes ; elles sont affichées comme inconnues plutôt que devinées.",
  "legal.seriesPages": "Pages sources par série",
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

  "hero.tagline": "Manage your Bella Sara collection",

  "intro.description": "A community catalog to find Bella Sara cards, series by series.",
  "intro.collectionTitle": "My collection",
  "intro.collectionDesc": "Cards you own",
  "intro.wishlistTitle": "My wishlist",
  "intro.wishlistDesc": "Cards you're looking for",

  "home.allSeries": "All series ({count})",
  "home.promosFirst": "Move promos to the top",
  "home.notCatalogued": "Cards not catalogued yet",

  "series.backToAll": "← All series",
  "series.cardsListed": "{count} card(s) listed",
  "series.notCatalogued":
    "Catalog not yet filled in for this series. No card is invented until it is documented with its source (see AGENTS.md, rule 11).",
  "series.selectAllCollection": "Add all to collection",
  "series.selectAllWishlist": "Add all to wishlist",
  "series.tabUncatalogued": "Known category, but no card catalogued for it yet.",
  "series.tabUncataloguedShort": "not catalogued yet",

  "langModal.prompt": "Which language(s) do you own this card in?",
  "langModal.promptBulk": "Which language(s) do you own this series' cards in?",
  "langModal.mainLanguage": "Main language ({language})",
  "langModal.allLanguages": "All languages",
  "langModal.pickManually": "Or pick precisely:",
  "langModal.confirm": "Confirm",

  "card.openSheet": "Open the sheet for {name}",
  "card.markOwned": "Mark as owned",
  "card.removeOwned": "Remove from collection",
  "card.addWishlist": "Add to wishlist",
  "card.removeWishlist": "Remove from wishlist",
  "card.number": "Number",
  "card.seriesDate": "Series / date",
  "card.language": "Language",
  "card.imageUnavailable": "Image unavailable for this card.",
  "card.iOwnThis": "I own this card",
  "card.ownedLanguages": "Owned language(s):",
  "card.addFavorite": "Add to favorites (priority card)",
  "card.removeFavorite": "Remove from favorites",
  "card.addVariant": "Also add another version (local demo):",
  "card.variantShiny": "Shiny version",
  "card.variantAdded": "✓ {label} added",
  "card.variantAddLabel": "+ Add: {label}",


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
  "wishlist.autoAddLabel": "Automatically add all cards you don't own yet to the wishlist",
  "wishlist.undoAutoAdd": "Undo",
  "wishlist.noteLabel": "Message to show above your list",
  "wishlist.notePlaceholder": "E.g.: I'm mainly looking for the French cards…",
  "wishlist.noteValidate": "Confirm",
  "wishlist.noteEdit": "Edit",
  "wishlist.favoritesFirst": "Move favorites/priority cards to the top",

  "backtotop.aria": "Back to top",

  "modal.close": "Close",

  "footer.legal": "Legal notice",
  "legal.title": "Legal notice",
  "legal.statusTitle": "About this site",
  "legal.statusBody": "Independent, unofficial project, not affiliated with Bella Sara Company ApS.",
  "legal.rightsTitle": "Trademark and copyright",
  "legal.rightsBody": "Bella Sara, its artwork and its texts belong to their rights holders. The official website displays “© Bella Sara Company ApS”. No card image is published here: image rights have not been clarified.",
  "legal.sourcesTitle": "Data sources",
  "legal.sourcesBody": "Series and card lists transcribed from the Bella Sara Wiki (series list: revision of 21/06/2026; series pages: 04/12/2026), then reorganised for this catalog.",
  "legal.license": "Unless otherwise noted, the wiki's text is licensed under",
  "legal.licenseNoImages": "This licence does not cover images.",
  "legal.dataTitle": "Data reliability",
  "legal.dataBody": "Counts are indicative: this is not yet a verified worldwide catalog. Language, edition and finish are undocumented by the source for most cards; they are shown as unknown rather than guessed.",
  "legal.seriesPages": "Source pages by series",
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

  "hero.tagline": "Gestisci la tua collezione Bella Sara",

  "intro.description": "Un catalogo comunitario per ritrovare, serie per serie, le carte Bella Sara.",
  "intro.collectionTitle": "La mia collezione",
  "intro.collectionDesc": "Le carte possedute",
  "intro.wishlistTitle": "La mia wishlist",
  "intro.wishlistDesc": "Le carte cercate",

  "home.allSeries": "Tutte le serie ({count})",
  "home.promosFirst": "Porta le promo in cima",
  "home.notCatalogued": "Carte non ancora catalogate",

  "series.backToAll": "← Tutte le serie",
  "series.cardsListed": "{count} carta/e elencata/e",
  "series.notCatalogued":
    "Catalogo non ancora compilato per questa serie. Nessuna carta viene inventata finché non è documentata con la sua fonte (cfr. AGENTS.md, regola 11).",
  "series.selectAllCollection": "Aggiungi tutto alla collezione",
  "series.selectAllWishlist": "Aggiungi tutto alla wishlist",
  "series.tabUncatalogued": "Categoria conosciuta ma nessuna carta catalogata per ora.",
  "series.tabUncataloguedShort": "non ancora catalogata",

  "langModal.prompt": "In quale lingua (o lingue) possiedi questa carta?",
  "langModal.promptBulk": "In quale lingua (o lingue) possiedi le carte di questa serie?",
  "langModal.mainLanguage": "Lingua principale ({language})",
  "langModal.allLanguages": "Tutte le lingue",
  "langModal.pickManually": "Oppure scegli con precisione:",
  "langModal.confirm": "Conferma",

  "card.openSheet": "Apri la scheda di {name}",
  "card.markOwned": "Segna come posseduta",
  "card.removeOwned": "Rimuovi dalla collezione",
  "card.addWishlist": "Aggiungi alla wishlist",
  "card.removeWishlist": "Rimuovi dalla wishlist",
  "card.number": "Numero",
  "card.seriesDate": "Serie / data",
  "card.language": "Lingua",
  "card.imageUnavailable": "Immagine non disponibile per questa scheda.",
  "card.iOwnThis": "Possiedo questa carta",
  "card.ownedLanguages": "Lingua/e posseduta/e:",
  "card.addFavorite": "Aggiungi ai preferiti (carta prioritaria)",
  "card.removeFavorite": "Rimuovi dai preferiti",
  "card.addVariant": "Aggiungi anche un'altra versione (demo locale):",
  "card.variantShiny": "Versione scintillante",
  "card.variantAdded": "✓ {label} aggiunta",
  "card.variantAddLabel": "+ Aggiungi: {label}",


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
  "wishlist.autoAddLabel": "Aggiungi automaticamente alla wishlist tutte le carte non ancora possedute",
  "wishlist.undoAutoAdd": "Annulla",
  "wishlist.noteLabel": "Messaggio da mostrare in cima alla tua lista",
  "wishlist.notePlaceholder": "Es.: cerco soprattutto le carte in francese…",
  "wishlist.noteValidate": "Conferma",
  "wishlist.noteEdit": "Modifica",
  "wishlist.favoritesFirst": "Porta i preferiti/prioritari in cima",

  "backtotop.aria": "Torna in cima",

  "modal.close": "Chiudi",

  "footer.legal": "Note legali",
  "legal.title": "Note legali",
  "legal.statusTitle": "Informazioni sul sito",
  "legal.statusBody": "Progetto indipendente, non ufficiale, non affiliato a Bella Sara Company ApS.",
  "legal.rightsTitle": "Marchio e diritti d'autore",
  "legal.rightsBody": "Bella Sara, le sue illustrazioni e i suoi testi appartengono ai rispettivi titolari dei diritti. Il sito ufficiale riporta «© Bella Sara Company ApS». Qui non è pubblicata alcuna immagine di carta: i diritti sulle immagini non sono chiariti.",
  "legal.sourcesTitle": "Fonti dei dati",
  "legal.sourcesBody": "Elenchi di serie e carte trascritti dalla Bella Sara Wiki (elenco delle serie: revisione del 21/06/2026; pagine delle serie: 04/12/2026) e poi riorganizzati per questo catalogo.",
  "legal.license": "Salvo diversa indicazione, il testo della wiki è distribuito con licenza",
  "legal.licenseNoImages": "Questa licenza non copre le immagini.",
  "legal.dataTitle": "Affidabilità dei dati",
  "legal.dataBody": "I conteggi sono indicativi: non è ancora un catalogo mondiale verificato. Lingua, edizione e finitura non sono documentate dalla fonte per la maggior parte delle carte; sono indicate come sconosciute anziché indovinate.",
  "legal.seriesPages": "Pagine di origine per serie",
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

  "hero.tagline": "Beheer je Bella Sara-collectie",

  "intro.description": "Een communitycatalogus om, serie per serie, Bella Sara-kaarten terug te vinden.",
  "intro.collectionTitle": "Mijn collectie",
  "intro.collectionDesc": "De kaarten die je bezit",
  "intro.wishlistTitle": "Mijn verlanglijst",
  "intro.wishlistDesc": "De kaarten die je zoekt",

  "home.allSeries": "Alle series ({count})",
  "home.promosFirst": "Promo's bovenaan zetten",
  "home.notCatalogued": "Nog niet gecatalogiseerde kaarten",

  "series.backToAll": "← Alle series",
  "series.cardsListed": "{count} kaart(en) vermeld",
  "series.notCatalogued":
    "Catalogus voor deze serie nog niet ingevuld. Er wordt geen kaart verzonnen zolang die niet met haar bron is gedocumenteerd (zie AGENTS.md, regel 11).",
  "series.selectAllCollection": "Alles toevoegen aan collectie",
  "series.selectAllWishlist": "Alles toevoegen aan verlanglijst",
  "series.tabUncatalogued": "Bekende categorie, maar nog geen kaart voor gecatalogiseerd.",
  "series.tabUncataloguedShort": "nog niet gecatalogiseerd",

  "langModal.prompt": "In welke taal/talen heb je deze kaart?",
  "langModal.promptBulk": "In welke taal/talen heb je de kaarten van deze serie?",
  "langModal.mainLanguage": "Hoofdtaal ({language})",
  "langModal.allLanguages": "Alle talen",
  "langModal.pickManually": "Of kies precies:",
  "langModal.confirm": "Bevestigen",

  "card.openSheet": "Fiche van {name} openen",
  "card.markOwned": "Markeren als bezit",
  "card.removeOwned": "Verwijderen uit collectie",
  "card.addWishlist": "Toevoegen aan verlanglijst",
  "card.removeWishlist": "Verwijderen uit verlanglijst",
  "card.number": "Nummer",
  "card.seriesDate": "Serie / datum",
  "card.language": "Taal",
  "card.imageUnavailable": "Afbeelding niet beschikbaar voor deze fiche.",
  "card.iOwnThis": "Ik bezit deze kaart",
  "card.ownedLanguages": "Bezeten taal/talen:",
  "card.addFavorite": "Toevoegen aan favorieten (prioritaire kaart)",
  "card.removeFavorite": "Verwijderen uit favorieten",
  "card.addVariant": "Ook een andere versie toevoegen (lokale demo):",
  "card.variantShiny": "Glanzende versie",
  "card.variantAdded": "✓ {label} toegevoegd",
  "card.variantAddLabel": "+ Toevoegen: {label}",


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
  "wishlist.autoAddLabel": "Automatisch alle nog niet bezeten kaarten aan de verlanglijst toevoegen",
  "wishlist.undoAutoAdd": "Ongedaan maken",
  "wishlist.noteLabel": "Bericht om boven je lijst te tonen",
  "wishlist.notePlaceholder": "Bijv.: ik zoek vooral de Franse kaarten…",
  "wishlist.noteValidate": "Bevestigen",
  "wishlist.noteEdit": "Wijzigen",
  "wishlist.favoritesFirst": "Favorieten/prioritaire kaarten bovenaan zetten",

  "backtotop.aria": "Terug naar boven",

  "modal.close": "Sluiten",

  "footer.legal": "Juridische informatie",
  "legal.title": "Juridische informatie",
  "legal.statusTitle": "Over deze site",
  "legal.statusBody": "Onafhankelijk, niet-officieel project, niet verbonden aan Bella Sara Company ApS.",
  "legal.rightsTitle": "Merk en auteursrecht",
  "legal.rightsBody": "Bella Sara, de illustraties en de teksten zijn eigendom van de rechthebbenden. De officiële website vermeldt „© Bella Sara Company ApS”. Hier worden geen kaartafbeeldingen gepubliceerd: de beeldrechten zijn niet verduidelijkt.",
  "legal.sourcesTitle": "Gegevensbronnen",
  "legal.sourcesBody": "Serie- en kaartlijsten overgenomen uit de Bella Sara Wiki (serielijst: herziening van 21/06/2026; seriepagina's: 04/12/2026) en daarna voor deze catalogus herschikt.",
  "legal.license": "Tenzij anders vermeld valt de tekst van de wiki onder de licentie",
  "legal.licenseNoImages": "Deze licentie geldt niet voor afbeeldingen.",
  "legal.dataTitle": "Betrouwbaarheid van de gegevens",
  "legal.dataBody": "De aantallen zijn indicatief: dit is nog geen geverifieerde wereldwijde catalogus. Taal, editie en afwerking zijn voor de meeste kaarten niet door de bron gedocumenteerd; ze worden als onbekend weergegeven in plaats van geraden.",
  "legal.seriesPages": "Bronpagina's per serie",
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

  "hero.tagline": "Verwalte deine Bella-Sara-Sammlung",

  "intro.description": "Ein Community-Katalog, um Bella-Sara-Karten Serie für Serie wiederzufinden.",
  "intro.collectionTitle": "Meine Sammlung",
  "intro.collectionDesc": "Die besessenen Karten",
  "intro.wishlistTitle": "Meine Wunschliste",
  "intro.wishlistDesc": "Die gesuchten Karten",

  "home.allSeries": "Alle Serien ({count})",
  "home.promosFirst": "Promos nach oben verschieben",
  "home.notCatalogued": "Noch nicht erfasste Karten",

  "series.backToAll": "← Alle Serien",
  "series.cardsListed": "{count} Karte(n) erfasst",
  "series.notCatalogued":
    "Katalog für diese Serie noch nicht ausgefüllt. Es wird keine Karte erfunden, solange sie nicht mit ihrer Quelle dokumentiert ist (siehe AGENTS.md, Regel 11).",
  "series.selectAllCollection": "Alles zur Sammlung hinzufügen",
  "series.selectAllWishlist": "Alles zur Wunschliste hinzufügen",
  "series.tabUncatalogued": "Bekannte Kategorie, aber noch keine Karte dafür erfasst.",
  "series.tabUncataloguedShort": "noch nicht katalogisiert",

  "langModal.prompt": "In welcher Sprache (oder welchen Sprachen) besitzt du diese Karte?",
  "langModal.promptBulk": "In welcher Sprache (oder welchen Sprachen) besitzt du die Karten dieser Serie?",
  "langModal.mainLanguage": "Hauptsprache ({language})",
  "langModal.allLanguages": "Alle Sprachen",
  "langModal.pickManually": "Oder genau auswählen:",
  "langModal.confirm": "Bestätigen",

  "card.openSheet": "Karteikarte von {name} öffnen",
  "card.markOwned": "Als besessen markieren",
  "card.removeOwned": "Aus der Sammlung entfernen",
  "card.addWishlist": "Zur Wunschliste hinzufügen",
  "card.removeWishlist": "Von der Wunschliste entfernen",
  "card.number": "Nummer",
  "card.seriesDate": "Serie / Datum",
  "card.language": "Sprache",
  "card.imageUnavailable": "Bild für diese Karteikarte nicht verfügbar.",
  "card.iOwnThis": "Ich besitze diese Karte",
  "card.ownedLanguages": "Besessene Sprache(n):",
  "card.addFavorite": "Zu Favoriten hinzufügen (vorrangige Karte)",
  "card.removeFavorite": "Aus Favoriten entfernen",
  "card.addVariant": "Auch eine weitere Version hinzufügen (lokale Demo):",
  "card.variantShiny": "Glänzende Version",
  "card.variantAdded": "✓ {label} hinzugefügt",
  "card.variantAddLabel": "+ Hinzufügen: {label}",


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
  "wishlist.autoAddLabel": "Automatisch alle noch nicht besessenen Karten zur Wunschliste hinzufügen",
  "wishlist.undoAutoAdd": "Rückgängig",
  "wishlist.noteLabel": "Nachricht, die oben in deiner Liste angezeigt wird",
  "wishlist.notePlaceholder": "Z. B.: Ich suche vor allem die französischen Karten…",
  "wishlist.noteValidate": "Bestätigen",
  "wishlist.noteEdit": "Bearbeiten",
  "wishlist.favoritesFirst": "Favoriten/vorrangige Karten nach oben verschieben",

  "backtotop.aria": "Nach oben",

  "modal.close": "Schließen",

  "footer.legal": "Rechtliche Hinweise",
  "legal.title": "Rechtliche Hinweise",
  "legal.statusTitle": "Über diese Seite",
  "legal.statusBody": "Unabhängiges, inoffizielles Projekt, nicht mit der Bella Sara Company ApS verbunden.",
  "legal.rightsTitle": "Marke und Urheberrecht",
  "legal.rightsBody": "Bella Sara, die Illustrationen und Texte gehören den jeweiligen Rechteinhabern. Die offizielle Website zeigt „© Bella Sara Company ApS“. Hier werden keine Kartenbilder veröffentlicht: Die Bildrechte sind nicht geklärt.",
  "legal.sourcesTitle": "Datenquellen",
  "legal.sourcesBody": "Serien- und Kartenlisten aus dem Bella Sara Wiki übertragen (Serienliste: Revision vom 21.06.2026; Serienseiten: 04.12.2026) und für diesen Katalog neu geordnet.",
  "legal.license": "Sofern nicht anders angegeben, steht der Text des Wikis unter der Lizenz",
  "legal.licenseNoImages": "Diese Lizenz gilt nicht für Bilder.",
  "legal.dataTitle": "Verlässlichkeit der Daten",
  "legal.dataBody": "Die Zahlen sind Richtwerte: Dies ist noch kein geprüfter weltweiter Katalog. Sprache, Auflage und Ausführung sind für die meisten Karten von der Quelle nicht dokumentiert; sie werden als unbekannt angezeigt statt geraten.",
  "legal.seriesPages": "Quellseiten nach Serie",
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
