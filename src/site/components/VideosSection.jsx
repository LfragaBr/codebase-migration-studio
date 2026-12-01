import { ArrowRight, Play, Youtube } from "lucide-react";
import { site } from "@/site/data/site";
import { Reveal } from "./Reveal";
import { VideoCarousel } from "./VideoCarousel";

// Preview do canal do YouTube: o canal oficial não permite embed de
// vídeos (configuração do próprio canal), então exibimos um card
// editorial com link + placeholders para os últimos vídeos (você
// preenche os IDs em site.midia.videosRecentes quando quiser).
export const VideosSection = ({ titulo = "Vídeos e pregações" }) => {
  const recentes = (site.midia.videosRecentes || []).filter((v) => v.id);

  return (
    <div data-testid="videos-section">
      <VideoCarousel />
      <Reveal>
        <div className="overflow-hidden border border-line bg-elevated">
          {/* Card do canal */}
          <div className="flex flex-col items-center gap-6 bg-pine px-8 py-12 text-center text-clara sm:px-12">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gold text-noite">
              <Youtube size={28} aria-hidden="true" />
            </span>
            <div>
              <p className="eyebrow mb-2">Canal oficial</p>
              <p className="font-display text-3xl font-semibold sm:text-4xl">
                IPCVT — Igreja Presbiteriana
              </p>
              <p className="mt-3 max-w-md font-sans text-sm leading-relaxed text-clara/75">
                Assista aos cultos, pregações e transmissões ao vivo no nosso canal oficial no
                YouTube.
              </p>
            </div>
            <a
              href={site.midia.canalUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="videos-channel-cta"
              className="inline-flex items-center gap-2.5 border border-clara/30 px-6 py-3 font-sans text-sm font-semibold text-clara transition-all duration-300 hover:border-gold hover:bg-gold hover:text-noite"
            >
              Acessar canal no YouTube <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>

          {/* Últimos vídeos (preencha os IDs em site.midia.videosRecentes) */}
          {recentes.length > 0 && (
            <div className="border-t border-line">
              <p className="border-b border-line bg-surface px-6 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-inkmid">
                Últimos vídeos
              </p>
              <div className="grid gap-px bg-line sm:grid-cols-3">
                {recentes.slice(0, 3).map((v, i) => (
                  <a
                    key={v.id}
                    href={`https://www.youtube.com/watch?v=${v.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid={`video-card-${i}`}
                    className="group bg-elevated p-5 transition-colors hover:bg-surface"
                  >
                    <div className="relative aspect-video overflow-hidden bg-surface">
                      <img
                        src={`https://i.ytimg.com/vi/${v.id}/mqdefault.jpg`}
                        alt={v.titulo}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-black/30">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold text-noite">
                          <Play size={16} fill="currentColor" aria-hidden="true" />
                        </span>
                      </span>
                    </div>
                    <p className="mt-3 line-clamp-2 font-display text-sm font-semibold leading-snug text-ink group-hover:text-gold">
                      {v.titulo}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </Reveal>
    </div>
  );
};

