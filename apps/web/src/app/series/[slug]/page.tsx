import { notFound } from "next/navigation";
import { getSetBySlug, SETS } from "@/data/sets";
import { getCardsForSet } from "@/data/cards";
import { SeriesPageContent } from "@/components/SeriesPageContent";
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

  return <SeriesPageContent set={set} cards={cards} meta={meta} />;
}
