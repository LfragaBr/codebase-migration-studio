import { Play } from "lucide-react";
import { site } from "@/site/data/site";
import { ProvisionalBadge } from "./ProvisionalBadge";

// Espaço de vídeo de convite da tela inicial.
// O vídeo em si vem de site.midia.videoConvite (arquivo mp4 ou youtubeId).
// Sem vídeo preenchido, mostramos o painel reservado com o mesmo
// acabamento do site: fundo levemente desfocado e cantos arredondados.
const convite = site.midia.videoConvite || {};

export const HeroVideo = () => {
  const { arquivo, youtubeId, poster } = convite;

  return (
    <div
      data-testid="hero-video"
      className="relative mx-auto aspect-video max-h-[52vh] w-full max-w-5xl max-md:max-h-[32vh] overflow-hidden rounded-xl border border-clara/20 bg-noite/35 shadow-[0_24px_60px_-30px_rgb(0_0_0/0.8)] backdrop-blur-md"
    >
      {arquivo ? (
        <video
          src={arquivo}
          {...(poster ? { poster } : {})}
          controls
          playsInline
          preload="metadata"
          className="h-full w-full object-cover"
        />
      ) : youtubeId ? (
        <iframe
          title="Vídeo de convite — IP Central de Vilar dos Teles"
          src={`https://www.youtube.com/embed/${youtubeId}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="h-full w-full"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-5 px-6 text-center max-md:gap-3 max-md:px-3">
          <span className="flex h-16 w-16 items-center justify-center rounded-full max-md:h-11 max-md:w-11 border border-gold/50 bg-gold/10 text-gold">
            <Play size={22} fill="currentColor" aria-hidden="true" />
          </span>
          <div>
            <p className="eyebrow mb-3">Vídeo de convite</p>
            <p className="mx-auto max-w-md font-sans text-sm leading-relaxed text-clara/75 sm:text-base">
              Um convite em vídeo para você conhecer a nossa igreja.
            </p>
          </div>
          <ProvisionalBadge>espaço reservado para o vídeo</ProvisionalBadge>
        </div>
      )}
    </div>
  );
};
