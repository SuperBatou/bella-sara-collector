import Image from "next/image";
import { SITE_CONFIG } from "@/config/site";
import { HeroTagline } from "@/components/HeroTagline";

const basePath = process.env.NEXT_BASE_PATH || "";

/**
 * Bandeau d'accueil. Image fournie directement par la porteuse du projet le
 * 04/12/2026 (pas un visuel officiel Bella Sara, pas une image du wiki — donc
 * pas concernée par la réserve de droits d'AGENTS.md règle 3).
 */
export function Hero() {
  return (
    <div className="relative mx-4 mt-4 flex h-56 items-end overflow-hidden rounded-2xl border border-bellamauve-300 sm:h-72">
      <Image
        src={`${basePath}/images/hero-banner.jpg`}
        alt=""
        fill
        priority
        sizes="(min-width: 640px) 768px, 100vw"
        className="object-cover"
      />
      <div className="relative z-10 w-full bg-gradient-to-t from-bellamauve-700/70 to-transparent p-5 text-center">
        <h1 className="font-display text-3xl font-semibold text-white drop-shadow sm:text-4xl">
          {SITE_CONFIG.title}
        </h1>
        <HeroTagline />
      </div>
    </div>
  );
}
