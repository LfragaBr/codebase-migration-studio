import { Link } from "@/site/router";
import { ArrowRight, Baby, Car, DoorOpen, MapPin, Play, Sparkles } from "lucide-react";
import { usePageTitle } from "@/site/hooks/usePageTitle";
import { PageHero } from "@/site/components/PageHero";
import { Reveal } from "@/site/components/Reveal";
import { SectionHeading } from "@/site/components/SectionHeading";
import { FAQAccordion } from "@/site/components/FAQAccordion";
import { site, imagens } from "@/site/data/site";
import { faqs } from "@/site/data/faq";
import { EnderecoSection } from "@/site/components/EnderecoSection";

const roteiro = [
  {
    icone: DoorOpen,
    titulo: "Chegando",
    texto:
      "Nossa equipe de recepção o aguardará na porta, com simpatia e discrição.",
  },
  {
    icone: Sparkles,
    titulo: "No culto",
    texto:
      "Leitura bíblica, pregação, oração e hinos. Você acompanha sem ser chamado à frente nem apresentado a ninguém sem querer.",
  },
  {
    icone: Baby,
    titulo: "Com crianças",
    texto:
      "No início da proclamação da Palavra, as crianças de até 12 anos são chamadas ao púlpito para fazer uma oração e, em seguida, seguir para o culto infantil.",
  },
  {
    icone: Car,
    titulo: "Depois do culto",
    texto:
      "Fique para um café: queremos conhecê-lo sem pressa. Se preferir ir embora, também não haverá constrangimento algum.",
  },
];

export default function VisiteNos() {
  usePageTitle(
    "Visite-nos — IP Central de Vilar dos Teles",
    "Tudo o que você precisa saber para o seu primeiro culto: o que esperar, horários, endereço, mapa e perguntas frequentes."
  );

  return (
    <>
      <PageHero
        img={imagens.hero}
        eyebrow="Visite-nos"
        titulo={["Será uma honra", "recebê-lo", "neste domingo."]}
        desc="Um roteiro honesto do seu primeiro culto — sem surpresas e sem constrangimentos."
      />

      <section className="py-12 sm:py-20 lg:py-28" data-testid="visite-roteiro">
        <div className="container-x">
          <SectionHeading
            eyebrow="O que esperar"
            titulo="Do portão ao café: seu primeiro domingo."
          />
          <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden border border-line bg-line sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
            {roteiro.map((r, i) => (
              <Reveal key={r.titulo} delay={i * 0.08} className="bg-elevated">
                <div className="h-full p-4 sm:p-8" data-testid={`roteiro-step-${i}`}>
                  <div className="flex items-center justify-between">
                    <r.icone size={20} strokeWidth={1.5} className="text-gold sm:!h-6 sm:!w-6" aria-hidden="true" />
                    <span className="font-mono text-xs text-inkmute">0{i + 1}</span>
                  </div>
                  <h3 className="mt-3 font-display text-base font-semibold text-ink sm:mt-6 sm:text-xl">{r.titulo}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-inkmid sm:mt-2 sm:text-sm">{r.texto}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="localizacao" className="scroll-mt-24 py-12 sm:py-20 lg:py-28" data-testid="visite-local">
        <div className="container-x">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-0">
            <Reveal className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between border border-line bg-elevated p-5 sm:p-8 lg:p-10">
                <div>
                  <p className="eyebrow mb-3 sm:mb-4">Localização</p>
                  <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                    Vilar dos Teles, São João de Meriti — RJ
                  </h2>
                  <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-inkmid sm:mt-4">
                    <MapPin size={15} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                    {site.endereco.linha1} — {site.endereco.cidade}
                  </p>
                  <div className="mt-4 sm:mt-5">
                    <a
                      href={site.endereco.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="visite-maps-link"
                      className="link-sub !text-base"
                    >
                      Abrir no Google Maps <ArrowRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                  <div className="mt-6 space-y-2 text-sm text-inkmid sm:mt-8 sm:space-y-3" data-testid="visite-acesso">
                    <p className="font-sans font-semibold text-ink">Acesso</p>
                    <p>
                      Use o mapa acima ou o link do Google Maps para rotas por carro ou transporte
                      público até o templo.
                    </p>
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap gap-3 sm:mt-10 sm:gap-4">
                  <Link to="/programacoes" data-testid="visite-link-programacao" className="btn-primary">
                    Ver Horários <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.12} className="lg:col-span-7">
              <iframe
                title="Mapa — localização da igreja"
                src={site.endereco.mapsEmbed}
                width="100%"
                height="480"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="h-64 w-full rounded-lg border border-line grayscale-[0.2] max-h-[420px] lg:h-full lg:max-h-none lg:min-h-[480px]"
              />
            </Reveal>
          </div>
          <Reveal className="mx-auto mt-8 w-full max-w-4xl sm:mt-12">
            <div
              data-testid="visite-video-trajeto"
              role="img"
              aria-label="Espaço reservado para o vídeo guia do trajeto até a igreja"
              className="flex aspect-video max-h-[380px] w-full flex-col items-center justify-center gap-3 overflow-hidden rounded-lg border border-gold/30 bg-surface/80 px-4 text-center backdrop-blur-sm sm:gap-4"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-gold sm:h-14 sm:w-14" aria-hidden="true">
                <Play size={20} strokeWidth={1.5} />
              </span>
              <div>
                <p className="font-display text-lg font-semibold text-ink sm:text-xl">O caminho até nossa igreja</p>
                <p className="mt-1 font-mono text-[10px] uppercase text-inkmute">Vídeo guia do trajeto · em breve</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <EnderecoSection />

      <section className="bg-surface py-12 sm:py-20 lg:py-28" data-testid="visite-faq">
        <div className="container-x grid grid-cols-1 gap-8 md:grid-cols-12 sm:gap-12 lg:gap-16">
          <Reveal className="md:col-span-5">
            <p className="eyebrow mb-3 sm:mb-4">Perguntas frequentes</p>
            <h2 className="font-display text-2xl font-semibold leading-tight text-ink sm:text-3xl sm:text-4xl">
              As dúvidas de quem vem pela primeira vez.
            </h2>
            <span className="mt-4 block h-px w-16 bg-gold sm:mt-6" aria-hidden="true" />
          </Reveal>
          <div className="md:col-span-7">
            <FAQAccordion itens={faqs} />
          </div>
        </div>
      </section>
    </>
  );
}
