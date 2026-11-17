import { useState } from "react";
import { ArrowRight, HandHeart, Shirt, ShoppingBasket } from "lucide-react";
import { usePageTitle } from "@/site/hooks/usePageTitle";
import { PageHero } from "@/site/components/PageHero";
import { Reveal } from "@/site/components/Reveal";
import { SectionHeading } from "@/site/components/SectionHeading";
import { WhatsAppButton } from "@/site/components/WhatsAppButton";
import { ContentModal } from "@/site/components/ContentModal";
import { imagens } from "@/site/data/site";
import { diaconiaIntro, projetos, comoAjudar } from "@/site/data/acoes";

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

      <section className="py-20 sm:py-28" data-testid="acoes-intro">
        <div className="container-x grid grid-cols-1 gap-12 md:grid-cols-12 lg:gap-16">
          <Reveal className="md:col-span-5">
            <p className="eyebrow mb-4">Diaconia</p>
            <h2 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
              {diaconiaIntro.titulo}
            </h2>
            <span className="mt-6 block h-px w-16 bg-gold" aria-hidden="true" />
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-7">
            <p className="font-sans text-base leading-relaxed text-inkmid sm:text-lg">
              {diaconiaIntro.texto}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-surface py-20 sm:py-28" data-testid="acoes-projetos">
        <div className="container-x">
          <SectionHeading
            eyebrow="Projetos"
            titulo="Frentes de serviço ao bairro."
            desc="Clique em um projeto para conhecer e descobrir como participar."
          />
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
            {projetos.map((p, i) => {
              const Icone = icones[p.icone] || HandHeart;
              return (
                <Reveal key={p.slug} delay={i * 0.1}>
                  <button
                    type="button"
                    data-testid={`projeto-card-${p.slug}`}
                    onClick={() => setAtivo(p)}
                    className="group flex h-full w-full flex-col border border-line bg-elevated p-8 text-left transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_20px_44px_-24px_rgba(27,59,43,0.4)]"
                  >
                    <div className="flex items-center justify-between">
                      <Icone size={26} strokeWidth={1.5} className="text-gold" aria-hidden="true" />
                      <span className="font-mono text-xs text-inkmute">0{i + 1}</span>
                    </div>
                    <h3 className="mt-6 font-display text-2xl font-semibold text-ink transition-colors group-hover:text-gold">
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
          <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3">
            {comoAjudar.map((c, i) => (
              <Reveal key={c.numero} delay={i * 0.1}>
                <div className="border-t-2 border-gold pt-6" data-testid={`ajudar-step-${i}`}>
                  <span className="font-mono text-sm text-gold">{c.numero}</span>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-ink">{c.titulo}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-inkmid">{c.texto}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <div className="mt-14 flex flex-wrap items-center gap-4">
              <WhatsAppButton
                testid="acoes-cta-whatsapp"
                msg="Olá! Quero ser voluntário(a) nas ações sociais da IP Central de Vilar dos Teles."
              >
                Quero ser voluntário(a) <ArrowRight size={16} aria-hidden="true" />
              </WhatsAppButton>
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
            <div className="mt-7 border-l-2 border-gold bg-surface p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
                Como participar
              </p>
              <p className="mt-1.5 font-sans text-sm text-inkmid">{ativo.comoParticipar}</p>
            </div>
            <div className="mt-7">
              <WhatsAppButton
                testid="projeto-modal-whatsapp"
                msg={`Olá! Quero participar do projeto "${ativo.titulo}" da IP Central de Vilar dos Teles.`}
              >
                Quero participar <ArrowRight size={15} aria-hidden="true" />
              </WhatsAppButton>
            </div>
          </div>
        )}
      </ContentModal>
    </>
  );
}
