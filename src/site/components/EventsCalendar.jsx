import { useEffect, useMemo, useRef, useState } from "react";
import dayjs from "dayjs";
import "dayjs/locale/pt-br";
import { ChevronLeft, ChevronRight, CalendarPlus, List, MapPin } from "lucide-react";
import { categorias } from "@/site/data/eventos";
import { useAgenda } from "@/site/hooks/useAgenda";
import { proximosEventos } from "@/site/utils/ical";
import { site } from "@/site/data/site";
import { baixarIcs } from "@/site/utils/ics";
import { ContentModal } from "@/site/components/ContentModal";
import { Button } from "@/components/ui/button";

dayjs.locale("pt-br");

const semana = ["D", "S", "T", "Q", "Q", "S", "S"];
const EVENTOS_POR_PAGINA = 15;

const EventoResumo = ({ evento: e, modal = false }) => (
  <li className="flex items-center gap-5 py-4 sm:gap-8 max-md:gap-2 max-md:py-2" data-testid={modal ? "all-events-event-row" : "upcoming-event-row"}>
    <div className="flex w-14 shrink-0 flex-col items-center border border-gold/40 max-md:w-10 bg-gold py-2 text-noite">
      <span className="font-display text-2xl font-bold leading-none max-md:text-base">{e.data.date()}</span>
      <span className="font-mono text-[9px] uppercase tracking-widest">{e.data.format("MMM")}</span>
    </div>
    <div className="min-w-0 flex-1">
      <p className="truncate font-display text-lg font-semibold text-ink">{e.titulo}</p>
      <p className="truncate text-xs text-inkmid">{e.hora}{e.descricao ? ` · ${e.descricao.split("\n")[0]}` : ""}</p>
    </div>
    <div className="flex shrink-0 items-center gap-3">
      <span className="hidden shrink-0 items-center gap-1.5 font-mono text-[11px] text-inkmute sm:flex">
        <MapPin size={12} aria-hidden="true" /> {e.local}
      </span>
      <Button variant="ghost" size="icon"
        type="button"
        data-testid={modal ? `all-events-ics-${e.id}` : `upcoming-ics-${e.id}`}
        onClick={() => baixarIcs(e, `${site.nomeCurto} — ${site.localidade}`)}
        aria-label={`Adicionar ${e.titulo} ao calendário`}
        title="Adicionar ao calendário (.ics)"
        className="flex h-9 w-9 rounded-none items-center justify-center border border-line text-inkmid transition-colors hover:bg-transparent hover:border-gold hover:text-gold"
      >
        <CalendarPlus size={15} aria-hidden="true" />
      </Button>
    </div>
  </li>
);

