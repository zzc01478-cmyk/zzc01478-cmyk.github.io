"use client";

import { useState } from "react";
import type { WorkCardData } from "@/lib/works";

/**
 * Poster strip where the active work widens and shows its title (after Skiper UI skiper52).
 * Driven purely by CSS flex-grow transitions — zero animation library overhead.
 */
export function HoverExpand({ works }: { works: WorkCardData[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="hover-expand">
      {works.map((work, index) => {
        const isActive = active === index;
        return (
          <a
            key={work.slug}
            href={work.url}
            className={isActive ? "hover-expand-item is-active" : "hover-expand-item"}
            aria-label={`${work.title}，${work.model} · ${work.date}`}
            onMouseEnter={() => setActive(index)}
            onFocus={() => setActive(index)}
            onPointerDown={(event) => {
              if (event.pointerType === "touch" && !isActive) {
                // Keep the tap from navigating; the next tap on the opened poster does.
                event.currentTarget.dataset.opening = "1";
                setActive(index);
              }
            }}
            onClick={(event) => {
              if (event.currentTarget.dataset.opening) {
                delete event.currentTarget.dataset.opening;
                event.preventDefault();
              }
            }}
          >
            <picture>
              {work.posterSmallAvif && <source srcSet={work.posterSmallAvif} type="image/avif" />}
              {work.posterSmallWebp && <source srcSet={work.posterSmallWebp} type="image/webp" />}
              <img src={work.posterSmall} alt="" width={work.width} height={work.height} loading="lazy" decoding="async" />
            </picture>
            <span className="hover-expand-shade" aria-hidden="true" />
            <span className="hover-expand-caption" aria-hidden="true">
              <span className="hover-expand-title">{work.title}</span>
              <span className="hover-expand-meta">{work.model} · {work.date}</span>
            </span>
          </a>
        );
      })}
    </div>
  );
}
