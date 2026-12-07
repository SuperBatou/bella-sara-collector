/**
 * Mémorise la dernière langue (ou "toutes les langues"/"langue principale")
 * choisie dans la petite modale de langue, pour sauter cette modale après 3
 * choix identiques d'affilée — demande du 07/12/2026, pour accélérer l'ajout
 * en grand nombre. Remis à zéro au retour sur la page d'accueil (toutes les
 * séries), cf. clearQuickChoice() appelé depuis SeriesList.
 *
 * sessionStorage (pas localStorage) : un raccourci de saisie pour la session
 * en cours, pas une préférence durable.
 */

export type LanguageChoice =
  | { mode: "main"; language: string }
  | { mode: "all" }
  | { mode: "custom"; languages: string[] };

const KEY = "bella-sara-dex:quick-lang";
const STREAK_THRESHOLD = 3;

interface StoredState {
  choice: LanguageChoice;
  streak: number;
}

function sameChoice(a: LanguageChoice, b: LanguageChoice): boolean {
  if (a.mode !== b.mode) return false;
  if (a.mode === "main" && b.mode === "main") return a.language === b.language;
  if (a.mode === "custom" && b.mode === "custom") {
    if (a.languages.length !== b.languages.length) return false;
    const sa = [...a.languages].sort();
    const sb = [...b.languages].sort();
    return sa.every((v, i) => v === sb[i]);
  }
  return a.mode === "all" && b.mode === "all";
}

function read(): StoredState | null {
  if (typeof window === "undefined") return null;
  const raw = window.sessionStorage.getItem(KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as StoredState;
  } catch {
    return null;
  }
}

function write(state: StoredState | null): void {
  if (typeof window === "undefined") return;
  if (!state) window.sessionStorage.removeItem(KEY);
  else window.sessionStorage.setItem(KEY, JSON.stringify(state));
}

/** Résout un choix de langue en liste concrète pour une série donnée (vide si le choix ne s'y applique pas). */
function resolveChoice(choice: LanguageChoice, availableLanguages: string[]): string[] {
  if (choice.mode === "all") return availableLanguages;
  if (choice.mode === "main") {
    return availableLanguages.includes(choice.language) ? [choice.language] : [];
  }
  return choice.languages.every((l) => availableLanguages.includes(l)) ? choice.languages : [];
}

/** Langue(s) à appliquer sans ré-afficher la modale, ou null si elle doit s'afficher (pas de raccourci actif ou non applicable à cette série). */
export function getQuickChoice(availableLanguages: string[]): string[] | null {
  const state = read();
  if (!state || state.streak < STREAK_THRESHOLD) return null;
  const resolved = resolveChoice(state.choice, availableLanguages);
  return resolved.length > 0 ? resolved : null;
}

/** À appeler après chaque choix explicite dans la modale. `forceQuick` : passer directement en mode raccourci (ex. après une action "tout sélectionner"). */
export function recordChoice(choice: LanguageChoice, options?: { forceQuick?: boolean }): void {
  const state = read();
  if (state && sameChoice(state.choice, choice)) {
    write({ choice, streak: state.streak + 1 });
  } else {
    write({ choice, streak: options?.forceQuick ? STREAK_THRESHOLD : 1 });
  }
}

/** Réinitialise le raccourci — appelé au retour sur la page de toutes les séries. */
export function clearQuickChoice(): void {
  write(null);
}
