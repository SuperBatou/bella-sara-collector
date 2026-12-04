"use client";

import { useLocale } from "@/i18n/LanguageContext";

/**
 * Isolé de Hero.tsx (Server Component) car la traduction a besoin du
 * contexte client ; Hero.tsx doit rester côté serveur pour que le préfixe
 * basePath de l'image soit injecté correctement au build (cf. commentaire
 * historique sur ce point dans Hero.tsx).
 */
export function HeroTagline() {
  const { t } = useLocale();
  return <p className="mt-1 text-sm text-white/90">{t("hero.tagline")}</p>;
}
