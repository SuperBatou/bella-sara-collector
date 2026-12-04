import type { Metadata } from "next";
import "./globals.css";
import { SITE_CONFIG } from "@/config/site";
import { TopBar } from "@/components/TopBar";
import { BackToTop } from "@/components/BackToTop";
import { Footer } from "@/components/Footer";
import { LanguageProvider } from "@/i18n/LanguageContext";

export const metadata: Metadata = {
  title: SITE_CONFIG.title,
  description: SITE_CONFIG.tagline,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="bg-stars-pink min-h-screen text-bellamauve-700 antialiased">
        <LanguageProvider>
          <TopBar />
          <div className="pt-14">{children}</div>
          <Footer />
          <BackToTop />
        </LanguageProvider>
      </body>
    </html>
  );
}
