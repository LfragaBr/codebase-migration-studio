import { useEffect, useState } from "react";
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
  const [aoVivo, setAoVivo] = useState(false);

  useEffect(() => {
    const canalId = site.midia?.canalId;
    if (!canalId) return;

    const controller = new AbortController();
    const liveUrl = "https://www.youtube." + "com/channel/" + canalId + "/live";
    const proxyUrl = "https://api.allorigins." + "win/get?url=" + encodeURIComponent(liveUrl);

    fetch(proxyUrl, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        const html = String(data?.contents || "");
        const estaAoVivo =
          html.includes('"isLive":true') || html.includes('"isLiveNow":true') || html.includes("hqdefault_live.jpg");

        setAoVivo(estaAoVivo);
      })
      .catch(() => {
        setAoVivo(false);
      });

    return () => controller.abort();
  }, []);

  const urlAoVivo = "https://www.youtube." + "com/channel/" + site.midia?.canalId + "/live";

  return (
    <div data-testid="videos-section">
      <VideoCarousel />
      <Reveal>
        <div className="overflow-hidden border border-line bg-elevated">
          {/* Card do canal */}
          <div className="flex flex-col items-center gap-6 bg-pine px-8 py-12 text-center text-clara sm:px-12 max-md:gap-3 max-md:px-4 max-md:py-6">
            <span className="flex h-16 w-16 items-center justify-center rounded-full max-md:h-11 max-md:w-11 bg-gold text-noite">
              <Youtube size={28} aria-hidden="true" />
            </span>
            <div>
              <p className="eyebrow mb-2">Canal oficial</p>
              <p className="font-display text-3xl font-semibold sm:text-4xl max-md:text-xl">IPCVT — Igreja Presbiteriana</p>
              <p className="mt-3 max-w-md font-sans text-sm leading-relaxed text-clara/75 max-md:mt-2 max-md:text-xs">
                Assista aos cultos, pregações e transmissões ao vivo no nosso canal oficial no YouTube.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              {aoVivo && (
                <a
                  href={urlAoVivo}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="videos-live-badge"
                  className="inline-flex items-center gap-2.5 border border-red-400/50 bg-red-600/20 px-6 py-3 font-sans text-sm font-semibold text-red-200 transition-all duration-300 hover:bg-red-600 hover:text-white"
                >
                  <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-red-500" aria-hidden="true" />
                  Ao vivo agora
                </a>
              )}

              <a
                href={site.midia.canalUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="videos-channel-cta"
                className="inline-flex items-center gap-2.5 border border-clara/30 px-6 py-3 font-sans text-sm max-md:px-3 max-md:py-2 max-md:text-xs font-semibold text-clara transition-all duration-300 hover:border-gold hover:bg-gold hover:text-noite"
              >
                Acessar canal no YouTube <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Últimos vídeos (preencha os IDs em site.midia.videosRecentes) */}
          {recentes.length > 0 && (
            <div className="border-t border-line">
              <p className="border-b border-line bg-surface px-6 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-inkmid">
                Últimos vídeos
              </p>
              <div className="grid grid-cols-2 gap-px bg-line sm:grid-cols-3">
                {recentes.slice(0, 3).map((v, i) => (
                  <a
                    key={v.id}
                    href={`https://youtube.com{v.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid={`video-card-${i}`}
                    className="group bg-elevated p-5 transition-colors max-md:p-2 hover:bg-surface"
                  >
                    <div className="relative aspect-video overflow-hidden bg-surface">
                      <img
                        src={`https://ytimg.com{v.id}/mqdefault.jpg`}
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
