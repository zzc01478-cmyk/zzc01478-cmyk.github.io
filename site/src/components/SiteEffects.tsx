"use client";

import { useEffect } from "react";

// Old /works/#case anchors from the job-seeking site now live on the two case pages.
const MOVED_CASES: Record<string, string> = {
  nv: "/works/nv-guse/",
  iteration: "/works/nv-guse/#iteration",
  koc: "/works/nv-guse/#koc",
  shoe: "/works/sucai-fangfa/#shoe",
  matrix: "/works/sucai-fangfa/#matrix",
};

const SKIP_PREFETCH = /^\/(tools|media|cpa|monitor|image-playground|s)(\/|$)/;

/**
 * Page-wide behavior that decorates server-rendered markup:
 * - Zero-flash scroll reveal (above-the-fold hero stays visible immediately before body.is-loaded)
 * - Image load/error states
 * - Focus for #hash targets and legacy /works/#anchor redirect
 * - Lightweight hover/touch prefetch fallback when Speculation Rules API is unsupported
 */
export function SiteEffects() {
  useEffect(() => {
    if (window.location.pathname === "/works/") {
      const moved = MOVED_CASES[window.location.hash.slice(1)];
      if (moved) {
        window.location.replace(moved);
        return;
      }
    }

    const cleanups: (() => void)[] = [];

    // 1. Mark above-the-fold reveal targets visible BEFORE adding body.is-loaded so LCP never flashes.
    document.querySelectorAll(".hero, .section").forEach((scope) => {
      scope.querySelectorAll<HTMLElement>("[data-reveal]").forEach((node, index) => {
        node.style.setProperty("--reveal-index", String(Math.min(index, 4)));
      });
    });

    const reveal = [...document.querySelectorAll<HTMLElement>("[data-reveal]")];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const vh = window.innerHeight || 900;

    const pending: HTMLElement[] = [];
    for (const node of reveal) {
      if (reduced || node.closest(".hero") || node.getBoundingClientRect().top < vh * 0.96) {
        node.classList.add("is-visible");
      } else {
        pending.push(node);
      }
    }

    document.body.classList.add("is-loaded");

    if (pending.length && "IntersectionObserver" in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.01, rootMargin: "0px 0px 260px 0px" });
      pending.forEach((node) => observer.observe(node));
      cleanups.push(() => observer.disconnect());
    } else {
      pending.forEach((node) => node.classList.add("is-visible"));
    }

    // 2. Image loading and broken-image fallback states.
    document.querySelectorAll<HTMLImageElement>("img").forEach((image) => {
      if (image.closest("[aria-hidden='true']")) return;
      const host = image.closest("figure") ?? image.parentElement;
      if (!host) return;
      const finish = () => {
        host.classList.remove("is-image-loading");
        host.removeAttribute("aria-busy");
      };
      const fail = () => {
        finish();
        if (host.querySelector(".image-error")) return;
        host.classList.add("has-image-error");
        const fallback = document.createElement("span");
        fallback.className = "image-error";
        fallback.textContent = image.getAttribute("alt") || "图片暂时无法加载";
        host.insertBefore(fallback, host.querySelector("figcaption"));
      };
      if (!image.complete) {
        host.classList.add("is-image-loading");
        host.setAttribute("aria-busy", "true");
        image.addEventListener("load", finish, { once: true });
      }
      image.addEventListener("error", fail);
      if (image.complete && image.naturalWidth === 0) fail();
    });

    // 3. Focus management for in-page #hash links.
    const focusHash = () => {
      if (!window.location.hash) return;
      let id: string;
      try {
        id = decodeURIComponent(window.location.hash.slice(1));
      } catch {
        return;
      }
      document.getElementById(id)?.focus({ preventScroll: true });
    };
    const onClick = (event: MouseEvent) => {
      if ((event.target as Element | null)?.closest("a[href^='#']")) requestAnimationFrame(focusHash);
    };
    document.addEventListener("click", onClick);
    window.addEventListener("hashchange", focusHash);
    requestAnimationFrame(focusHash);
    cleanups.push(() => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("hashchange", focusHash);
    });

    // 4. Hover/touchstart HTML prefetch fallback for browsers without Speculation Rules API.
    const supportsSpeculation =
      typeof HTMLScriptElement !== "undefined" &&
      "supports" in HTMLScriptElement &&
      typeof HTMLScriptElement.supports === "function" &&
      HTMLScriptElement.supports("speculationrules");
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const allowPrefetch = !supportsSpeculation && !conn?.saveData && conn?.effectiveType !== "2g";

    if (allowPrefetch) {
      const prefetched = new Set<string>();
      const warm = (event: Event) => {
        const anchor = (event.target as Element | null)?.closest<HTMLAnchorElement>("a[href]");
        if (!anchor) return;
        const raw = anchor.getAttribute("href");
        if (!raw || raw.startsWith("#") || raw.startsWith("mailto:")) return;
        let url: URL;
        try {
          url = new URL(anchor.href, window.location.href);
        } catch {
          return;
        }
        if (url.origin !== window.location.origin) return;
        if (url.pathname === window.location.pathname || SKIP_PREFETCH.test(url.pathname)) return;
        const key = url.pathname + url.search;
        if (prefetched.has(key)) return;
        prefetched.add(key);
        const link = document.createElement("link");
        link.rel = "prefetch";
        link.as = "document";
        link.href = key;
        document.head.appendChild(link);
      };
      document.addEventListener("pointerenter", warm, { capture: true, passive: true });
      document.addEventListener("touchstart", warm, { capture: true, passive: true });
      cleanups.push(() => {
        document.removeEventListener("pointerenter", warm, { capture: true });
        document.removeEventListener("touchstart", warm, { capture: true });
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
