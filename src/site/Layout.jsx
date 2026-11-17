import { useEffect } from "react";
import { LenisProvider } from "@/site/components/LenisProvider";
import { Header } from "@/site/components/Header";
import { Footer } from "@/site/components/Footer";

const SkipLink = () => (
  <button
    type="button"
    data-testid="skip-to-content"
    onClick={() => document.getElementById("conteudo")?.focus()}
    className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-gold focus:px-4 focus:py-2 focus:text-noite"
  >
    Ir para o conteúdo
  </button>
);

// Old links used hash routing (/#/eventos); send them to the real page.
const LegacyHashRedirect = () => {
  useEffect(() => {
    const h = window.location.hash;
    if (h.startsWith("#/")) window.location.replace(h.slice(1));
  }, []);
  return null;
};

export const SiteLayout = ({ children }) => (
  <LenisProvider>
    <LegacyHashRedirect />
    <SkipLink />
    <div className="min-h-screen bg-paper text-ink">
      <Header />
      <main id="conteudo" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer />
      <div className="grain-overlay" aria-hidden="true" />
    </div>
  </LenisProvider>
);
