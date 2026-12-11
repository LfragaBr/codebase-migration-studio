import { useState } from "react";
import { Link } from "@/site/router";
import { ArrowRight, Camera, Landmark, ScrollText } from "lucide-react";
import { usePageTitle } from "@/site/hooks/usePageTitle";
import { PageHero } from "@/site/components/PageHero";
import { Reveal } from "@/site/components/Reveal";
import { SectionHeading } from "@/site/components/SectionHeading";
import { ProvisionalBadge } from "@/site/components/ProvisionalBadge";
import { imagens } from "@/site/data/site";
import { historiaDenominacao, linhaDoTempo, lideranca, missao } from "@/site/data/historia";
import { DoutrinaSection } from "@/site/components/DoutrinaSection";
import { denominacaoInfo } from "@/site/data/fe";

function LiderancaImagem({ src, alt, legenda }) {
  const [carregada, setCarregada] = useState(false);

  return (
    <div
      className={`relative my-4 aspect-[4/3] w-full overflow-hidden rounded-lg bg-noite/80 ${
        carregada ? "border border-line" : "border border-dashed border-gold/40 bg-pine/50"
      }`}
    >
      {!carregada && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center">
          <Camera size={25} strokeWidth={1.4} className="text-gold" aria-hidden="true" />
          <span className="font-mono text-[10px] uppercase tracking-wider text-gold/80">
            {legenda}
          </span>
        </div>
      )}
      {src && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={() => setCarregada(true)}
          onError={() => setCarregada(false)}
          className={`absolute inset-0 h-full w-full object-cover object-top transition-all duration-500 group-hover:scale-105 ${
            carregada ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
}

export default function QuemSomos() {
  usePageTitle(
    "Quem Somos — IP Central de Vilar dos Teles",
    "História da IP Central de Vilar dos Teles, a denominação presbiteriana, liderança, doutrina reformada, missão e valores."
  );

  return (
    <>
      <PageHero
        img={imagens.interior}
        eyebrow="Quem Somos"
        titulo={["Uma comunidade", "presbiteriana na", "Baixada Fluminense."]}
        desc="Conheça nossa história, a denominação da qual fazemos parte e as pessoas que servem à igreja."
      />

      {/* História + denominação */}
      <section className="py-12 sm:py-20 lg:py-28 max-md:py-8" data-testid="quem-somos-historia">
        <div className="container-x grid grid-cols-1 gap-8 md:grid-cols-12 sm:gap-12 lg:gap-16 max-md:gap-4">
          <Reveal className="md:col-span-5">
            <p className="eyebrow mb-3 sm:mb-4">Nossa história</p>
            <h2 className="font-display text-2xl font-semibold leading-tight text-ink sm:text-3xl sm:text-4xl max-md:text-xl">
              Uma igreja local com raízes profundas.
            </h2>
            <span className="mt-4 block h-px w-16 bg-gold sm:mt-6" aria-hidden="true" />
          </Reveal>
          <div className="space-y-6 md:col-span-7 max-md:space-y-3">
            <Reveal delay={0.1}>
              <p className="font-sans text-base leading-relaxed text-inkmid sm:text-lg max-md:text-sm">
                {historiaDenominacao.texto}
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="font-sans text-base leading-relaxed text-inkmid">
                A história específica da nossa igreja local — fundação, templo, marcos e nomes — está
                sendo levantada junto à liderança e será publicada em breve, com fidelidade aos fatos.
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="border-l-2 border-gold bg-surface p-6 max-md:p-3" data-testid="denominacao-fatos">
                <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                  <Landmark size={14} aria-hidden="true" /> {denominacaoInfo.titulo}
                </p>
                <ul className="mt-4 space-y-3">
                  {denominacaoInfo.fatos.map((f) => (
                    <li key={f.titulo} className="font-sans text-sm leading-relaxed text-inkmid">
                      <span className="font-semibold text-ink">{f.titulo}: </span>
                      {f.texto}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs italic text-inkmute">{denominacaoInfo.nota}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Linha do tempo */}
      <section className="bg-surface py-12 sm:py-20 lg:py-28 max-md:py-8" data-testid="quem-somos-timeline">
        <div className="container-x">
          <SectionHeading eyebrow="Linha do tempo" titulo="Marcos da nossa caminhada." />
          <div className="mt-8 space-y-0 border-l border-line pl-6 sm:mt-14 sm:pl-12">
            {linhaDoTempo.map((m, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="relative pb-8 last:pb-0 sm:pb-12" data-testid={`timeline-item-${i}`}>
                  <span className="absolute -left-[1.65rem] top-1.5 h-3 w-3 border-2 border-gold bg-paper sm:-left-[3.4rem]" aria-hidden="true" />
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-sm font-semibold text-gold">{m.ano}</span>
                    {m.provisorio && <ProvisionalBadge />}
                  </div>
                  <h3 className="mt-2 font-display text-xl font-semibold text-ink sm:text-2xl">{m.titulo}</h3>
                  <p className="mt-2 max-w-2xl font-sans text-sm leading-relaxed text-inkmid sm:text-base">
                    {m.texto}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Liderança */}
      <section className="py-12 sm:py-20 lg:py-28" data-testid="quem-somos-lideranca">
        <div className="container-x">
          <SectionHeading
            eyebrow="Liderança"
            titulo="Servos chamados para cuidar do rebanho."
            desc={lideranca.nota}
          />
          <div className="mt-8 grid grid-cols-1 items-stretch gap-4 sm:mt-14 sm:gap-6 md:grid-cols-3 lg:gap-8 max-md:grid-cols-2 max-md:mt-5 max-md:gap-2.5">
            {lideranca.cargos.map((c, i) => (
              <Reveal key={c.cargo} delay={i * 0.1}>
                <div className="group h-full border border-line bg-elevated p-5 sm:p-8 max-md:p-3" data-testid={`lideranca-card-${i}`}>
                  <ScrollText size={22} strokeWidth={1.5} className="text-gold sm:!h-6 sm:!w-6" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-xl font-semibold text-ink sm:mt-6 sm:text-2xl max-md:mt-2 max-md:text-base">{c.cargo}</h3>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-inkmute">{c.nome}</p>
                  <LiderancaImagem src={c.imagemUrl} alt={c.imagemAlt} legenda={c.imagemLegenda} />
                  <p className="mt-3 text-sm leading-relaxed text-inkmid sm:mt-4">{c.descricao}</p>
                  {c.provisorio && (
                    <div className="mt-4 sm:mt-5">
                      <ProvisionalBadge>nomes em confirmação</ProvisionalBadge>
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <DoutrinaSection />

      {/* Missão e valores */}
      <section className="bg-surface py-12 sm:py-20 lg:py-28" data-testid="quem-somos-missao">
        <div className="container-x">
          <div className="mx-auto max-w-4xl text-center">
            <Reveal>
              <p className="eyebrow mb-4 sm:mb-6">Minuta para revisão da liderança</p>
              <blockquote className="font-display text-2xl italic leading-snug text-ink sm:text-3xl sm:text-4xl">
                “{missao.declaracao}”
              </blockquote>
            </Reveal>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden border border-line bg-line sm:mt-16 sm:grid-cols-2 lg:grid-cols-4 max-md:mt-5">
            {missao.valores.map((v, i) => (
              <Reveal key={v.titulo} delay={i * 0.08} className="bg-elevated">
                <div className="h-full p-4 sm:p-8 max-md:p-3" data-testid={`valor-card-${i}`}>
                  <span className="font-mono text-xs text-gold">0{i + 1}</span>
                  <h3 className="mt-2 font-display text-base font-semibold text-ink sm:mt-4 sm:text-xl">{v.titulo}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-inkmid sm:mt-2 sm:text-sm">{v.texto}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 sm:py-20 lg:py-28">
        <div className="container-x flex flex-col items-center gap-6 text-center sm:gap-8">
          <Reveal>
            <h2 className="max-w-2xl font-display text-2xl font-medium text-ink sm:text-3xl sm:text-4xl">
              História se faz junto. Venha escrever a próxima página conosco.
            </h2>
            <div className="mt-6 flex flex-wrap justify-center gap-3 sm:mt-8 sm:gap-4">
              <Link to="/quero-visitar" data-testid="quem-somos-cta-visite" className="btn-primary">
                Quero Visitar <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
