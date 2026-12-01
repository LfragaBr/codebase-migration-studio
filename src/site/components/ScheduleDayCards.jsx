import { MapPin } from "lucide-react";
import { ProvisionalBadge } from "./ProvisionalBadge";
import { site } from "@/site/data/site";

// Programação semanal em cartões: um quadrado por dia, com todos os
// eventos fixos e suas especificações já visíveis — sem clique.
export const ScheduleDayCards = ({ className = "" }) => {
  const { dias, provisorio } = site.programacaoSemanal;

  return (
    <div className={className} data-testid="schedule-day-cards">
      {provisorio && (
        <div className="mb-6">
          <ProvisionalBadge>programação provisória</ProvisionalBadge>
        </div>
      )}
      <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {dias.map((d, i) => (
          <li
            key={d.dia}
            className="flex flex-col card-editorial p-6"
            data-testid={`schedule-day-${d.dia.toLowerCase()}`}
          >
            <div className="flex items-baseline justify-between gap-3 border-b border-linesoft pb-3">
              <span className="font-display text-2xl font-semibold text-ink">{d.dia}</span>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-inkmute">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>

            {d.itens.length === 0 ? (
              <span className="mt-4 font-mono text-xs text-inkmute">—</span>
            ) : (
              <ul className="flex flex-1 flex-col">
                {d.itens.map((it, j) => (
                  <li
                    key={it.nome}
                    className={`flex flex-1 flex-col border-l-2 border-gold pl-4 ${
                      j > 0 ? "mt-4 border-t border-linesoft pt-4" : "mt-4"
                    }`}
                  >
                    <p className="font-mono text-sm font-semibold tracking-[0.06em] text-gold">
                      {it.hora}
                    </p>
                    <p className="mt-1 font-sans text-sm font-semibold text-ink">{it.nome}</p>
                    {it.descricao && (
                      <p className="mt-1 text-xs leading-relaxed text-inkmid">{it.descricao}</p>
                    )}
                    {it.local && (
                      <p className="mt-2 flex items-start gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-inkmute">
                        <MapPin size={12} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                        {it.local}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};
