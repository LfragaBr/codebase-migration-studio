import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { usePageTitle } from "@/site/hooks/usePageTitle";
import { PageHero } from "@/site/components/PageHero";
import { Reveal } from "@/site/components/Reveal";
import { ProvisionalBadge } from "@/site/components/ProvisionalBadge";
import { ContentModal } from "@/site/components/ContentModal";
import { SocietyInviteVideo } from "@/site/components/SocietyInviteVideo";
import { imagens } from "@/site/data/site";
import { sociedades } from "@/site/data/ministerios";
import { SocietyEmblem } from "@/site/components/SocietyEmblem";
import { Button } from "@/components/ui/button";

const Card = ({ item, onOpen, i }) => {
  return (
    <Reveal delay={(i % 3) * 0.08}>
      <Button
        variant="ghost"
        type="button"
        data-testid={`sociedade-card-${item.slug}`}
        onClick={() => onOpen(item)}
        className="group flex h-full w-full flex-col items-stretch gap-0 whitespace-normal rounded-none border border-line bg-elevated p-5 text-left transition-all duration-300 max-md:p-3 hover:-translate-y-1 hover:border-gold/60 hover:bg-elevated sm:p-7 [&_svg]:size-full"
      >
        <div className="flex items-center justify-between gap-4">
          <span className="flex h-16 w-16 shrink-0 items-center justify-center border border-gold/40 p-1 transition-colors group-hover:border-gold sm:h-20 sm:w-20">
            <SocietyEmblem slug={item.slug} name={item.tituloCompleto} />
          </span>
          <span className="border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-inkmid">
            Sociedade Interna
          </span>
        </div>
        <h2 className="mt-4 font-display text-xl font-semibold text-ink transition-colors group-hover:text-gold sm:mt-5 sm:text-2xl max-md:mt-2 max-md:text-base">
          {item.nome}
        </h2>
        <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-inkmute">
          {item.tituloCompleto}
        </p>
        {item.faixaEtaria && (
          <p className="mt-2 inline-block border border-gold/30 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-gold">
            {item.faixaEtaria}
          </p>
        )}
        <p className="mt-3 flex-1 text-sm leading-relaxed text-inkmid max-md:text-xs">{item.descricaoCurta}</p>
        <span className="mt-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
          Detalhes <ArrowRight size={13} className="!size-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </Button>
    </Reveal>
  );
};

export default function Sociedades() {
  usePageTitle(
    "Sociedades Internas — IP Central de Vilar dos Teles",
    "Sociedades internas da igreja: UCP (crianças), UPA (adolescentes), UMP (mocidade), SAF (mulheres) e UPH (homens)."
  );
  const [ativo, setAtivo] = useState(null);

  return (
    <>
      <PageHero
        img={imagens.comunhao}
        eyebrow="Sociedades Internas"
        titulo={["A igreja reunida", "por faixas de vida."]}
        desc="As sociedades internas reúnem a igreja por gerações: crianças, adolescentes, jovens, mulheres e homens."
      />

      <section className="py-10 sm:py-16 lg:py-20 max-md:py-7" data-testid="sociedades-lista">
        <div className="container-x">
          <Reveal>
            <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl sm:text-4xl">Sociedades Internas</h2>
            <p className="mt-2 max-w-2xl text-sm text-inkmid sm:mt-3 sm:text-base">
              Clique em uma sociedade para conhecer e descobrir como participar.
            </p>
            <span className="mt-4 block h-px w-16 bg-gold sm:mt-5" aria-hidden="true" />
          </Reveal>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-12 sm:gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8 max-md:grid-cols-2 max-md:mt-5 max-md:gap-2.5">
            {sociedades.map((m, i) => (
              <Card key={m.slug} item={m} onOpen={setAtivo} i={i} />
            ))}
          </div>
        </div>
      </section>

      <ContentModal
        open={!!ativo}
        onClose={() => setAtivo(null)}
        titulo={ativo?.nome || ""}
        eyebrow={ativo ? `Sociedade Interna · ${ativo.tituloCompleto} · ${ativo.faixaEtaria}` : ""}
        testid="sociedade-modal"
      >
        {ativo && (
          <div>
            <p className="font-sans text-base leading-relaxed text-inkmid max-md:text-sm">
              {ativo.descricaoCompleta}
            </p>
            <SocietyInviteVideo nome={ativo.nome} />
            <div className="mt-7 border-l-2 border-gold bg-surface p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">Reunião</p>
              <p className="mt-1.5 font-sans text-sm text-inkmid">{ativo.reuniao}</p>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <ProvisionalBadge>horários em confirmação</ProvisionalBadge>
            </div>
          </div>
        )}
      </ContentModal>
    </>
  );
}
