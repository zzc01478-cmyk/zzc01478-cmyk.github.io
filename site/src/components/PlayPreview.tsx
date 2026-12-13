"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import type { WorkCardData } from "@/lib/works";

// The video modal only downloads once the visitor clicks play.
const VideoPopover = dynamic(() => import("@/components/VideoPopover").then((mod) => mod.VideoPopover), { ssr: false });

/**
 * Poster that opens the full player (after Skiper UI skiper67): a "播放" label rests in the middle,
 * follows the mouse across the poster on GPU transform, and a click opens the popover player.
 * The poster stays a still image; no video loads until the visitor presses play.
 */
export function PlayPreview({
  work,
  className,
  priority = false,
  lazy = false,
  notesLink = true,
  small = false,
}: {
  work: WorkCardData;
  className?: string;
  priority?: boolean;
  /** Defer off-screen posters so above-the-fold content finishes first. */
  lazy?: boolean;
  /** Show the "制作笔记" link in the player bar; off on the work page itself. */
  notesLink?: boolean;
  /** Use the 480px poster, for small previews such as carousel slides. */
  small?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const pillRef = useRef<HTMLSpanElement>(null);
  const boxRef = useRef<DOMRect | null>(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef(0);
  const reducedRef = useRef(false);

  useEffect(() => {
    reducedRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clearBox = () => { boxRef.current = null; };
    window.addEventListener("resize", clearBox, { passive: true });
    window.addEventListener("scroll", clearBox, { passive: true });
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", clearBox);
      window.removeEventListener("scroll", clearBox);
    };
  }, []);

  const schedule = useCallback(() => {
    if (rafRef.current) return;
    const step = () => {
      const pill = pillRef.current;
      if (!pill) {
        rafRef.current = 0;
        return;
      }
      const c = currentRef.current;
      const t = targetRef.current;
      c.x += (t.x - c.x) * 0.24;
      c.y += (t.y - c.y) * 0.24;
      if (Math.abs(t.x - c.x) < 0.2 && Math.abs(t.y - c.y) < 0.2) {
        c.x = t.x;
        c.y = t.y;
        pill.style.transform = c.x === 0 && c.y === 0 ? "" : `translate3d(${c.x.toFixed(1)}px, ${c.y.toFixed(1)}px, 0)`;
        rafRef.current = 0;
        return;
      }
      pill.style.transform = `translate3d(${c.x.toFixed(1)}px, ${c.y.toFixed(1)}px, 0)`;
      rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
  }, []);

  const onEnter = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== "mouse" || reducedRef.current) return;
    boxRef.current = event.currentTarget.getBoundingClientRect();
  };

  const follow = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== "mouse" || reducedRef.current) return;
    const box = boxRef.current ?? (boxRef.current = event.currentTarget.getBoundingClientRect());
    targetRef.current.x = event.clientX - box.left - box.width / 2;
    targetRef.current.y = event.clientY - box.top - box.height / 2;
    schedule();
  };

  const recentre = () => {
    boxRef.current = null;
    if (reducedRef.current) return;
    targetRef.current.x = 0;
    targetRef.current.y = 0;
    schedule();
  };

  const avif = small ? work.posterSmallAvif : work.posterAvif;
  const webp = small ? work.posterSmallWebp : work.posterWebp;
  const jpg = small ? work.posterSmall : work.poster;

  return (
    <>
      <button
        type="button"
        className={cn("play-preview", className)}
        style={{ aspectRatio: `${work.width} / ${work.height}` }}
        aria-label={`播放《${work.title}》`}
        onClick={() => setOpen(true)}
        onPointerEnter={onEnter}
        onPointerMove={follow}
        onPointerLeave={recentre}
      >
        <picture>
          {avif && <source srcSet={avif} type="image/avif" />}
          {webp && <source srcSet={webp} type="image/webp" />}
          <img
            src={jpg}
            alt=""
            width={work.width}
            height={work.height}
            loading={lazy && !priority ? "lazy" : undefined}
            decoding="async"
            fetchPriority={priority ? "high" : undefined}
          />
        </picture>
        <span ref={pillRef} className="play-cursor" aria-hidden="true">
          <svg viewBox="0 0 12 14"><path d="M0.9375 13.2422C1.25 13.2422 1.51562 13.1172 1.82812 12.9375L10.9375 7.67188C11.5859 7.28906 11.8125 7.03906 11.8125 6.625C11.8125 6.21094 11.5859 5.96094 10.9375 5.58594L1.82812 0.3125C1.51562 0.132812 1.25 0.015625 0.9375 0.015625C0.359375 0.015625 0 0.453125 0 1.13281V12.1172C0 12.7969 0.359375 13.2422 0.9375 13.2422Z" /></svg>
          播放
        </span>
      </button>
      <noscript><a className="inline-link" href={work.video}>直接打开视频</a></noscript>
      {open && <VideoPopover work={work} onClose={close} notesLink={notesLink} />}
    </>
  );
}
