"use client";

import Link from "next/link";

const NAV_ITEMS: { label: string; href?: string }[] = [
  { label: "Explorer", href: "/" },
  { label: "Ma collection", href: "/collection" },
  { label: "Ma wishlist", href: "/wishlist" },
  { label: "Marché" },
  { label: "Profil" },
];

export function MenuDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label="Menu">
      <button
        aria-label="Fermer le menu"
        onClick={onClose}
        className="absolute inset-0 bg-bellamauve-700/30"
      />
      <nav className="relative flex h-full w-64 flex-col gap-1 bg-white p-4 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <span className="font-display text-bellamauve-700">Menu</span>
          <button
            onClick={onClose}
            aria-label="Fermer"
            className="rounded-full px-2 text-bellamauve-500 hover:bg-bellamauve-100"
          >
            ✕
          </button>
        </div>
        {NAV_ITEMS.map((item) =>
          item.href ? (
            <Link
              key={item.label}
              href={item.href}
              onClick={onClose}
              className="rounded-lg px-3 py-2 text-bellamauve-700 hover:bg-bellamauve-100"
            >
              {item.label}
            </Link>
          ) : (
            <span
              key={item.label}
              className="flex items-center justify-between rounded-lg px-3 py-2 text-bellamauve-400"
            >
              {item.label}
              <span className="text-xs">Bientôt</span>
            </span>
          )
        )}
      </nav>
    </div>
  );
}
