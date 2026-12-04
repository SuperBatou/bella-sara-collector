"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { SUPPORTED_LOCALES, translate, type Locale } from "./translations";

/**
 * Détection de langue basée sur le navigateur — demande explicite du
 * 04/12/2026 : français pour l'utilisatrice, et pour les autres l'une des
 * langues du navigateur parmi en/it/nl/de, anglais par défaut sinon. Pas de
 * compte ni de préférence enregistrée pour l'instant (cf. authentification à
 * venir, docs/11-DECISIONS-ET-RISQUES.md) : la détection se refait à chaque
 * visite depuis `navigator.language`.
 *
 * Export statique (GitHub Pages) : rien ne peut être rendu différemment selon
 * la langue au moment de la génération de la page, donc le serveur/premier
 * rendu affiche toujours le français, puis le texte bascule juste après
 * l'hydratation une fois `navigator.language` lu côté client. Un bref
 * affichage en français est donc normal pour les autres langues.
 */

function detectLocale(): Locale {
  if (typeof navigator === "undefined") return "fr";
  const candidates =
    navigator.languages && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language];
  for (const raw of candidates) {
    const code = raw.slice(0, 2).toLowerCase();
    if ((SUPPORTED_LOCALES as string[]).includes(code)) return code as Locale;
  }
  return "en";
}

interface LanguageContextValue {
  locale: Locale;
  t: (key: string, vars?: Record<string, string | number>) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: "fr",
  t: (key, vars) => translate("fr", key, vars),
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>("fr");

  useEffect(() => {
    function sync() {
      const detected = detectLocale();
      setLocale(detected);
      document.documentElement.lang = detected;
    }
    sync();
    window.addEventListener("languagechange", sync);
    return () => window.removeEventListener("languagechange", sync);
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      t: (key, vars) => translate(locale, key, vars),
    }),
    [locale]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLocale() {
  return useContext(LanguageContext);
}
