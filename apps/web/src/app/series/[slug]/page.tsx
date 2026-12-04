import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDateLabel, getSetBySlug, SETS } from "@/data/sets";
import { getCardsForSet } from "@/data/cards";
import { CardTile } from "@/components/CardTile";
import seriesMeta from "@/data/series-meta.generated.json";

interface SeriesMeta {
  setSlug: string;
  totalStatedOnPage: number | null;
  cardsExtracted: number;
  fetchNotes: string;
}

export function generateStaticParams() {
  return SETS.map((set) => ({ slug: set.slug }));
}

export default async function SeriesPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const set = getSetBySlug(slug);
  if (!set) notFound();

  const cards = getCardsForSet(set.slug);
  const meta = (seriesMeta as SeriesMeta[]).find((m) => m.setSlug === set.slug);
  const hasCaveat =
    meta &&
    (meta.fetchNotes ||
      (meta.totalStatedOnPage !== null && meta.totalStatedOnPage !== cards.length));

  return (
    <main>
      <div className="mx-4 mt-4 rounded-2xl border border-bellamauve-300 bg-white/70 px-4 py-6 backdrop-blur-sm sm:px-6">
        <div className="mx-auto max-w-3xl">
          <Link href="/" className="text-sm text-bellamauve-500 underline">
            ← Toutes les séries
          </Link>
          <h1 className="font-display mt-2 text-3xl text-bellamauve-700">{set.name}</h1>
          <p className="mt-1 text-sm text-bellamauve-600">
            {formatDateLabel(set)}
            {set.regionNote ? ` · ${set.regionNote}` : ""}
          </p>
        </div>
      </div>

      <section className="mx-auto max-w-3xl px-4 py-8">
        {cards.length > 0 ? (
          <>
            <p className="mb-2 text-sm text-bellamauve-600">
              {cards.length} carte(s) répertoriée(s) — langue, édition et finition non
              documentées par la source pour la plupart, affichées comme inconnues plutôt
              que devinées.
            </p>
            {hasCaveat && (
              <p className="mb-4 rounded-lg border border-bellamauve-300 bg-white/70 p-3 text-xs text-bellamauve-500">
                ⚠ Décompte indicatif : {meta?.totalStatedOnPage !== null &&
                meta?.totalStatedOnPage !== cards.length
                  ? `le wiki indique ${meta?.totalStatedOnPage} carte(s) pour cette série, un chiffre différent de ce qui a pu être relevé ici. `
                  : ""}
                {meta?.fetchNotes}
              </p>
            )}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {cards.map((card) => (
                <CardTile
                  key={`${card.numberRaw}-${card.name}`}
                  card={card}
                  seriesDateLabel={formatDateLabel(set)}
                />
              ))}
            </div>
          </>
        ) : (
          <p className="rounded-xl border border-bellamauve-300 bg-white/70 p-6 text-sm text-bellamauve-600">
            Catalogue non encore renseigné pour cette série. Aucune carte n&rsquo;est
            inventée tant qu&rsquo;elle n&rsquo;est pas documentée avec sa source (cf.
            AGENTS.md, règle 11).
          </p>
        )}

        <p className="mt-8 text-xs text-bellamauve-500">
          Source :{" "}
          <a className="underline" href={set.sourceUrl} target="_blank" rel="noreferrer">
            {set.sourceUrl}
          </a>
        </p>
      </section>
    </main>
  );
}
