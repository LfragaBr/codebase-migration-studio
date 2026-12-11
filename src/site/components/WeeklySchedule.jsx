import { Clock, MapPin } from "lucide-react";
import { ProvisionalBadge } from "./ProvisionalBadge";
import { site } from "@/site/data/site";

// Programação semanal. onItemClick: quando fornecido, cada item vira
// um botão que abre um modal de detalhes; caso contrário, exibe estático.
export const WeeklySchedule = ({ compacto = false, className = "", onItemClick = null }) => {
  const { dias, provisorio } = site.programacaoSemanal;
  const visiveis = compacto ? dias.filter((d) => d.itens.length > 0) : dias;

  return (
    <div className={className} data-testid="weekly-schedule">
      {provisorio && (
        <div className="mb-6">
          <ProvisionalBadge>programação provisória</ProvisionalBadge>
        </div>
      )}
      <ul className={`space-y-5 max-md:space-y-3 ${compacto ? "" : "grid gap-5 md:grid-cols-2"}`}>
        {visiveis.map((d) => (
          <li
            key={d.dia}
            className="flex gap-5 border-b border-linesoft pb-5 last:border-0 max-md:gap-3 max-md:pb-3"
            data-testid={`schedule-day-${d.dia.toLowerCase()}`}
          >
            <span className="w-24 shrink-0 font-display text-xl font-semibold text-ink sm:w-28 max-md:w-20 max-md:text-sm">
              {d.dia}
            </span>
            <div className="flex-1 space-y-3 max-md:space-y-2">
              {d.itens.length === 0 ? (
                <span className="font-mono text-xs text-inkmute">—</span>
              ) : (
                d.itens.map((it) => {
                  const slug = it.nome
                    .toLowerCase()
                    .normalize("NFD")
                    .replace(/\p{Diacritic}/gu, "")
                    .replace(/[^a-z0-9]+/g, "-");
                  const conteudo = (
                    <>
                      <p className="font-sans text-sm font-semibold text-ink max-md:text-xs">
                        <span className="mr-2 font-mono text-gold">{it.hora}</span>
                        {it.nome}
                      </p>
                      {!compacto && it.descricao && (
                        <p className="mt-1 text-xs leading-relaxed text-inkmid">{it.descricao}</p>
                      )}
                      {it.local && (
                        <p className="mt-1 flex items-start gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-inkmute max-md:text-[9px]">
                          <MapPin size={12} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                          {it.local}
                        </p>
                      )}
                    </>
                  );
                  return onItemClick ? (
                    <button
                      key={it.nome}
                      type="button"
                      data-testid={`schedule-item-${slug}`}
                      onClick={() => onItemClick({ ...it, dia: d.dia })}
                      className="group -mx-2 w-full rounded-sm px-2 py-1 text-left transition-colors hover:bg-surface"
                    >
                      <div className="flex items-start gap-3">
                        <Clock size={14} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
                        <div className="transition-colors group-hover:text-gold">{conteudo}</div>
                      </div>
                    </button>
                  ) : (
                    <div key={it.nome} className="flex items-start gap-3">
                      <Clock size={14} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
                      <div>{conteudo}</div>
                    </div>
                  );
                })
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
