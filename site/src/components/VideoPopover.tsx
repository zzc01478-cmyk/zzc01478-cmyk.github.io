"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { VideoPlayer } from "@/components/VideoPlayer";
import type { WorkCardData } from "@/lib/works";

/**
 * Full-screen player that opens out of the poster with a pure CSS clip-path reveal (after Skiper UI skiper67).
 * Modal, portalled to <body> so it stays outside the inert page: Escape or the backdrop closes it, focus returns to trigger.
 */
export function VideoPopover({ work, onClose, notesLink = true }: { work: WorkCardData; onClose: () => void; notesLink?: boolean }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const shell = document.querySelector<HTMLElement>(".site-shell");
    const trigger = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    if (shell) shell.inert = true;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      if (shell) shell.inert = false;
      document.body.style.overflow = overflow;
      trigger?.focus();
    };
  }, [onClose]);

  return createPortal(
    <div className="video-popover" role="dialog" aria-modal="true" aria-label={`播放《${work.title}》`}>
      <div className="video-popover-backdrop" onClick={onClose} />
      <div
        className="video-popover-frame"
        style={{ aspectRatio: `${work.width} / ${work.height}`, "--r": work.width / work.height } as React.CSSProperties}
      >
        <VideoPlayer src={work.video!} poster={work.poster} width={work.width} height={work.height} title={work.title} autoPlay />
      </div>
      <div className="video-popover-bar">
        {notesLink ? <a href={work.url}>看《{work.title}》的制作笔记</a> : <span>{work.title}</span>}
        <button ref={closeRef} type="button" onClick={onClose}>关闭</button>
      </div>
    </div>,
    document.body,
  );
}
