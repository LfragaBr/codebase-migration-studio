import { CalendarDays, Clock, MessageCircle, Users, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePageTitle } from "@/site/hooks/usePageTitle";
import { PageHero } from "@/site/components/PageHero";
import { Reveal } from "@/site/components/Reveal";
import { SectionHeading } from "@/site/components/SectionHeading";
import { ScheduleDayCards } from "@/site/components/ScheduleDayCards";
import { EventsCalendar } from "@/site/components/EventsCalendar";
import { imagens } from "@/site/data/site";
import { pequenosGrupos } from "@/site/data/pequenos-grupos";

export default function Programacoes() {
  usePageTitle(
    "Programações — IP Central de Vilar dos Teles",
    "Programações da igreja: cultos, Café com Deus, Escola Bíblica Dominical, calendário de eventos e Pequenos Grupos.",
  );

  return (
    <>
      <PageHero
        img={imagens.cultoVigilia}
        eyebrow="Programações"
        titulo={["Semana a semana,", "reunidos", "na Palavra."]}
        desc="Os eventos fixos da vida da igreja: Café com Deus na feira, cultos de domingo, Escola Bíblica Dominical, Culto da Família e Pequenos Grupos (PGs)."
      />

      <section className="py-20 sm:py-28 max-md:py-8" data-testid="programacoes-semanal">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow mb-4 flex items-center gap-2">
              <CalendarDays size={14} aria-hidden="true" /> Semana
            </p>
            <h2 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl max-md:text-xl">
              Cultos e atividades fixas.
            </h2>
            <span className="mt-6 block h-px w-16 bg-gold" aria-hidden="true" />
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-inkmid max-md:mt-3 max-md:text-xs">
              Um cartão para cada dia, com horário, nome e local de cada encontro já à vista.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <ScheduleDayCards className="mt-10" />
          </Reveal>
        </div>
      </section>

      <section id="eventos" className="scroll-mt-24 py-20 sm:py-28" data-testid="eventos-calendario">
        <div className="container-x">
          <SectionHeading
            eyebrow="Calendário"
            titulo="Eventos e datas especiais."
            desc="Selecione um dia marcado com ponto dourado para ver os detalhes do evento."
          />
          <Reveal delay={0.1}>
            <div className="mt-14 max-md:mt-6">
              <EventsCalendar />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-surface py-20 sm:py-28" data-testid="programacoes-pgs">
        <div className="container-x">
          <SectionHeading
            eyebrow="Pequenos Grupos"
            titulo="PGs — comunhão e oração."
            desc="Encontros dos Pequenos Grupos para comunhão, estudo e oração."
          />
          <Reveal delay={0.1}>
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 max-md:mt-5 max-md:grid-cols-2 max-md:gap-2.5">
              {pequenosGrupos.map((grupo) => (
                <article
                  key={grupo.id}
                  className="rounded-lg border border-line bg-elevated p-7 max-md:p-3"
                  data-testid={`pg-${grupo.id}`}
                >
                  <Users size={22} strokeWidth={1.5} className="text-gold" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-2xl font-semibold text-ink max-md:text-base">{grupo.nome}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-inkmid">Sociedade Interna · {grupo.sociedade}</p>
                  <dl className="mt-6 space-y-3 text-sm text-inkmid max-md:mt-3 max-md:space-y-2 max-md:text-xs">
                    <div className="flex items-center gap-3">
                      <CalendarDays size={16} className="shrink-0 text-gold" aria-hidden="true" />
                      <dt className="sr-only">Frequência</dt>
                      <dd>{grupo.frequencia}</dd>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock size={16} className="shrink-0 text-gold" aria-hidden="true" />
                      <dt className="sr-only">Horário</dt>
                      <dd>{grupo.hora}</dd>
                    </div>
                    <div className="flex items-center gap-3">
                      <Video size={16} className="shrink-0 text-gold" aria-hidden="true" />
                      <dt className="sr-only">Local</dt>
                      <dd>
                        {grupo.formato} · {grupo.plataforma}
                      </dd>
                    </div>
                  </dl>
                  <div className="mt-6 border-t border-line pt-4">
                    {grupo.whatsappUrl ? (
                      <Button asChild variant="link" size="sm" className="px-0 text-gold">
                        <a href={grupo.whatsappUrl} target="_blank" rel="noopener noreferrer">
                          <MessageCircle aria-hidden="true" /> Participe
                        </a>
                      </Button>
                    ) : (
                      <Button
                        variant="link"
                        size="sm"
                        className="px-0 text-gold"
                        disabled
                        title="WhatsApp do PG em confirmação"
                      >
                        <MessageCircle aria-hidden="true" /> Participe
                      </Button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
