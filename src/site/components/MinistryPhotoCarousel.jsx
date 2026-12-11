import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProvisionalBadge } from "./ProvisionalBadge";
import { useHorizontalScroll } from "@/site/hooks/useHorizontalScroll";

export const MinistryPhotoCarousel = ({ fotos, nome, testid = "ministry-photo" }) => {
  const { ref, edges } = useHorizontalScroll();

  const move = (direction) => {
    const track = ref.current;
    if (!track) return;
    const photo = track.firstElementChild;
    const distance = photo ? photo.getBoundingClientRect().width + 16 : track.clientWidth;
    track.scrollBy({
      left: direction * distance,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  };

  return (
    <div className="mt-7 min-w-0" data-testid={`${testid}-carousel`}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <ProvisionalBadge>fotos de referência</ProvisionalBadge>
        <div className="flex gap-2">
          <Button variant="outline" size="icon" title="Fotos anteriores" aria-label="Fotos anteriores" disabled={edges.start} onClick={() => move(-1)}>
            <ArrowLeft aria-hidden="true" />
          </Button>
          <Button variant="outline" size="icon" title="Próximas fotos" aria-label="Próximas fotos" disabled={edges.end} onClick={() => move(1)}>
            <ArrowRight aria-hidden="true" />
          </Button>
        </div>
      </div>
      <div ref={ref} role="region" tabIndex={0} aria-label={`Fotos — ${nome}`} data-testid={`${testid}-track`} className="scrollbar-hide flex w-full snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain md:snap-none">
        {fotos.map((foto, index) => (
          <figure key={`${foto.url}-${index}`} className="aspect-[4/3] w-[84%] shrink-0 snap-center max-md:w-[68vw] overflow-hidden rounded-lg border border-line bg-surface sm:w-[65%]">
            <img src={foto.url} alt={foto.alt} loading="lazy" className="h-full w-full object-cover" />
          </figure>
        ))}
      </div>
    </div>
  );
};