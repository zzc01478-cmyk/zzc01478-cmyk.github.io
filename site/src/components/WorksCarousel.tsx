"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PlayPreview } from "@/components/PlayPreview";
import type { WorkCardData } from "@/lib/works";

/** Shortest circular signed offset from `active` to `index` in a ring of length `n`. */
function ringOffset(index: number, active: number, n: number) {
  let d = (index - active) % n;
  if (d > n / 2) d -= n;
  if (d < -n / 2) d += n;
  return d;
}

/**
 * Zero-dependency inverted-perspective coverflow carousel (after Skiper UI skiper49: 40° tilt, loop).
 * Runs purely on GPU-composited transforms (translate3d + rotateY + opacity) with pointer drag,
 * horizontal trackpad gesture, keyboard navigation and lazy off-screen posters. No autoplay.
 */
export function WorksCarousel({ works }: { works: WorkCardData[] }) {
  const n = works.length;
  const [active, setActive] = useState(0);
  const [dragDelta, setDragDelta] = useState(0);
  const [dragging, setDragging] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ id: number; startX: number; lastX: number; lastT: number; vx: number; moved: boolean } | null>(null);
  const wheelLockRef = useRef(0);
  const swallowClickRef = useRef(false);

  const step = useCallback((delta: number) => {
    setActive((prev) => ((prev + delta) % n + n) % n);
  }, [n]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    // Allow direct click on the active play button; only capture once horizontal drag begins.
    dragRef.current = {
      id: e.pointerId,
      startX: e.clientX,
      lastX: e.clientX,
      lastT: performance.now(),
      vx: 0,
      moved: false,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.startX;
    if (!d.moved && Math.abs(dx) > 8) {
      d.moved = true;
      setDragging(true);
      stageRef.current?.setPointerCapture(e.pointerId);
    }
    if (!d.moved) return;
    const now = performance.now();
    const dt = Math.max(1, now - d.lastT);
    d.vx = (e.clientX - d.lastX) / dt;
    d.lastX = e.clientX;
    d.lastT = now;
    setDragDelta(dx);
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d || d.id !== e.pointerId) return;
    dragRef.current = null;
    if (stageRef.current?.hasPointerCapture(e.pointerId)) {
      stageRef.current.releasePointerCapture(e.pointerId);
    }
    if (d.moved) {
      const dx = e.clientX - d.startX;
      const projected = dx + d.vx * 140;
      const slideWidth = Math.max(160, (stageRef.current?.clientWidth || 560) / 3);
      const shift = Math.round(-projected / slideWidth);
      if (shift !== 0) step(shift);
      swallowClickRef.current = true;
      window.setTimeout(() => { swallowClickRef.current = false; }, 60);
    }
    setDragging(false);
    setDragDelta(0);
  };

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 12) return;
      e.preventDefault();
      const now = performance.now();
      if (now - wheelLockRef.current < 260) return;
      wheelLockRef.current = now;
      step(e.deltaX > 0 ? 1 : -1);
    };
    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
  }, [step]);

  const current = works[active];
  const slideShift = dragging ? dragDelta / 200 : 0;

  return (
    <div
      className="works-carousel"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          step(-1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          step(1);
        }
      }}
    >
      <div
        ref={stageRef}
        className={dragging ? "carousel-stage is-dragging" : "carousel-stage"}
        role="region"
        aria-roledescription="轮播"
        aria-label="最新作品轮播"
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={(e) => {
          if (swallowClickRef.current) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
      >
        <div className="carousel-track">
          {works.map((work, index) => {
            const offset = ringOffset(index, active, n) + slideShift;
            const abs = Math.abs(offset);
            const isActive = index === active && !dragging;
            const visible = abs <= 2.2;
            const translateX = offset * 88; // % of slide width
            const translateZ = isActive ? 2 : -abs * 100;
            const rotateY = Math.max(-55, Math.min(55, -offset * 40));
            const opacity = visible ? Math.max(0, 1 - abs * 0.25) : 0;

            return (
              <div
                key={work.slug}
                className={isActive ? "carousel-slide is-active" : "carousel-slide"}
                style={{
                  transform: `translate3d(${translateX.toFixed(2)}%, 0, ${translateZ.toFixed(1)}px) rotateY(${rotateY.toFixed(1)}deg)`,
                  opacity,
                  zIndex: Math.round(20 - abs * 5),
                  visibility: visible ? "visible" : "hidden",
                }}
                aria-hidden={!isActive}
              >
                <div className="works-carousel-frame" inert={!isActive}>
                  <PlayPreview work={work} small lazy />
                </div>
                {!isActive && visible && (
                  <div
                    className="works-carousel-jump"
                    aria-hidden="true"
                    onClick={() => setActive(index)}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="carousel-dots" role="tablist" aria-label="选择作品">
        {works.map((work, index) => (
          <button
            key={work.slug}
            type="button"
            role="tab"
            className={index === active ? "carousel-dot is-active" : "carousel-dot"}
            aria-selected={index === active}
            aria-label={`看第 ${index + 1} 件：${work.title}`}
            onClick={() => setActive(index)}
          />
        ))}
      </div>

      <div className="works-carousel-bar">
        <button type="button" className="works-carousel-arrow" aria-label="上一件" onClick={() => step(-1)}>←</button>
        <p className="works-carousel-caption" aria-live="polite">
          <a href={current.url}>{current.title}</a>
          <span>{current.model} · {current.date}</span>
        </p>
        <button type="button" className="works-carousel-arrow" aria-label="下一件" onClick={() => step(1)}>→</button>
      </div>
    </div>
  );
}
