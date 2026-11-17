import { usePageTitle } from "@/site/hooks/usePageTitle";
import { PageHero } from "@/site/components/PageHero";
import { Reveal } from "@/site/components/Reveal";
import { SectionHeading } from "@/site/components/SectionHeading";
import { EventsCalendar } from "@/site/components/EventsCalendar";
import { imagens } from "@/site/data/site";

export default function Eventos() {
  usePageTitle(
    "Eventos — IP Central de Vilar dos Teles",
    "Calendário de eventos da igreja: conferências, cultos especiais, ações sociais e encontros dos ministérios."
  );

  return (
    <>
      <PageHero
        img={imagens.comunhao}
        eyebrow="Eventos"
        titulo={["Datas marcantes", "da vida", "da igreja."]}
        desc="Conferências, cultos especiais, ações sociais e encontros — filtre por categoria e selecione um dia no calendário."
      />

      <section className="py-20 sm:py-28" data-testid="eventos-calendario">
        <div className="container-x">
          <SectionHeading
            eyebrow="Calendário"
            titulo="Eventos e datas especiais."
            desc="Selecione um dia marcado com ponto dourado para ver os detalhes do evento."
          />
          <Reveal delay={0.1}>
            <div className="mt-14">
              <EventsCalendar />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
