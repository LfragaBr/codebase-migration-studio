import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { usePageTitle } from "@/site/hooks/usePageTitle";
import { PageHero } from "@/site/components/PageHero";
import { Reveal } from "@/site/components/Reveal";
import { ProvisionalBadge } from "@/site/components/ProvisionalBadge";
import { WhatsAppButton } from "@/site/components/WhatsAppButton";
import { ContentModal } from "@/site/components/ContentModal";
import { imagens } from "@/site/data/site";
import { sociedades } from "@/site/data/ministerios";
import sociedadeUcp from "@/assets/sociedade-ucp.png.asset.json";
import sociedadeUpa from "@/assets/sociedade-upa.png.asset.json";
import sociedadeUmp from "@/assets/sociedade-ump.png.asset.json";
import sociedadeSaf from "@/assets/sociedade-saf.png.asset.json";
import sociedadeUph from "@/assets/sociedade-uph.png.asset.json";

const logos = {
  ucp: sociedadeUcp, upa: sociedadeUpa, ump: sociedadeUmp,
  saf: sociedadeSaf, uph: sociedadeUph,
};

const Card = ({ item, onOpen, i }) => {
  const logo = logos[item.slug];
  return (
    <Reveal delay={(i % 3) * 0.08}>
      <button
        type="button"
        data-testid={`sociedade-card-${item.slug}`}
        onClick={() => onOpen(item)}
        className="group flex h-full w-full flex-col border border-line bg-elevated p-7 text-left transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_20px_44px_-24px_rgba(27,59,43,0.4)]"
      >
        <div className="flex items-center justify-between gap-4">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center border border-gold/40 p-1 transition-colors group-hover:border-gold">
            <img
              src={logo.url}
              alt={`Símbolo da ${item.nome}`}
              loading="lazy"
              className="h-full w-full object-contain"
            />
          </span>
          <span className="border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-inkmid">
            Sociedade Interna
          </span>
        </div>
        <h2 className="mt-5 font-display text-2xl font-semibold text-ink transition-colors group-hover:text-gold">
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
        <p className="mt-3 flex-1 text-sm leading-relaxed text-inkmid">{item.descricaoCurta}</p>
        <span className="mt-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
          Detalhes <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </button>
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

      <section className="py-16 sm:py-20" data-testid="sociedades-lista">
        <div className="container-x">
          <Reveal>
            <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">Sociedades Internas</h2>
            <p className="mt-3 max-w-2xl text-base text-inkmid">
              Clique em uma sociedade para conhecer e descobrir como participar.
            </p>
            <span className="mt-5 block h-px w-16 bg-gold" aria-hidden="true" />
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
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
            <p className="font-sans text-base leading-relaxed text-inkmid">
              {ativo.descricaoCompleta}
            </p>
            <div className="mt-7 border-l-2 border-gold bg-surface p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">Reunião</p>
              <p className="mt-1.5 font-sans text-sm text-inkmid">{ativo.reuniao}</p>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <WhatsAppButton
                testid="sociedade-modal-whatsapp"
                msg={`Olá! Tenho interesse em participar da ${ativo.nome} (${ativo.tituloCompleto}) da IP Central de Vilar dos Teles.`}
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
