"use client";

import Link from "next/link";
import { useLocale } from "@/i18n/LanguageContext";

const NAV_ITEMS: { labelKey: string; href?: string }[] = [
  { labelKey: "nav.explore", href: "/" },
  { labelKey: "nav.collection", href: "/collection" },
  { labelKey: "nav.wishlist", href: "/wishlist" },
  { labelKey: "nav.market" },
  { labelKey: "nav.profile" },
];

export function MenuDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { t } = useLocale();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label={t("menu.title")}>
      <button
        aria-label={t("modal.close")}
        onClick={onClose}
        className="absolute inset-0 bg-bellamauve-700/30"
      />
      <nav className="relative flex h-full w-64 flex-col gap-1 bg-white p-4 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <span className="font-display text-bellamauve-700">{t("menu.title")}</span>
          <button
            onClick={onClose}
            aria-label={t("menu.close")}
            className="rounded-full px-2 text-bellamauve-500 hover:bg-bellamauve-100"
          >
            ✕
          </button>
        </div>
        {NAV_ITEMS.map((item) =>
          item.href ? (
            <Link
              key={item.labelKey}
              href={item.href}
              onClick={onClose}
              className="rounded-lg px-3 py-2 text-bellamauve-700 hover:bg-bellamauve-100"
            >
              {t(item.labelKey)}
            </Link>
          ) : (
            <span
              key={item.labelKey}
              className="flex items-center justify-between rounded-lg px-3 py-2 text-bellamauve-400"
            >
              {t(item.labelKey)}
              <span className="text-xs">{t("nav.soon")}</span>
            </span>
          )
        )}
      </nav>
    </div>
  );
}
