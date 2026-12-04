"use client";

import Link from "next/link";
import { ALL_CARDS } from "@/data/cards";
import { setsInChronologicalOrder } from "@/data/sets";
import { useLocale } from "@/i18n/LanguageContext";

const SERIES_LIST_URL = "https://bellasara.wiki.gg/wiki/Card_Series";
const LICENSE_URL = "https://creativecommons.org/licenses/by-sa/4.0/";

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a className="underline" href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-2 text-lg font-medium text-bellamauve-700">{title}</h2>
      <div className="flex flex-col gap-2 text-sm text-bellamauve-600">{children}</div>
    </section>
  );
}

/**
 * Page unique pour TOUTE information légale, de droits ou de source (D022,
 * AGENTS.md règle 13) : rien de tel ne doit apparaître ailleurs sur le site.
 */
export default function LegalPage() {
  const { t } = useLocale();

  const seriesSources = setsInChronologicalOrder().map((set) => ({
    slug: set.slug,
    name: set.name,
    url: ALL_CARDS.find((c) => c.setSlug === set.slug)?.sourceUrl ?? set.sourceUrl,
  }));

  return (
    <main>
      <div className="mx-4 mt-4 rounded-2xl border border-bellamauve-300 bg-white/70 px-4 py-6 backdrop-blur-sm sm:px-6">
        <div className="mx-auto max-w-3xl">
          <Link href="/" className="text-sm text-bellamauve-500 underline">
            {t("collection.backHome")}
          </Link>
          <h1 className="font-display mt-2 text-3xl text-bellamauve-700">{t("legal.title")}</h1>
        </div>
      </div>

      <div className="mx-auto flex max-w-3xl flex-col gap-8 px-4 py-8">
        <Section title={t("legal.statusTitle")}>
          <p>{t("legal.statusBody")}</p>
        </Section>

        <Section title={t("legal.rightsTitle")}>
          <p>{t("legal.rightsBody")}</p>
          <p>
            <ExternalLink href="https://bellasara.com/">bellasara.com</ExternalLink>
          </p>
        </Section>

        <Section title={t("legal.sourcesTitle")}>
          <p>{t("legal.sourcesBody")}</p>
          <p>
            <ExternalLink href={SERIES_LIST_URL}>Bella Sara Wiki — Card Series</ExternalLink>
          </p>
          <p>
            {t("legal.license")} <ExternalLink href={LICENSE_URL}>CC BY-SA 4.0</ExternalLink>.{" "}
            {t("legal.licenseNoImages")}
          </p>
          <details>
            <summary className="cursor-pointer underline">{t("legal.seriesPages")}</summary>
            <ul className="mt-2 flex flex-col gap-1">
              {seriesSources.map((s) => (
                <li key={s.slug}>
                  <ExternalLink href={s.url}>{s.name}</ExternalLink>
                </li>
              ))}
            </ul>
          </details>
        </Section>

        <Section title={t("legal.dataTitle")}>
          <p>{t("legal.dataBody")}</p>
        </Section>
      </div>
    </main>
  );
}
