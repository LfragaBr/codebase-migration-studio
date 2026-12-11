import { useState } from "react";
import { ArrowRight, HandHeart, Shirt, ShoppingBasket } from "lucide-react";
import { usePageTitle } from "@/site/hooks/usePageTitle";
import { PageHero } from "@/site/components/PageHero";
import { Reveal } from "@/site/components/Reveal";
import { SectionHeading } from "@/site/components/SectionHeading";
import { ContentModal } from "@/site/components/ContentModal";
import { MinistryPhotoCarousel } from "@/site/components/MinistryPhotoCarousel";
import { fotosProjetos } from "@/site/data/fotos-projetos";
import { imagens } from "@/site/data/site";
import { projetos, comoAjudar } from "@/site/data/acoes";

const icones = { basket: ShoppingBasket, hand: HandHeart, shirt: Shirt };

export default function AcoesSociais() {
  usePageTitle(
    "Ações Sociais — IP Central de Vilar dos Teles",
    "A diaconia em ação: Projeto Generosidade, Visita ao Abrigo de Idosos e Brechó — e como ajudar."
  );
  const [ativo, setAtivo] = useState(null);

  return (
    <>
      <PageHero
        img={imagens.voluntarios2}
        eyebrow="Ações Sociais"
        titulo={["O amor de Cristo", "de mãos dadas", "ao próximo."]}
        desc="A diaconia organiza o serviço prático da igreja em favor da comunidade de Vilar dos Teles."
      />

      <section className="bg-surface py-20 sm:py-28 max-md:py-8 max-md:py-8" data-testid="acoes-projetos">
        <div className="container-x">
          <SectionHeading
            eyebrow="Projetos"
            titulo="Frentes de serviço ao bairro."
            desc="Clique em um projeto para conhecer e descobrir como participar."
          />
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8 max-md:mt-5 max-md:grid-cols-2 max-md:gap-2.5">
            {projetos.map((p, i) => {
              const Icone = icones[p.icone] || HandHeart;
              return (
                <Reveal key={p.slug} delay={i * 0.1}>
                  <button
                    type="button"
                    data-testid={`projeto-card-${p.slug}`}
                    onClick={() => setAtivo(p)}
                    className="group flex h-full w-full flex-col border border-line bg-elevated p-8 text-left max-md:p-3 transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_20px_44px_-24px_rgba(27,59,43,0.4)]"
                  >
                    <div className="flex items-center justify-between">
                      <Icone size={26} strokeWidth={1.5} className="text-gold" aria-hidden="true" />
                      <span className="font-mono text-xs text-inkmute">0{i + 1}</span>
                    </div>
                    <h3 className="mt-6 font-display text-2xl font-semibold text-ink transition-colors group-hover:text-gold max-md:text-base">
                      {p.titulo}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-inkmid">{p.descricaoCurta}</p>
                    <span className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
                      Conhecer <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28" data-testid="acoes-como-ajudar">
        <div className="container-x">
          <SectionHeading eyebrow="Participe" titulo="Três formas de ajudar, hoje." />
          <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 max-md:mt-5 max-md:grid-cols-2 max-md:gap-3">
            {comoAjudar.map((c, i) => (
              <Reveal key={c.numero} delay={i * 0.1}>
                <div className="border-t-2 border-gold pt-6" data-testid={`ajudar-step-${i}`}>
                  <span className="font-mono text-sm text-gold">{c.numero}</span>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-ink max-md:text-base">{c.titulo}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-inkmid max-md:text-xs">{c.texto}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <div className="mt-14 flex flex-wrap items-center gap-4">
              <span className="text-sm text-inkmid">
                A Junta Diaconal responderá pelo canal oficial da igreja.
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <ContentModal
        open={!!ativo}
        onClose={() => setAtivo(null)}
        titulo={ativo?.titulo || ""}
        eyebrow="Ação Social · Diaconia"
        testid="projeto-modal"
      >
        {ativo && (
          <div>
            <p className="font-sans text-base leading-relaxed text-inkmid">
              {ativo.descricaoCompleta}
            </p>
            <MinistryPhotoCarousel key={ativo.slug} fotos={fotosProjetos[ativo.slug] || []} nome={ativo.titulo} testid="project-photo" />
            <div className="mt-7 border-l-2 border-gold bg-surface p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
                Como participar
              </p>
              <p className="mt-1.5 font-sans text-sm text-inkmid">{ativo.comoParticipar}</p>
            </div>
            <div className="mt-7">
            </div>
          </div>
        )}
      </ContentModal>
    </>
  );
}
