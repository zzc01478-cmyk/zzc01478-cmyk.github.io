"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

const NAV = [
  { href: "/", label: "首页" },
  { href: "/works/", label: "作品" },
  { href: "/about/", label: "关于" },
];

export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const last = useRef(0);
  const scrolledRef = useRef(false);
  const hiddenRef = useRef(false);

  // Mobile: hide the header while scrolling down, bring it back on the way up.
  // Uses matchMedia + ref guards so scrolling causes zero layout reads and zero wasted re-renders.
  useEffect(() => {
    const mobileMq = window.matchMedia("(max-width: 720px)");
    let isMobile = mobileMq.matches;
    let ticking = false;
    last.current = window.scrollY;

    const setScrolledIfChanged = (next: boolean) => {
      if (scrolledRef.current !== next) {
        scrolledRef.current = next;
        setScrolled(next);
      }
    };
    const setHiddenIfChanged = (next: boolean) => {
      if (hiddenRef.current !== next) {
        hiddenRef.current = next;
        setHidden(next);
      }
    };

    const update = () => {
      const y = window.scrollY;
      const diff = y - last.current;
      setScrolledIfChanged(y > 24);
      if (isMobile) {
        if (diff > 8 && y > 120) setHiddenIfChanged(true);
        else if (diff < -8 || y <= 120) setHiddenIfChanged(false);
      } else {
        setHiddenIfChanged(false);
      }
      last.current = y;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    const onMediaChange = (e: MediaQueryListEvent) => {
      isMobile = e.matches;
      if (!isMobile) setHiddenIfChanged(false);
      last.current = window.scrollY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    mobileMq.addEventListener("change", onMediaChange);
    return () => {
      window.removeEventListener("scroll", onScroll);
      mobileMq.removeEventListener("change", onMediaChange);
    };
  }, []);

  const current = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className={cn("site-header", scrolled && "is-scrolled", hidden && "is-hidden")}>
      <div className="wrap">
        <a className="brand" href="/" aria-label="抽纸盒首页"><strong>抽纸盒</strong><span>用 AI 做视频的编导</span></a>
        <nav className="nav-links" aria-label="主导航">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} aria-current={current(item.href) ? "page" : undefined}>{item.label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}
