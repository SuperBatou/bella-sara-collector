import { SITE_CONFIG } from "@/config/site";

/**
 * Bandeau d'accueil. Recevra une photo de chevaux fournie par la porteuse
 * du projet (voir conversation) ; en attendant, zone neutre clairement
 * provisoire — pas de visuel officiel Bella Sara en attendant (AGENTS.md règle 3).
 */
export function Hero() {
  return (
    <div className="relative mx-4 mt-4 flex h-56 items-end overflow-hidden rounded-2xl border-2 border-dashed border-bellamauve-300 bg-bellamauve-100 sm:h-72">
      <div className="absolute inset-0 flex items-center justify-center text-sm text-bellamauve-400">
        Bandeau : photo de chevaux à venir
      </div>
      <div className="relative z-10 w-full bg-gradient-to-t from-bellamauve-700/70 to-transparent p-5 text-center">
        <h1 className="font-display text-3xl font-semibold text-white drop-shadow sm:text-4xl">
          {SITE_CONFIG.title}
        </h1>
        <p className="mt-1 text-sm text-white/90">{SITE_CONFIG.tagline}</p>
      </div>
    </div>
  );
}
