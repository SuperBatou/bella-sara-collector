import Link from "next/link";

/**
 * Espace de présentation avant la liste des séries, avec deux raccourcis
 * (demande explicite du 04/12/2026) : "Ma collection" (cartes possédées,
 * par série) et "Ma wishlist" (cartes recherchées, par série). Rien
 * d'inventé : les deux pages existent réellement (AGENTS.md règle 11).
 */
const SHORTCUTS = [
  {
    href: "/collection",
    icon: "✓",
    title: "Ma collection",
    description: "Les cartes possédées, par série",
  },
  {
    href: "/wishlist",
    icon: "♥",
    title: "Ma wishlist",
    description: "Les cartes recherchées, par série",
  },
];

export function IntroSection() {
  return (
    <section className="mx-auto max-w-3xl px-4 pb-2 pt-8">
      <p className="text-center text-sm text-bellamauve-600">
        Un catalogue communautaire pour retrouver, série par série, les cartes Bella
        Sara — projet indépendant, non officiel.
      </p>
      <div className="mt-4 grid grid-cols-2 gap-4">
        {SHORTCUTS.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            className="flex h-24 flex-col items-center justify-center gap-1 rounded-xl border border-bellamauve-300 bg-bellamauve-300/40 text-center transition hover:bg-bellamauve-300/70"
          >
            <span className="text-xl text-bellamauve-700">{s.icon}</span>
            <span className="text-sm font-medium text-bellamauve-700">{s.title}</span>
            <span className="text-xs text-bellamauve-500">{s.description}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
