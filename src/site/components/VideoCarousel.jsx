import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProvisionalBadge } from "./ProvisionalBadge";
import { videoScrollTarget } from "@/site/utils/video-scroll";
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
const videos = [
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
  const ref = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const container = ref.current;
    if (!container) return undefined;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let target = container.scrollLeft;
    let previousTime = 0;
    const updateEdges = () => setEdges({
      start: container.scrollLeft <= 1,
      end: container.scrollLeft >= container.scrollWidth - container.clientWidth - 1,
    });
    const animate = (time) => {
      const elapsed = previousTime ? Math.min(time - previousTime, 64) : 16;
      previousTime = time;
      const remaining = target - container.scrollLeft;
      if (Math.abs(remaining) < 2) {
        container.scrollLeft = target;
        frame = 0;
        previousTime = 0;
        return;
      }
      const current = container.scrollLeft;
      container.scrollLeft += remaining * (1 - Math.exp(-elapsed / 65));
      // Browsers can round scrollLeft to whole pixels; do not leave a stalled RAF alive.
      if (container.scrollLeft === current) {
        container.scrollLeft = target;
        frame = 0;
        previousTime = 0;
        return;
      }
      frame = requestAnimationFrame(animate);
    };
    const onWheel = (event) => {
      if (event.ctrlKey || !event.cancelable) return;
      const raw = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? container.clientWidth : 1;
      const delta = raw * unit;
      const maximum = container.scrollWidth - container.clientWidth;
      // Check actual position, not the pending animation, before releasing the page.
      if (videoScrollTarget(container.scrollLeft, maximum, delta) === null) return;
      event.preventDefault();
      // Keep the site's smooth vertical scrolling from consuming this same wheel event.
      event.stopPropagation();
      const next = videoScrollTarget(frame ? target : container.scrollLeft, maximum, delta);
      if (next === null) return;
      target = next;
      if (reduced.matches || window.matchMedia("(max-width: 767px)").matches) {
        container.scrollLeft = target;
      } else if (!frame) {
        frame = requestAnimationFrame(animate);
      }
    };
    const cancelAnimation = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      previousTime = 0;
    };
    const observer = new ResizeObserver(updateEdges);
    observer.observe(container);
    updateEdges();
    container.addEventListener("wheel", onWheel, { passive: false });
    container.addEventListener("scroll", updateEdges, { passive: true });
    container.addEventListener("pointerdown", cancelAnimation);
    container.addEventListener("keydown", cancelAnimation);
    return () => {
      cancelAnimation();
      observer.disconnect();
      container.removeEventListener("wheel", onWheel);
      container.removeEventListener("scroll", updateEdges);
      container.removeEventListener("pointerdown", cancelAnimation);
      container.removeEventListener("keydown", cancelAnimation);
    };
  }, []);

  const move = (direction) => {
    const container = ref.current;
    if (!container) return;
    const card = container.firstElementChild;
    const distance = card ? card.getBoundingClientRect().width + 16 : container.clientWidth;
    container.scrollBy({ left: direction * distance, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };

  return (
    <div className="mb-10 w-full min-w-0" data-testid="video-carousel">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <ProvisionalBadge>Prévias provisórias</ProvisionalBadge>
        <div className="flex gap-2">
          <Button variant="outline" size="icon" title="Prévias anteriores" aria-label="Prévias anteriores" disabled={edges.start} onClick={() => move(-1)}><ArrowLeft aria-hidden="true" /></Button>
          <Button variant="outline" size="icon" title="Próximas prévias" aria-label="Próximas prévias" disabled={edges.end} onClick={() => move(1)}><ArrowRight aria-hidden="true" /></Button>
        </div>
      </div>
      <div ref={ref} tabIndex={0} role="region" aria-label="Prévias de vídeos" className="scrollbar-hide flex w-full gap-4 overflow-x-auto snap-x snap-mandatory md:snap-none" data-testid="video-carousel-track">
        {videos.map((video, index) => {
          const linked = /^https:\/\//.test(video.videoUrl);
          const Card = linked ? "a" : "article";
          return (
            <Card key={video.id} {...(linked ? { href: video.videoUrl, target: "_blank", rel: "noopener noreferrer", "aria-label": `Assistir: ${video.title}` } : {})} className="group relative aspect-square w-[78%] shrink-0 snap-center overflow-hidden rounded-lg border border-line bg-noite sm:w-[44%] md:w-[31%] lg:w-[27%]">
              <img src={video.thumbnailUrl} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-noite/95 via-noite/10 to-transparent" />
              <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true"><span className="flex h-11 w-11 items-center justify-center rounded-full border border-clara/50 bg-noite/35 text-clara backdrop-blur-sm"><Play size={18} strokeWidth={1.5} fill="currentColor" /></span></span>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <span className="font-mono text-[10px] text-gold">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-1 font-display text-2xl font-semibold leading-tight text-clara">{video.title}</h3>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};