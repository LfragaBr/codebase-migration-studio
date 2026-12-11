import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

// Modal editorial com blur no fundo do site.
export const ContentModal = ({ open, onClose, titulo, eyebrow, children, testid = "content-modal" }) => {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    if (open) {
      window.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          data-testid={testid}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[85] flex items-center justify-center bg-noite/60 p-4 backdrop-blur-md sm:p-8"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={titulo}
        >
          <motion.div
            initial={{ y: 36, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 24, opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[86vh] w-[min(720px,100%)] overflow-y-auto border border-line bg-elevated shadow-2xl"
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-6 border-b border-line bg-elevated px-6 pb-5 pt-6 sm:px-9 sm:pt-8 max-md:gap-3 max-md:px-4 max-md:pb-3 max-md:pt-4">
              <div>
                {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
                <h2 className="font-display text-2xl font-semibold leading-tight text-ink sm:text-3xl max-md:text-lg">
                  {titulo}
                </h2>
              </div>
              <button
                type="button"
                data-testid={`${testid}-close`}
                aria-label="Fechar janela"
                onClick={onClose}
                className="flex h-10 w-10 shrink-0 items-center justify-center border border-line text-inkmid transition-colors hover:border-gold hover:text-gold"
              >
                <X size={17} />
              </button>
            </div>
            <div className="px-6 py-7 sm:px-9 sm:py-9 max-md:px-4 max-md:py-4">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