export const EventsCalendar = ({ eventos: eventosFixos, agora: agoraFixo } = {}) => {
  const agenda = useAgenda();
  const eventos = eventosFixos ?? agenda.eventos;
  const agora = agoraFixo ?? agenda.agora;
  const status = eventosFixos ? "ok" : agenda.status;
  const [mes, setMes] = useState(() => dayjs().startOf("month"));
  const [cat, setCat] = useState("Todos");
  const [diaSelecionado, setDiaSelecionado] = useState(null);
  const [agendaAberta, setAgendaAberta] = useState(false);
  const [mesAgenda, setMesAgenda] = useState("todos");
  const [paginaAgenda, setPaginaAgenda] = useState(1);
  const scrollAgenda = useRef(null);

  const doMes = useMemo(
    () =>
      eventos.filter(
        (e) =>
          (cat === "Todos" || e.categoria === cat) &&
          e.dias.some((d) => d.startsWith(mes.format("YYYY-MM")))
      ),
    [eventos, mes, cat]
  );

  const doDia = useMemo(
    () => (diaSelecionado ? doMes.filter((e) => e.dias.includes(diaSelecionado.format("YYYY-MM-DD"))) : []),
    [diaSelecionado, doMes]
  );

  const primeiroDia = mes.day();
  const totalDias = mes.daysInMonth();
  const celulas = [...Array(primeiroDia).fill(null), ...Array.from({ length: totalDias }, (_, i) => i + 1)];

  const proximos = useMemo(
    () => proximosEventos(eventos, agora, 5, cat),
    [eventos, agora, cat]
  );

  const mesesAgenda = useMemo(
    () => [...new Set(eventos.flatMap((e) => e.dias.map((d) => d.slice(0, 7))))].sort(),
    [eventos]
  );
  const eventosAgendaFiltrados = useMemo(
    () => mesAgenda === "todos" ? eventos : eventos.filter((e) => e.dias.some((d) => d.startsWith(mesAgenda))),
    [eventos, mesAgenda]
  );
  const totalPaginasAgenda = Math.max(1, Math.ceil(eventosAgendaFiltrados.length / EVENTOS_POR_PAGINA));
  const eventosPaginaAgenda = eventosAgendaFiltrados.slice(
    (paginaAgenda - 1) * EVENTOS_POR_PAGINA,
    paginaAgenda * EVENTOS_POR_PAGINA
  );

  useEffect(() => {
    setPaginaAgenda((pagina) => Math.min(pagina, totalPaginasAgenda));
  }, [totalPaginasAgenda]);

  useEffect(() => {
    if (scrollAgenda.current) scrollAgenda.current.scrollTop = 0;
  }, [paginaAgenda, mesAgenda]);

  const abrirAgenda = () => {
    setMesAgenda("todos");
    setPaginaAgenda(1);
    setAgendaAberta(true);
  };

  return (
    <>
      <div data-testid="events-calendar">
        <div className="mb-6 flex flex-wrap items-center gap-2 max-md:mb-3 max-md:gap-1" data-testid="event-filter-chips">
          {categorias.map((c) => (
            <button
              key={c}
              type="button"
              data-testid={`event-filter-${c.toLowerCase().replace(/\s/g, "-")}`}
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
              className={`border px-4 py-1.5 font-mono text-[11px] max-md:px-2 max-md:py-1 max-md:text-[9px] uppercase tracking-[0.14em] transition-all duration-300 ${
                cat === c
                  ? "border-gold bg-gold text-noite"
                  : "border-line text-inkmid hover:border-gold hover:text-gold"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="border border-line bg-elevated">
          <div className="flex items-center justify-between border-b border-line px-5 py-4 sm:px-7 max-md:px-3 max-md:py-2">
            <span className="font-display text-2xl font-semibold first-letter:uppercase text-ink max-md:text-base" data-testid="calendar-month-label">
              {mes.format("MMMM [de] YYYY")}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                data-testid="calendar-prev-month"
                aria-label="Mês anterior"
                onClick={() => setMes(mes.subtract(1, "month"))}
                className="flex h-9 w-9 items-center justify-center border border-line text-inkmid transition-colors hover:border-gold hover:text-gold"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                data-testid="calendar-next-month"
                aria-label="Próximo mês"
                onClick={() => setMes(mes.add(1, "month"))}
                className="flex h-9 w-9 items-center justify-center border border-line text-inkmid transition-colors hover:border-gold hover:text-gold"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 border-b border-linesoft">
            {semana.map((d, i) => (
              <span key={i} className="py-2 text-center font-mono text-[10px] uppercase tracking-widest text-inkmute">
                {d}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-7" data-testid="calendar-grid">
            {celulas.map((dia, i) => {
              if (dia === null) return <div key={`v-${i}`} className="h-14 border-b border-r border-linesoft sm:h-16 max-md:h-10" />;
              const data = mes.date(dia);
              const evs = doMes.filter((e) => e.dias.includes(data.format("YYYY-MM-DD")));
              const selecionado = diaSelecionado && data.isSame(diaSelecionado, "day");
              const hoje = data.isSame(dayjs(), "day");
              return (
                <button
                  key={dia}
                  type="button"
                  data-testid={`calendar-day-${dia}`}
                  onClick={() => setDiaSelecionado(selecionado ? null : data)}
                  className={`relative flex h-14 flex-col items-center justify-center border-b border-r border-linesoft font-sans text-sm sm:h-16 max-md:h-10 max-md:text-xs transition-colors sm:h-16 ${
                    selecionado
                      ? "bg-pine text-clara"
                      : evs.length
                        ? "text-ink hover:bg-surface"
                        : "text-inkmute hover:bg-surface"
                  }`}
                >
                  {dia}
                  {hoje && !selecionado && (
                    <span className="absolute top-1.5 h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
                  )}
                  {evs.length > 0 && (
                    <span className="absolute bottom-2 flex gap-0.5" aria-hidden="true">
                      {evs.slice(0, 3).map((e) => (
                        <span key={e.id} className="h-1 w-1 rounded-full bg-gold" />
                      ))}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6" data-testid="calendar-day-detail">
          {diaSelecionado ? (
            doDia.length ? (
              <ul className="space-y-3">
                {doDia.map((e) => (
                  <li key={e.id} className="border border-line bg-elevated p-5 max-md:p-3" data-testid="calendar-event-card">
                    <p className="eyebrow mb-2">{e.categoria === "Agenda" ? "Agenda" : e.categoria} · {e.hora} · {e.local}</p>
                    <p className="font-display text-xl font-semibold text-ink max-md:text-base">{e.titulo}</p>
                    {e.descricao && <p className="mt-1 whitespace-pre-line text-sm text-inkmid">{e.descricao}</p>}
                    <button
                      type="button"
                      data-testid={`event-ics-${e.id}`}
                      onClick={() => baixarIcs(e, `${site.nomeCurto} — ${site.localidade}`)}
                      className="mt-4 inline-flex items-center gap-2 border border-line px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-inkmid transition-colors hover:border-gold hover:text-gold"
                    >
                      <CalendarPlus size={14} aria-hidden="true" /> Adicionar ao calendário
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="border border-linesoft bg-surface px-5 py-6 text-center text-sm text-inkmid">
                Nenhum evento nesta data.
              </p>
            )
          ) : (
            <p className="border border-linesoft bg-surface px-5 py-6 text-center text-sm text-inkmid">
              Selecione um dia marcado com ponto dourado para ver os eventos.
            </p>
          )}
        </div>

        <div className="mt-10">
          <div className="mb-4 flex items-center justify-between gap-4">
            <h3 className="font-display text-2xl font-semibold text-ink">Próximos eventos</h3>
            <Button variant="ghost"
              type="button"
              data-testid="open-all-events"
              onClick={abrirAgenda}
              className="inline-flex h-auto rounded-none shrink-0 items-center gap-2 border border-line px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-inkmid transition-colors hover:bg-transparent hover:border-gold hover:text-gold"
            >
              <List size={14} aria-hidden="true" /> Abrir tudo
            </Button>
          </div>
          <ul className="divide-y divide-linesoft border-y border-linesoft">
            {proximos.length === 0 && (
              <li className="py-5 text-center text-sm text-inkmid" data-testid="upcoming-empty">
                {status === "carregando"
                  ? "Carregando a agenda oficial…"
                  : status === "erro"
                    ? "Não foi possível carregar a agenda oficial agora. Tente novamente em alguns minutos."
                    : "Nenhum evento futuro nesta categoria."}
              </li>
            )}
            {proximos.map((e) => <EventoResumo key={e.id} evento={e} />)}
          </ul>
        </div>
      </div>

      <ContentModal
        open={agendaAberta}
        onClose={() => setAgendaAberta(false)}
        titulo="Todos os eventos"
        eyebrow="Agenda da igreja"
        testid="all-events-modal"
      >
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <label className="min-w-0 flex-1">
            <span className="mb-2 block font-mono text-[10px] uppercase tracking-[0.14em] text-inkmute">Filtrar por mês</span>
            <select
              value={mesAgenda}
              onChange={(e) => {
                setMesAgenda(e.target.value);
                setPaginaAgenda(1);
              }}
              className="w-full border border-line bg-surface px-3 py-2.5 font-sans text-sm text-ink outline-none transition-colors focus:border-gold sm:max-w-xs"
              data-testid="all-events-month-filter"
            >
              <option value="todos">Todos os meses</option>
              {mesesAgenda.map((valor) => (
                <option key={valor} value={valor}>
                  {dayjs(`${valor}-01`).format("MMMM [de] YYYY")}
                </option>
              ))}
            </select>
          </label>
          <p className="pb-2 font-mono text-[11px] text-inkmute" data-testid="all-events-count">
            {eventosAgendaFiltrados.length} {eventosAgendaFiltrados.length === 1 ? "evento" : "eventos"}
          </p>
        </div>

        <div ref={scrollAgenda} data-lenis-prevent className="max-h-[46vh] overflow-y-auto overscroll-contain pr-1" data-testid="all-events-scroll">
          <ul className="divide-y divide-linesoft border-y border-linesoft">
            {eventosPaginaAgenda.length === 0 && (
              <li className="py-8 text-center text-sm text-inkmid" data-testid="all-events-empty">
                {status === "carregando" ? "Carregando a agenda oficial…" : status === "erro" ? "Não foi possível carregar a agenda oficial agora. Tente novamente em alguns minutos." : "Nenhum evento neste mês."}
              </li>
            )}
            {eventosPaginaAgenda.map((e) => <EventoResumo key={e.id} evento={e} modal />)}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-inkmute" data-testid="all-events-page-status">
            Página {paginaAgenda} de {totalPaginasAgenda}
          </p>
          <nav className="flex flex-wrap gap-2" aria-label="Páginas da agenda">
            {Array.from({ length: totalPaginasAgenda }, (_, i) => i + 1).map((pagina) => (
              <Button variant="ghost" size="icon"
                key={pagina}
                type="button"
                data-testid={`agenda-page-${pagina}`}
                aria-label={`Página ${pagina}`}
                aria-current={paginaAgenda === pagina ? "page" : undefined}
                onClick={() => setPaginaAgenda(pagina)}
                className={`flex h-9 w-9 rounded-none items-center justify-center border font-mono text-[11px] transition-colors ${
                  paginaAgenda === pagina
                    ? "border-gold bg-gold text-noite hover:bg-gold hover:text-noite"
                    : "border-line text-inkmid hover:bg-transparent hover:border-gold hover:text-gold"
                }`}
              >
                {pagina}
              </Button>
            ))}
          </nav>
        </div>
      </ContentModal>
    </>
  );
};
