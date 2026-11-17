import { ArrowRight, BookOpen } from "lucide-react";
import { usePageTitle } from "@/site/hooks/usePageTitle";
import { PageHero } from "@/site/components/PageHero";
import { Reveal } from "@/site/components/Reveal";
import { SectionHeading } from "@/site/components/SectionHeading";
import { FAQAccordion } from "@/site/components/FAQAccordion";
import { WhatsAppButton } from "@/site/components/WhatsAppButton";
import { imagens } from "@/site/data/site";
import { solas, padroes, materiais } from "@/site/data/fe";

export default function NossaFe() {
  usePageTitle(
    "Nossa Doutrina Reformada — IP Central de Vilar dos Teles",
    "A doutrina reformada em cinco afirmações (5 Solas), a Confissão de Westminster, os Catecismos e os credos ecumênicos."
  );

  return (
    <>
      <PageHero
        img={imagens.escritura}
        eyebrow="Nossa Doutrina Reformada"
        titulo={["A fé entregue", "aos santos."]}
        desc="Somos uma igreja da tradição reformada: a Escritura como fundamento, a graça como esperança e a glória de Deus como fim."
      />

      {/* 5 Solas */}
      <section className="py-20 sm:py-28" data-testid="nossa-fe-solas">
        <div className="container-x">
          <SectionHeading
            eyebrow="As Cinco Solas"
            titulo="Cinco afirmações que resumem o coração reformado."
            desc="Textos resumidos, preparados para revisão teológica da liderança antes da versão final."
          />
          <div className="mt-14 border-t border-line">
            {solas.map((s, i) => (
              <Reveal key={s.latim} delay={i * 0.06}>
                <div className="group grid grid-cols-1 gap-6 border-b border-line py-10 transition-colors md:grid-cols-12 md:gap-8" data-testid={`sola-${s.numero}`}>
                  <span className="font-mono text-sm text-gold md:col-span-1">{s.numero}</span>
                  <div className="md:col-span-4">
                    <h3 className="font-display text-3xl font-semibold italic text-ink transition-colors duration-300 group-hover:text-gold">
                      {s.latim}
                    </h3>
                    <p className="mt-1 font-sans text-sm font-semibold text-inkmid">{s.titulo}</p>
                  </div>
                  <div className="md:col-span-6">
                    <p className="font-sans text-sm leading-relaxed text-inkmid sm:text-base">{s.texto}</p>
                    <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-gold">
                      {s.referencia}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Padrões confessionais */}
      <section className="bg-surface py-20 sm:py-28" data-testid="nossa-fe-padroes">
        <div className="container-x grid grid-cols-1 gap-12 md:grid-cols-12 lg:gap-16">
          <Reveal className="md:col-span-5">
            <p className="eyebrow mb-4">Padrões confessionais</p>
            <h2 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
              O que a igreja presbiteriana subscreve.
            </h2>
            <p className="mt-5 font-sans text-base leading-relaxed text-inkmid">
              Os padrões históricos que organizam o ensino da nossa denominação — clique para
              conhecer cada um.
            </p>
            <span className="mt-6 block h-px w-16 bg-gold" aria-hidden="true" />
          </Reveal>
          <div className="md:col-span-7">
            <FAQAccordion
              itens={padroes.map((p) => ({
                pergunta: p.titulo,
                resposta: `${p.texto} — ${p.origem}.`,
              }))}
            />
          </div>
        </div>
      </section>

      {/* Materiais — estado honesto */}
      <section className="py-20 sm:py-28" data-testid="nossa-fe-materiais">
        <div className="container-x">
          <SectionHeading eyebrow="Materiais de estudo" titulo="Documentos e guias." />
          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-col items-center gap-4 border border-dashed border-line bg-elevated px-8 py-14 text-center">
              <span className="flex h-14 w-14 items-center justify-center border border-gold/40 text-gold">
                <BookOpen size={24} aria-hidden="true" />
              </span>
              <p className="font-display text-2xl font-semibold text-ink">
                Materiais em preparação
              </p>
              <p className="max-w-md text-sm leading-relaxed text-inkmid">
                Nenhum documento foi publicado ainda. Guia de estudos, confissões em PDF e artigos
                serão disponibilizados após a aprovação da liderança.
              </p>
              <a
                href="https://www.ipb.org.br"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="nossa-fe-link-ipb"
                className="btn-ghost !px-5 !py-2.5 text-[13px]"
              >
                Site oficial da IPB <ArrowRight size={14} aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-pine py-20 text-center sm:py-28" data-testid="nossa-fe-cta">
        <div className="container-x">
          <Reveal>
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-medium text-clara sm:text-4xl">
              Tem dúvidas sobre a fé reformada? Converse conosco.
            </h2>
            <div className="mt-8">
              <WhatsAppButton
                variant="gold"
                testid="nossa-fe-cta-whatsapp"
                msg="Olá! Tenho dúvidas sobre a fé reformada e gostaria de conversar."
              >
                Enviar minha pergunta
              </WhatsAppButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
