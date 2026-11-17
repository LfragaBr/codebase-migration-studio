import { useState } from "react";
import {
  ArrowRight, Calendar, Camera, Flame, Heart, Music, Radio, Shield, Sprout, Users, Volume2,
} from "lucide-react";
import { usePageTitle } from "@/site/hooks/usePageTitle";
import { PageHero } from "@/site/components/PageHero";
import { Reveal } from "@/site/components/Reveal";
import { ProvisionalBadge } from "@/site/components/ProvisionalBadge";
import { WhatsAppButton } from "@/site/components/WhatsAppButton";
import { ContentModal } from "@/site/components/ContentModal";
import { imagens } from "@/site/data/site";
import { ministerios } from "@/site/data/ministerios";

const icones = {
  music: Music, camera: Camera, radio: Radio, volume: Volume2, calendar: Calendar,
  users: Users, flame: Flame, heart: Heart, shield: Shield, sprout: Sprout,
};

const Card = ({ item, onOpen, i }) => {
  const Icone = icones[item.icone] || Shield;
  return (
    <Reveal delay={(i % 3) * 0.08}>
      <button
        type="button"
        data-testid={`ministry-card-${item.slug}`}
        onClick={() => onOpen(item)}
        className="group flex h-full w-full flex-col border border-line bg-elevated p-7 text-left transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_20px_44px_-24px_rgba(27,59,43,0.4)]"
      >
        <div className="flex items-center justify-between">
          <Icone size={24} strokeWidth={1.5} className="text-gold" aria-hidden="true" />
          <span className="border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-inkmid">
            {item.categoria}
          </span>
        </div>
        <h2 className="mt-5 font-display text-2xl font-semibold text-ink transition-colors group-hover:text-gold">
          {item.nome}
        </h2>
        {item.tituloCompleto && (
          <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-inkmute">
            {item.tituloCompleto}
          </p>
        )}
        <p className="mt-3 flex-1 text-sm leading-relaxed text-inkmid">{item.descricaoCurta}</p>
        <span className="mt-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
          Detalhes <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </button>
    </Reveal>
  );
};

const Secao = ({ titulo, desc, itens, onOpen, testid }) => (
  <section className="py-16 sm:py-20" data-testid={testid}>
    <div className="container-x">
      <Reveal>
        <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">{titulo}</h2>
        {desc && <p className="mt-3 max-w-2xl text-base text-inkmid">{desc}</p>}
        <span className="mt-5 block h-px w-16 bg-gold" aria-hidden="true" />
      </Reveal>
      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {itens.map((m, i) => (
          <Card key={m.slug} item={m} onOpen={onOpen} i={i} />
        ))}
      </div>
    </div>
  </section>
);

export default function Ministerios() {
  usePageTitle(
    "Ministérios — IP Central de Vilar dos Teles",
    "Ministérios e sociedades internas da igreja: louvor, mídias, transmissão, som, eventos, coral, UCP, UPA, UMP, SAF e UPH."
  );
  const [ativo, setAtivo] = useState(null);

  return (
    <>
      <PageHero
        img={imagens.comunidade}
        eyebrow="Ministérios"
        titulo={["Cada membro,", "um servo."]}
        desc="Ministérios e sociedades internas — espaços de comunhão, discipulado e serviço para todas as fases da vida."
      />

      <Secao
        titulo="Ministérios"
        desc="Os ministérios servem a igreja nas suas frentes de trabalho."
        itens={ministerios}
        onOpen={setAtivo}
        testid="ministerios-lista"
      />

      <ContentModal
        open={!!ativo}
        onClose={() => setAtivo(null)}
        titulo={ativo?.nome || ""}
        eyebrow={ativo ? `${ativo.categoria} · ${ativo.tituloCompleto || ""}` : ""}
        testid="ministry-modal"
      >
        {ativo && (
          <div>
            <p className="font-sans text-base leading-relaxed text-inkmid">
              {ativo.descricaoCompleta}
            </p>
            <div className="mt-7 border-l-2 border-gold bg-surface p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">Reunião</p>
              <p className="mt-1.5 font-sans text-sm text-inkmid">{ativo.reuniao}</p>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <WhatsAppButton
                testid="ministry-modal-whatsapp"
                msg={`Olá! Tenho interesse em participar do ${ativo.nome} (${ativo.categoria}) da IP Central de Vilar dos Teles.`}
              >
                Tenho interesse <ArrowRight size={15} aria-hidden="true" />
              </WhatsAppButton>
              <ProvisionalBadge>horários em confirmação</ProvisionalBadge>
            </div>
          </div>
        )}
      </ContentModal>
    </>
  );
}
