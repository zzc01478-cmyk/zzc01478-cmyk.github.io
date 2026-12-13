"use client";

import { useEffect, useRef } from "react";

/**
 * Text tilted back in perspective that climbs as the page scrolls (after Skiper UI skiper28).
 * Modern browsers run this 100% off-main-thread via CSS Scroll-Driven Animations (`animation-timeline: view()`).
 * Older browsers fall back to a tiny IntersectionObserver-gated passive rAF loop with zero React re-renders.
 */
export function PerspectiveCrawl({ children, actions }: { children: React.ReactNode; actions: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof CSS !== "undefined" && CSS.supports("animation-timeline", "view()")) return;

    const host = ref.current;
    const text = textRef.current;
    if (!host || !text) return;

    let visible = false;
    let raf = 0;

    const update = () => {
      raf = 0;
      const rect = host.getBoundingClientRect();
      const span = Math.max(1, host.offsetHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, -rect.top / span));
      const y = 360 - progress * 480;
      text.style.transform = `rotateX(30deg) translate3d(0, ${y.toFixed(1)}px, 10px)`;
    };

    const onScroll = () => {
      if (visible && !raf) raf = requestAnimationFrame(update);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !raf) raf = requestAnimationFrame(update);
      },
      { rootMargin: "120px 0px" },
    );
    io.observe(host);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    update();

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={ref} className="crawl">
      <div className="crawl-stage">
        <div className="crawl-view">
          <div ref={textRef} className="crawl-text">{children}</div>
        </div>
        <div className="crawl-actions">{actions}</div>
      </div>
    </div>
  );
}
