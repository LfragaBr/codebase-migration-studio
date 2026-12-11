import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export const FAQAccordion = ({ itens }) => {
  const [aberta, setAberta] = useState(0);
  return (
    <div className="border-t border-line" data-testid="faq-accordion">
      {itens.map((f, i) => {
        const ativa = aberta === i;
        return (
          <div key={i} className="border-b border-line">
            <button
              type="button"
              data-testid={`faq-question-${i}`}
              aria-expanded={ativa}
              onClick={() => setAberta(ativa ? -1 : i)}
              className="flex w-full items-center justify-between gap-6 py-6 text-left max-md:gap-3 max-md:py-3"
            >
              <span
                className={`font-display text-lg font-semibold transition-colors duration-300 sm:text-xl max-md:text-sm ${
                  ativa ? "text-gold" : "text-ink"
                }`}
              >
                {f.pergunta}
              </span>
              <ChevronDown
                size={18}
                className={`shrink-0 text-gold transition-transform duration-300 ${ativa ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>
            <AnimatePresence initial={false}>
              {ativa && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  className="overflow-hidden"
                  data-testid={`faq-answer-${i}`}
                >
                  <p className="max-w-3xl pb-7 font-sans text-sm leading-relaxed text-inkmid sm:text-base max-md:pb-4 max-md:text-xs">
                    {f.resposta}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};
