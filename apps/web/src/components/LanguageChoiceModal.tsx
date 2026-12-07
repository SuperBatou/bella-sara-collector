"use client";

import { useState } from "react";
import { Modal } from "@/components/Modal";
import { useLocale } from "@/i18n/LanguageContext";
import { mainLanguageForLocale } from "@/data/series-languages";
import type { LanguageChoice } from "@/lib/quick-language";

/**
 * Petite modale "dans quelle(s) langue(s) possédez-vous cette carte ?",
 * affichée à la coche "possédée" (grille de cartes ou action "tout
 * sélectionner") quand la série documente ses langues disponibles —
 * demande du 07/12/2026. Deux raccourcis ("langue principale" = langue du
 * navigateur, "toutes les langues") + sélection précise multi-langues.
 */
export function LanguageChoiceModal({
  title,
  availableLanguages,
  bulk = false,
  onClose,
  onConfirm,
}: {
  title: string;
  availableLanguages: string[];
  bulk?: boolean;
  onClose: () => void;
  onConfirm: (languages: string[], choice: LanguageChoice) => void;
}) {
  const { t, locale } = useLocale();
  const [selected, setSelected] = useState<string[]>([]);

  const mainLanguage = mainLanguageForLocale(locale);
  const mainLanguageValid = !!mainLanguage && availableLanguages.includes(mainLanguage);

  function toggle(language: string) {
    setSelected((prev) =>
      prev.includes(language) ? prev.filter((l) => l !== language) : [...prev, language]
    );
  }

  return (
    <Modal title={title} onClose={onClose}>
      <div className="flex flex-col gap-3">
        <p className="text-xs text-bellamauve-500">
          {t(bulk ? "langModal.promptBulk" : "langModal.prompt")}
        </p>

        <div className="flex flex-col gap-2">
          {mainLanguageValid && mainLanguage && (
            <button
              type="button"
              onClick={() => onConfirm([mainLanguage], { mode: "main", language: mainLanguage })}
              className="rounded-lg border border-bellamauve-600 bg-bellamauve-600 px-3 py-2 text-sm text-white hover:bg-bellamauve-700"
            >
              {t("langModal.mainLanguage", { language: mainLanguage })}
            </button>
          )}
          <button
            type="button"
            onClick={() => onConfirm(availableLanguages, { mode: "all" })}
            className="rounded-lg border border-bellamauve-400 bg-white/80 px-3 py-2 text-sm text-bellamauve-700 hover:bg-bellamauve-300/40"
          >
            {t("langModal.allLanguages")}
          </button>
        </div>

        <div className="border-t border-bellamauve-100 pt-3">
          <p className="mb-2 text-xs text-bellamauve-500">{t("langModal.pickManually")}</p>
          <div className="flex flex-wrap gap-2">
            {availableLanguages.map((language) => {
              const checked = selected.includes(language);
              return (
                <label
                  key={language}
                  className={`flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs transition ${
                    checked
                      ? "border-bellamauve-600 bg-bellamauve-600 text-white"
                      : "border-bellamauve-300 text-bellamauve-600 hover:bg-bellamauve-300/30"
                  }`}
                >
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={checked}
                    onChange={() => toggle(language)}
                  />
                  {language}
                </label>
              );
            })}
          </div>
          <button
            type="button"
            disabled={selected.length === 0}
            onClick={() => onConfirm(selected, { mode: "custom", languages: selected })}
            className="mt-3 rounded-lg border border-bellamauve-600 bg-bellamauve-600 px-3 py-2 text-sm text-white transition disabled:opacity-40"
          >
            {t("langModal.confirm")}
          </button>
        </div>
      </div>
    </Modal>
  );
}
