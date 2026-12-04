"use client";

import { useState } from "react";
import { MenuDrawer } from "@/components/MenuDrawer";
import { AccountButton } from "@/components/AccountButton";
import { useLocale } from "@/i18n/LanguageContext";

/**
 * Barre fixe (menu hamburger + compte) qui reste affichée pendant le défilement
 * — demande explicite : "les 3 traits ... restent affichés" en scrollant.
 */
export function TopBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { t } = useLocale();

  return (
    <>
      <div className="topbar-shadow fixed inset-x-0 top-0 z-50 flex h-14 items-center justify-between bg-white/80 px-4 backdrop-blur">
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label={t("topbar.openMenu")}
          className="flex h-9 w-9 flex-col items-center justify-center gap-1 rounded-lg hover:bg-bellamauve-100"
        >
          <span className="block h-0.5 w-5 bg-bellamauve-600" />
          <span className="block h-0.5 w-5 bg-bellamauve-600" />
          <span className="block h-0.5 w-5 bg-bellamauve-600" />
        </button>
        <AccountButton />
      </div>
      <MenuDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
