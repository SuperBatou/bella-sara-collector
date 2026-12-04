"use client";

import { useEffect } from "react";
import { useLocale } from "@/i18n/LanguageContext";

export function Modal({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const { t } = useLocale();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-bellamauve-700/40 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 id="modal-title" className="font-display text-lg text-bellamauve-700">
            {title}
          </h3>
          <button
            onClick={onClose}
            aria-label={t("modal.close")}
            className="rounded-full px-2 text-bellamauve-500 hover:bg-bellamauve-100"
          >
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
