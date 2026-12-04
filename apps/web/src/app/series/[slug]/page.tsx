import { notFound } from "next/navigation";
import { getSetBySlug, SETS } from "@/data/sets";
import { getCardsForSet } from "@/data/cards";
import { SeriesPageContent } from "@/components/SeriesPageContent";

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

  return <SeriesPageContent set={set} cards={cards} />;
}
