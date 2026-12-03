import { Hero } from "@/components/Hero";
import { IntroSection } from "@/components/IntroSection";
import { SeriesList } from "@/components/SeriesList";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <IntroSection />
      <SeriesList />
    </main>
  );
}
