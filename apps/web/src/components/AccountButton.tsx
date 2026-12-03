"use client";

import { useState } from "react";

export function AccountButton() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Compte"
        aria-expanded={open}
        className="flex h-9 w-9 items-center justify-center rounded-full bg-bellamauve-300/60 text-lg text-bellamauve-700 hover:bg-bellamauve-300"
      >
        👤
      </button>
      {open && (
        <div className="absolute right-0 top-11 w-56 rounded-xl border border-bellamauve-300 bg-white p-3 text-sm text-bellamauve-700 shadow-lg">
          <p>Pas encore de compte sur ce site.</p>
          <p className="mt-1 text-xs text-bellamauve-500">
            La connexion et l&rsquo;inventaire personnel arrivent dans une prochaine
            version.
          </p>
        </div>
      )}
    </div>
  );
}
