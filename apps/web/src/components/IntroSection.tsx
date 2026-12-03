/**
 * Espace de présentation avant la liste des séries — demande explicite :
 * "de l'espace pour des images et des informations" plutôt que d'arriver
 * tout de suite sur la liste. Contenu volontairement sobre : rien n'est
 * inventé sur les fonctionnalités réelles du site (AGENTS.md règle 11).
 */
export function IntroSection() {
  return (
    <section className="mx-auto max-w-3xl px-4 pb-2 pt-8">
      <p className="text-center text-sm text-bellamauve-600">
        Un catalogue communautaire pour retrouver, série par série, les cartes Bella
        Sara — projet indépendant, non officiel.
      </p>
      <div className="mt-4 grid grid-cols-2 gap-4">
        {["Image à venir", "Image à venir"].map((label, i) => (
          <div
            key={i}
            className="flex h-24 items-center justify-center rounded-xl border-2 border-dashed border-bellamauve-300 bg-white/60 text-xs text-bellamauve-400"
          >
            {label}
          </div>
        ))}
      </div>
    </section>
  );
}
