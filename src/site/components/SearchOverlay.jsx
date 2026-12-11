import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@/site/router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Search, X } from "lucide-react";
import { searchIndex, sugestoes, normalizar } from "@/site/data/search";

export const SearchOverlay = ({ open, onClose }) => {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 60);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const resultados = useMemo(() => {
    const q = normalizar(query.trim());
    if (!q) return searchIndex;
    // Busca por palavras: cada termo deve aparecer em título+descrição.
    const termos = q.split(/\s+/).filter(Boolean);
    return searchIndex
      .filter((item) => {
        const campo = normalizar(item.titulo + " " + item.desc);
        return termos.every((t) => campo.includes(t));
      })
      .slice(0, 14);
  }, [query]);

  const digitando = query.trim().length > 0;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          data-testid="search-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 32, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Busca interna"
            className="mx-auto mt-[10vh] w-[min(680px,94vw)] max-md:mt-[5vh] overflow-hidden border border-line bg-elevated shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-line px-5 py-4 max-md:px-3 max-md:py-3">
              <Search size={18} className="shrink-0 text-gold" aria-hidden="true" />
              <input
                ref={inputRef}
                data-testid="search-input"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar cultos, doutrina, ministérios, eventos…"
                aria-label="Termo de busca"
                className="w-full bg-transparent font-sans text-base text-ink placeholder:text-inkmute"
              />
              <button
                type="button"
                data-testid="search-close-button"
                aria-label="Fechar busca"
                onClick={onClose}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-inkmid transition-colors hover:border-gold hover:text-gold"
              >
                <X size={15} />
              </button>
            </div>

            {!digitando && (
              <div className="border-b border-line bg-surface px-5 py-4" data-testid="search-presets">
                <p className="eyebrow mb-3">Buscar por</p>
                <div className="flex flex-wrap gap-2">
                  {sugestoes.map((s) => (
                    <button
                      key={s}
                      type="button"
                      data-testid={`search-preset-${normalizar(s).replace(/\s+/g, "-")}`}
                      onClick={() => setQuery(s)}
                      className="border border-line bg-elevated px-4 py-1.5 font-sans text-xs text-inkmid transition-all duration-200 hover:border-gold hover:text-gold"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="max-h-[52vh] overflow-y-auto" data-testid="search-results">
              {resultados.length === 0 ? (
                <p className="px-5 py-10 text-center text-inkmid">
                  Nenhum resultado para <span className="italic text-ink">“{query}”</span>. Tente outro termo.
                </p>
              ) : (
                <ul>
                  {!digitando && (
                    <li className="px-5 pt-4">
                      <span className="eyebrow">Todas as páginas e conteúdos</span>
                    </li>
                  )}
                  {resultados.map((r, i) => (
                    <li key={`${r.rota}-${r.titulo}-${i}`}>
                      <Link
                        to={r.rota}
                        hash={r.hash}
                        onClick={onClose}
                        data-testid={`search-result-${i}`}
                        className="group flex items-center justify-between gap-4 border-b border-linesoft px-5 py-4 max-md:gap-2 max-md:px-3 max-md:py-3 transition-colors last:border-0 hover:bg-surface"
                      >
                        <span className="flex flex-col gap-0.5">
                          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold">
                            {r.tipo}
                          </span>
                          <span className="font-display text-lg text-ink group-hover:text-gold max-md:text-sm">
                            {r.titulo}
                          </span>
                          <span className="text-xs text-inkmid">{r.desc}</span>
                        </span>
                        <ArrowRight
                          size={16}
                          className="shrink-0 text-inkmute transition-transform duration-300 group-hover:translate-x-1 group-hover:text-gold"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
