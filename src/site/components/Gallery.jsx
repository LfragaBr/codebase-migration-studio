import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { ProvisionalBadge } from "./ProvisionalBadge";
import { useHorizontalScroll } from "@/site/hooks/useHorizontalScroll";

// Galeria com lightbox — strip: faixa horizontal; grid: masonry.
export const Gallery = ({ fotos, strip = false, comBadge = false }) => {
  const [ativa, setAtiva] = useState(null);
  const { ref } = useHorizontalScroll(strip);

  useEffect(() => {
    if (ativa === null) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setAtiva(null);
      if (e.key === "ArrowRight") setAtiva((i) => (i + 1) % fotos.length);
      if (e.key === "ArrowLeft") setAtiva((i) => (i - 1 + fotos.length) % fotos.length);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [ativa, fotos.length]);

  const abrir = (i) => setAtiva(i);

  return (
    <>
      {comBadge && (
        <div className="mb-6">
          <ProvisionalBadge>fotos temporárias de referência</ProvisionalBadge>
        </div>
      )}
      <div
        ref={ref}
        role={strip ? "region" : undefined}
        aria-label={strip ? "Fotos da nossa comunidade" : undefined}
        className={
          strip
            ? "scrollbar-hide flex w-full snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:snap-none max-md:gap-2"
            : "columns-2 gap-4 md:columns-3"
        }
        data-testid={strip ? "gallery-strip" : "gallery-grid"}
      >
        {fotos.map((f, i) => (
          <button
            key={i}
            type="button"
            data-testid={`gallery-item-${i}`}
            onClick={() => abrir(i)}
            aria-label={`Ampliar foto: ${f.alt}`}
            className={`group relative overflow-hidden border border-line bg-surface ${
              strip ? "h-64 w-72 shrink-0 snap-center sm:h-72 sm:w-96 max-md:h-44 max-md:w-[68vw]" : "mb-4 block w-full"
            }`}
          >
            <img
              src={f.url}
              alt={f.alt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <span
              className="pointer-events-none absolute inset-0 flex items-end justify-end p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              aria-hidden="true"
            >
              <span className="flex h-8 w-8 items-center justify-center bg-gold text-noite">
                <Expand size={14} />
              </span>
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {ativa !== null && (
          <motion.div
            data-testid="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-noite/95 p-4 sm:p-10 max-md:p-2"
            onClick={() => setAtiva(null)}
          >
            <motion.figure
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-full max-w-5xl"
            >
              <img
                src={fotos[ativa].url}
                alt={fotos[ativa].alt}
                className="max-h-[78vh] w-full border border-clara/20 object-contain"
              />
              <figcaption className="mt-3 flex items-center justify-between gap-4 font-sans text-xs text-clara/70">
                <span className="italic">{fotos[ativa].alt}</span>
                <span className="font-mono">
                  {ativa + 1} / {fotos.length}
                </span>
              </figcaption>
            </motion.figure>
            <button
              type="button"
              data-testid="lightbox-close"
              aria-label="Fechar visualização"
              onClick={() => setAtiva(null)}
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center border border-clara/30 text-clara transition-colors hover:border-gold hover:text-gold"
            >
              <X size={18} />
            </button>
            <button
              type="button"
              data-testid="lightbox-prev"
              aria-label="Foto anterior"
              onClick={(e) => {
                e.stopPropagation();
                setAtiva((i) => (i - 1 + fotos.length) % fotos.length);
              }}
              className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-clara/30 text-clara transition-colors hover:border-gold hover:text-gold sm:left-6"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              data-testid="lightbox-next"
              aria-label="Próxima foto"
              onClick={(e) => {
                e.stopPropagation();
                setAtiva((i) => (i + 1) % fotos.length);
              }}
              className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-clara/30 text-clara transition-colors hover:border-gold hover:text-gold sm:right-6"
            >
              <ChevronRight size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
