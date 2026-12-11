import { Info } from "lucide-react";

export const ProvisionalBadge = ({ children = "conteúdo provisório", title }) => (
  <span
    title={title || "Este conteúdo aguarda confirmação e revisão da liderança da igreja."}
    className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 px-3 py-1 font-mono text-[10px] uppercase max-md:px-2 max-md:py-0.5 max-md:text-[9px] tracking-[0.18em] text-gold"
    data-testid="provisional-badge"
  >
    <Info size={12} aria-hidden="true" />
    {children}
  </span>
);
