import { useEffect, useRef, useState } from "react";
import { videoScrollTarget } from "@/site/utils/video-scroll";

// Shared local wheel handling for video and photo strips; touch remains native.
export function useHorizontalScroll(enabled = true) {
  const ref = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const container = ref.current;
    if (!container || !enabled) return undefined;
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
  }, [enabled]);

  return { ref, edges };
}
