import { useState } from "react";
import { CalendarDays, MapPin, Users } from "lucide-react";
import { usePageTitle } from "@/site/hooks/usePageTitle";
import { PageHero } from "@/site/components/PageHero";
import { Reveal } from "@/site/components/Reveal";
import { SectionHeading } from "@/site/components/SectionHeading";
import { WeeklySchedule } from "@/site/components/WeeklySchedule";
import { ContentModal } from "@/site/components/ContentModal";
import { site, imagens } from "@/site/data/site";

export default function Programacoes() {
  usePageTitle(
    "Programações — IP Central de Vilar dos Teles",
    "Programações fixas da igreja: Culto Matutino, Escola Bíblica Dominical, Culto Vespertino, Culto da Família e PGs."
  );
  const [ativo, setAtivo] = useState(null);

  return (
    <>
      <PageHero
        img={imagens.cultoVigilia}
        eyebrow="Programações"
        titulo={["Semana a semana,", "reunidos", "na Palavra."]}
        desc="Os eventos fixos da vida da igreja: Café com Deus na feira, cultos de domingo, Escola Bíblica Dominical, Culto da Família e Pequenos Grupos (PGs)."
      />

      <section className="py-20 sm:py-28" data-testid="programacoes-semanal">
        <div className="container-x grid grid-cols-1 gap-12 md:grid-cols-12 lg:gap-16">
          <Reveal className="md:col-span-5">
            <p className="eyebrow mb-4 flex items-center gap-2">
              <CalendarDays size={14} aria-hidden="true" /> Semana
            </p>
            <h2 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
              Cultos e atividades fixas.
            </h2>
            <span className="mt-6 block h-px w-16 bg-gold" aria-hidden="true" />
            <p className="mt-6 text-sm leading-relaxed text-inkmid">
              Clique em um item da programação para ver os detalhes.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-7">
            <WeeklySchedule onItemClick={setAtivo} />
          </Reveal>
        </div>
      </section>

      <section className="bg-surface py-20 sm:py-28" data-testid="programacoes-pgs">
        <div className="container-x">
          <SectionHeading
            eyebrow="Pequenos Grupos"
            titulo="PGs — a igreja nas casas."
            desc="Os Pequenos Grupos se reúnem nas casas durante a semana para comunhão, estudo e oração. Fale com a igreja para encontrar o PG mais perto de você."
          />
          <Reveal delay={0.1}>
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="border border-line bg-elevated p-7">
                <Users size={22} strokeWidth={1.5} className="text-gold" aria-hidden="true" />
                <h3 className="mt-4 font-display text-xl font-semibold text-ink">Comunhão</h3>
                <p className="mt-2 text-sm leading-relaxed text-inkmid">
                  Pequenos grupos que se conhecem e cuidam uns dos outros.
                </p>
              </div>
              <div className="border border-line bg-elevated p-7">
                <CalendarDays size={22} strokeWidth={1.5} className="text-gold" aria-hidden="true" />
                <h3 className="mt-4 font-display text-xl font-semibold text-ink">Encontros semanais</h3>
                <p className="mt-2 text-sm leading-relaxed text-inkmid">
                  Dia, horário e endereço conforme cada PG — pergunte à secretaria.
                </p>
              </div>
              <div className="border border-line bg-elevated p-7">
                <MapPin size={22} strokeWidth={1.5} className="text-gold" aria-hidden="true" />
                <h3 className="mt-4 font-display text-xl font-semibold text-ink">Perto de você</h3>
                <p className="mt-2 text-sm leading-relaxed text-inkmid">
                  Grupos espalhados por Vilar dos Teles e região.
                </p>
              </div>
            </div>
            <div className="mt-10">
            </div>
          </Reveal>
        </div>
      </section>

      <ContentModal
        open={!!ativo}
        onClose={() => setAtivo(null)}
        titulo={ativo?.nome || ""}
        eyebrow={ativo ? `${ativo.dia} · ${ativo.hora}` : ""}
        testid="schedule-modal"
      >
        {ativo && (
          <div>
            <p className="font-sans text-base leading-relaxed text-inkmid">{ativo.descricao}</p>
            <div className="mt-7 grid grid-cols-2 gap-4">
              <div className="border-l-2 border-gold bg-surface p-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold">Dia</p>
                <p className="mt-1 font-sans text-sm font-semibold text-ink">{ativo.dia}</p>
              </div>
              <div className="border-l-2 border-gold bg-surface p-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold">Horário</p>
                <p className="mt-1 font-mono text-sm font-semibold text-ink">{ativo.hora}</p>
              </div>
              {ativo.local && (
                <div className="col-span-2 border-l-2 border-gold bg-surface p-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold">Local</p>
                  <p className="mt-1 font-sans text-sm font-semibold text-ink">{ativo.local}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </ContentModal>
    </>
  );
}
