import { Link } from "@/site/router";
import { ArrowRight, Baby, Car, DoorOpen, MapPin, Sparkles } from "lucide-react";
import { usePageTitle } from "@/site/hooks/usePageTitle";
import { PageHero } from "@/site/components/PageHero";
import { Reveal } from "@/site/components/Reveal";
import { SectionHeading } from "@/site/components/SectionHeading";
import { FAQAccordion } from "@/site/components/FAQAccordion";
import { WhatsAppButton } from "@/site/components/WhatsAppButton";
import { site, imagens } from "@/site/data/site";
import { faqs } from "@/site/data/faq";

const roteiro = [
  {
    icone: DoorOpen,
    titulo: "Chegando",
    texto:
      "Nossa equipe de recepção o aguardará na porta, com simpatia e discrição. Se quiser, avise pelo WhatsApp para sermos capazes de recebê-lo pelo nome.",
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
      "Crianças ficam com as famílias no culto e têm a Escola Dominical aos domingos. Saídas para cuidar dos pequenos são perfeitamente normais.",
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

      <section className="py-20 sm:py-28" data-testid="visite-roteiro">
        <div className="container-x">
          <SectionHeading
            eyebrow="O que esperar"
            titulo="Do portão ao café: seu primeiro domingo."
          />
          <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {roteiro.map((r, i) => (
              <Reveal key={r.titulo} delay={i * 0.08} className="bg-elevated">
                <div className="h-full p-8" data-testid={`roteiro-step-${i}`}>
                  <div className="flex items-center justify-between">
                    <r.icone size={24} strokeWidth={1.5} className="text-gold" aria-hidden="true" />
                    <span className="font-mono text-xs text-inkmute">0{i + 1}</span>
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold text-ink">{r.titulo}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-inkmid">{r.texto}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-20 sm:py-28" data-testid="visite-faq">
        <div className="container-x grid grid-cols-1 gap-12 md:grid-cols-12 lg:gap-16">
          <Reveal className="md:col-span-5">
            <p className="eyebrow mb-4">Perguntas frequentes</p>
            <h2 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
              As dúvidas de quem vem pela primeira vez.
            </h2>
            <span className="mt-6 block h-px w-16 bg-gold" aria-hidden="true" />
            <WhatsAppButton
              variant="ghost"
              testid="visite-faq-whatsapp"
              className="mt-8"
              msg="Olá! Vou visitar a igreja pela primeira vez e tenho uma dúvida:"
            >
              Pergunte à equipe
            </WhatsAppButton>
          </Reveal>
          <div className="md:col-span-7">
            <FAQAccordion itens={faqs} />
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28" data-testid="visite-local">
        <div className="container-x">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between border border-line bg-elevated p-8 sm:p-10">
                <div>
                  <p className="eyebrow mb-4">Localização</p>
                  <h2 className="font-display text-3xl font-semibold text-ink">
                    Vilar dos Teles, São João de Meriti — RJ
                  </h2>
                  <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-inkmid">
                    <MapPin size={15} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                    {site.endereco.linha1} — {site.endereco.cidade}
                  </p>
                  <div className="mt-5">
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
                  <div className="mt-8 space-y-3 text-sm text-inkmid" data-testid="visite-acesso">
                    <p className="font-sans font-semibold text-ink">Acesso</p>
                    <p>
                      Use o mapa acima ou o link do Google Maps para rotas por carro ou transporte
                      público até o templo.
                    </p>
                  </div>
                </div>
                <div className="mt-10 flex flex-wrap gap-4">
                  <WhatsAppButton
                    testid="visite-cta-whatsapp"
                    msg="Olá! Quero visitar a IP Central de Vilar dos Teles neste domingo. Pode me passar as orientações?"
                  >
                    Avise que você vem <ArrowRight size={16} aria-hidden="true" />
                  </WhatsAppButton>
                  <Link to="/programacoes" data-testid="visite-link-programacao" className="btn-ghost">
                    Ver horários
                  </Link>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.12} className="lg:col-span-7">
              <iframe
                title="Mapa — localização aproximada da igreja"
                src={`https://www.google.com/maps?q=${encodeURIComponent(site.endereco.mapsQuery)}&output=embed`}
                loading="lazy"
                className="h-72 w-full border border-line grayscale-[0.2] lg:h-full lg:min-h-[480px]"
              />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
