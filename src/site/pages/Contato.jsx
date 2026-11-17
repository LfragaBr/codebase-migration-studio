import { ExternalLink, Instagram, Facebook, Youtube, Clock, MapPin, ShieldCheck } from "lucide-react";
import { usePageTitle } from "@/site/hooks/usePageTitle";
import { PageHero } from "@/site/components/PageHero";
import { Reveal } from "@/site/components/Reveal";
import { SectionHeading } from "@/site/components/SectionHeading";
import { WhatsAppButton } from "@/site/components/WhatsAppButton";
import { ProvisionalBadge } from "@/site/components/ProvisionalBadge";
import { site, imagens } from "@/site/data/site";

const redesIcones = { Instagram, Facebook, YouTube: Youtube };

export default function Contato() {
  usePageTitle(
    "Contato — IP Central de Vilar dos Teles",
    "Fale com a IP Central de Vilar dos Teles: WhatsApp, canais oficiais, secretaria e localização."
  );

  return (
    <>
      <PageHero
        img={imagens.comunhao}
        eyebrow="Contato"
        titulo={["Fale", "conosco."]}
        desc="O canal oficial da igreja é o WhatsApp da secretaria — e também estamos nos canais digitais."
      />

      <section className="py-20 sm:py-28" data-testid="contato-canais">
        <div className="container-x grid grid-cols-1 gap-6 md:grid-cols-12 lg:gap-8">
          <Reveal className="md:col-span-7">
            <div className="flex h-full flex-col justify-between bg-pine p-8 text-clara sm:p-10" data-testid="contato-whatsapp-card">
              <div>
                <p className="eyebrow mb-4">WhatsApp oficial</p>
                <p className="font-display text-4xl font-semibold sm:text-5xl">{site.whatsapp.display}</p>
                <p className="mt-4 max-w-md font-sans text-sm leading-relaxed text-clara/75">
                  Fale com a secretaria da igreja para visitas, dúvidas sobre os cultos, participação
                  nos ministérios e ações sociais.
                </p>
                <div className="mt-5">
                  <ProvisionalBadge>número em confirmação pela liderança</ProvisionalBadge>
                </div>
              </div>
              <div className="mt-10">
                <WhatsAppButton variant="gold" testid="contato-whatsapp-button">
                  Abrir conversa no WhatsApp
                </WhatsAppButton>
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col gap-6 md:col-span-5">
            <Reveal delay={0.1}>
              <div className="border border-line bg-elevated p-8" data-testid="contato-secretaria">
                <p className="eyebrow mb-4 flex items-center gap-2">
                  <Clock size={14} aria-hidden="true" /> Secretaria
                </p>
                <p className="font-sans text-sm leading-relaxed text-inkmid">{site.secretaria.horario}</p>
                <div className="mt-4">
                  <ProvisionalBadge />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="border border-line bg-elevated p-8" data-testid="contato-redes">
                <p className="eyebrow mb-4">Canais digitais</p>
                <div className="flex flex-wrap gap-3">
                  {site.redes.map((r) => {
                    const Icone = redesIcones[r.nome] || ExternalLink;
                    const semLink = !r.url;
                    return semLink ? (
                      <span
                        key={r.nome}
                        title="Link em preparação — será publicado com a aprovação da liderança"
                        data-testid={`rede-disabled-${r.nome.toLowerCase()}`}
                        className="inline-flex cursor-not-allowed items-center gap-2 border border-line px-4 py-2 font-sans text-sm text-inkmute"
                      >
                        <Icone size={15} aria-hidden="true" /> {r.nome} · em preparação
                      </span>
                    ) : (
                      <a
                        key={r.nome}
                        href={r.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border border-line px-4 py-2 font-sans text-sm text-ink transition-colors hover:border-gold hover:text-gold"
                      >
                        <Icone size={15} aria-hidden="true" /> {r.nome}
                      </a>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="flex items-start gap-3 border border-gold/30 bg-surface p-6" data-testid="contato-privacidade">
                <ShieldCheck size={20} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                <p className="text-xs leading-relaxed text-inkmid">
                  <span className="font-semibold text-ink">Sua privacidade: </span>
                  este portal não coleta dados pessoais. O contato acontece diretamente pelo WhatsApp
                  e pelos canais oficiais da igreja.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-surface py-20 sm:py-28" data-testid="contato-local">
        <div className="container-x">
          <SectionHeading eyebrow="Onde estamos" titulo="Vilar dos Teles, São João de Meriti — RJ." />
          <Reveal delay={0.1}>
            <div className="mt-12 grid grid-cols-1 lg:grid-cols-12">
              <div className="order-2 flex flex-col justify-center border border-line bg-elevated p-8 lg:order-1 lg:col-span-5">
                <p className="flex items-start gap-2 font-sans text-sm leading-relaxed text-inkmid">
                  <MapPin size={15} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                  {site.endereco.linha1} — {site.endereco.cidade}
                </p>
                <div className="mt-4">
                  <a
                    href={site.endereco.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="contato-maps-link"
                    className="link-sub !text-base"
                  >
                    Abrir no Google Maps <ExternalLink size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
              <div className="order-1 lg:order-2 lg:col-span-7">
                <iframe
                  title="Mapa — localização aproximada da igreja"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(site.endereco.mapsQuery)}&output=embed`}
                  loading="lazy"
                  className="h-72 w-full border border-line grayscale-[0.2] lg:h-full lg:min-h-[360px]"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
