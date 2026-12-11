import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, ArrowRight, ExternalLink, Play, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProvisionalBadge } from "./ProvisionalBadge";
import { useHorizontalScroll } from "@/site/hooks/useHorizontalScroll";
import { site } from "@/site/data/site";
import { lerVideosCanal } from "@/site/utils/youtube";
import preview1 from "@/assets/previa-video-1.jpg.asset.json";
import preview2 from "@/assets/previa-video-2.jpg.asset.json";
import preview3 from "@/assets/previa-video-3.jpg.asset.json";
import preview4 from "@/assets/previa-video-4.jpg.asset.json";
import preview5 from "@/assets/previa-video-5.jpg.asset.json";
import preview6 from "@/assets/previa-video-6.jpg.asset.json";
import preview7 from "@/assets/previa-video-7.jpg.asset.json";
import preview8 from "@/assets/previa-video-8.jpg.asset.json";

// PRÉVIAS PROVISÓRIAS: substitua title e thumbnailUrl pelos dados reais.
// Cole em videoUrl a URL completa do vídeo (YouTube ou arquivo hospedado).
// Com videoUrl vazio, o card é apenas uma prévia, sem reprodução fictícia.
const fallbackVideos = [
  { id: 1, title: "A Palavra que transforma", thumbnailUrl: preview1.url, videoUrl: "" },
  { id: 2, title: "Juntos em adoração", thumbnailUrl: preview2.url, videoUrl: "" },
  { id: 3, title: "Esperança para cada dia", thumbnailUrl: preview3.url, videoUrl: "" },
  { id: 4, title: "Caminhando pela fé", thumbnailUrl: preview4.url, videoUrl: "" },
  { id: 5, title: "Um novo amanhecer", thumbnailUrl: preview5.url, videoUrl: "" },
  { id: 6, title: "Tempo de oração", thumbnailUrl: preview6.url, videoUrl: "" },
  { id: 7, title: "Descanso em Deus", thumbnailUrl: preview7.url, videoUrl: "" },
  { id: 8, title: "Graça em cada estação", thumbnailUrl: preview8.url, videoUrl: "" },
];

export const VideoCarousel = () => {
  const { ref, edges } = useHorizontalScroll();
  const [videos, setVideos] = useState(fallbackVideos);
  const [ativo, setAtivo] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);
    const feed = `https://www.youtube.com/feeds/videos.xml?channel_id=${site.midia.canalId}`;
    fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feed)}`, { signal: controller.signal })
      .then((response) => { if (!response.ok) throw new Error("Feed do YouTube indisponível"); return response.json(); })
      .then((payload) => { const recentes = lerVideosCanal(payload); if (!controller.signal.aborted) setVideos(recentes); })
      .catch(() => { /* A reserva local continua visível, sem reprodução fictícia. */ })
      .finally(() => clearTimeout(timeout));
    return () => { controller.abort(); clearTimeout(timeout); };
  }, []);

  useEffect(() => {
    if (!ativo) return;
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const modal = document.getElementById("youtube-video-modal");
    modal?.querySelector("button")?.focus();
    const onKey = (event) => {
      if (event.key === "Escape") setAtivo(null);
      if (event.key === "Tab") {
        const controls = modal?.querySelectorAll("button, a, iframe");
        const first = controls?.[0];
        const last = controls?.[controls.length - 1];
        if (event.shiftKey && document.activeElement === first && last instanceof HTMLElement) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last && first instanceof HTMLElement) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = overflow; if (previous instanceof HTMLElement) previous.focus(); };
  }, [ativo]);

  const move = (direction) => {
    const container = ref.current;
    if (!container) return;
    const card = container.firstElementChild;
    const distance = card ? card.getBoundingClientRect().width + 16 : container.clientWidth;
    container.scrollBy({ left: direction * distance, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };

  return (
    <div className="mb-10 w-full min-w-0 max-md:mb-6" data-testid="video-carousel">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 max-md:mb-3">
        <ProvisionalBadge>Últimos vídeos do canal</ProvisionalBadge>
        <div className="flex gap-2">
          <Button variant="outline" size="icon" title="Prévias anteriores" aria-label="Prévias anteriores" disabled={edges.start} onClick={() => move(-1)}><ArrowLeft aria-hidden="true" /></Button>
          <Button variant="outline" size="icon" title="Próximas prévias" aria-label="Próximas prévias" disabled={edges.end} onClick={() => move(1)}><ArrowRight aria-hidden="true" /></Button>
        </div>
      </div>
      <div ref={ref} tabIndex={0} role="region" aria-label="Prévias de vídeos" className="scrollbar-hide flex w-full gap-4 overflow-x-auto snap-x snap-mandatory md:snap-none" data-testid="video-carousel-track">
        {videos.map((video, index) => {
          const linked = Boolean(video.youtubeId);
          const Card = linked ? Button : "article";
          return (
            <Card key={video.id} {...(linked ? { variant: "ghost", onClick: () => setAtivo(video), "aria-label": `Assistir: ${video.title}` } : {})} className="group relative h-auto aspect-square w-[78%] shrink-0 snap-center max-md:w-[68%] overflow-hidden whitespace-normal rounded-lg border border-line bg-noite p-0 text-left hover:bg-noite sm:w-[44%] md:w-[31%] lg:w-[27%]">
              <img src={video.thumbnailUrl} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-noite/95 via-noite/10 to-transparent" />
              <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true"><span className="flex h-11 w-11 items-center justify-center rounded-full border border-clara/50 bg-noite/35 text-clara backdrop-blur-sm"><Play size={18} strokeWidth={1.5} fill="currentColor" /></span></span>
              <div className="absolute inset-x-0 bottom-0 p-5 max-md:p-3">
                <span className="font-mono text-[10px] text-gold">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-1 font-display text-2xl font-semibold leading-tight text-clara max-md:text-lg">{video.title}</h3>
              </div>
            </Card>
          );
        })}
      </div>
      {ativo && createPortal(
        <div data-testid="youtube-video-overlay" className="fixed inset-0 z-[90] flex items-center justify-center bg-noite/85 p-3 backdrop-blur-md sm:p-8" onClick={() => setAtivo(null)}>
          <div id="youtube-video-modal" role="dialog" aria-modal="true" aria-labelledby="youtube-video-title" data-lenis-prevent className="max-h-[90dvh] w-full max-w-4xl overflow-y-auto rounded-lg border border-line bg-noite text-clara" onClick={(event) => event.stopPropagation()}>
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b border-line p-4 sm:p-6">
              <h2 id="youtube-video-title" className="font-display text-xl font-semibold leading-tight text-clara sm:text-2xl">{ativo.title}</h2>
              <Button variant="ghost" size="icon" aria-label="Fechar vídeo" onClick={() => setAtivo(null)} className="shrink-0 border border-line text-gold hover:bg-noite hover:text-clara"><X /></Button>
            </div>
            <iframe title={ativo.title} src={`https://www.youtube.com/embed/${ativo.youtubeId}?autoplay=1&rel=0`} className="aspect-video w-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
            <div className="border-t border-line p-4 sm:p-6">
              <Button asChild className="bg-gold text-noite hover:bg-gold-deep"><a href={ativo.videoUrl} target="_blank" rel="noopener noreferrer"><ExternalLink /> Ir para o YouTube</a></Button>
            </div>
          </div>
        </div>, document.body
      )}
    </div>
  );
};