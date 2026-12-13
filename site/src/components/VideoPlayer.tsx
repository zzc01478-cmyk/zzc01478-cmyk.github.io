"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

type Props = {
  src: string;
  poster: string;
  width: number;
  height: number;
  title: string;
  autoPlay?: boolean;
  className?: string;
};

function formatTime(sec: number) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const s = Math.floor(sec);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/**
 * Zero-dependency dark minimal player (after Skiper UI skiper67).
 * The video never preloads: it only streams once the visitor opens the player or presses play.
 */
export function VideoPlayer({ src, poster, width, height, title, autoPlay, className }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);

  const togglePlay = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused || v.ended) {
      const p = v.play();
      if (p && p.catch) p.catch(() => {});
    } else {
      v.pause();
    }
  }, []);

  const toggleMute = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  }, []);

  const toggleFullscreen = useCallback(() => {
    const el = wrapRef.current;
    const v = videoRef.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (el?.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    } else if (v?.webkitEnterFullscreen) {
      v.webkitEnterFullscreen();
    }
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (autoPlay) {
      const p = v.play();
      if (p && p.catch) p.catch(() => {});
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLButtonElement) return;
      if (e.key === " " || e.key === "k") {
        e.preventDefault();
        togglePlay();
      } else if (e.key === "m") {
        e.preventDefault();
        toggleMute();
      } else if (e.key === "f") {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key === "ArrowRight") {
        v.currentTime = Math.min(v.duration || 0, v.currentTime + 5);
      } else if (e.key === "ArrowLeft") {
        v.currentTime = Math.max(0, v.currentTime - 5);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [autoPlay, toggleFullscreen, toggleMute, togglePlay]);

  return (
    <div ref={wrapRef} className={cn("kami-player", className)} style={{ aspectRatio: `${width} / ${height}` }}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        preload="none"
        playsInline
        width={width}
        height={height}
        aria-label={title}
        onClick={togglePlay}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onDurationChange={(e) => setDuration(e.currentTarget.duration || 0)}
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
      />
      <div className="kami-player-bar" role="group" aria-label="视频播放控制">
        <button type="button" className="kami-player-btn" aria-label={playing ? "暂停" : "播放"} onClick={togglePlay}>
          {playing ? (
            <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="2" width="3.5" height="12" rx="1" /><rect x="9.5" y="2" width="3.5" height="12" rx="1" /></svg>
          ) : (
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9.5-5.5L4 2.5z" /></svg>
          )}
        </button>
        <input
          type="range"
          className="kami-player-range"
          aria-label="播放进度"
          min={0}
          max={duration || 100}
          step={0.1}
          value={duration ? current : 0}
          onChange={(e) => {
            const t = Number(e.target.value);
            if (videoRef.current) videoRef.current.currentTime = t;
            setCurrent(t);
          }}
        />
        <span className="kami-player-time num" aria-live="off">{formatTime(current)} / {formatTime(duration)}</span>
        <button type="button" className="kami-player-btn" aria-label={muted ? "取消静音" : "静音"} onClick={toggleMute}>
          {muted ? (
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 5.5h3l4-3v11l-4-3H2v-5zm9.5 1l3 3m0-3l-3 3" stroke="currentColor" strokeWidth="1.5" fill="none" /></svg>
          ) : (
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 5.5h3l4-3v11l-4-3H2v-5z" /><path d="M11.5 5.2a3.5 3.5 0 010 5.6M13.2 3.4a6 6 0 010 9.2" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" /></svg>
          )}
        </button>
        <button type="button" className="kami-player-btn" aria-label="全屏" onClick={toggleFullscreen}>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 6V2.5H6M10 2.5h3.5V6M13.5 10v3.5H10M6 13.5H2.5V10" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" /></svg>
        </button>
      </div>
    </div>
  );
}
