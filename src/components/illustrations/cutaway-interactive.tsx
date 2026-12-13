"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Keeps the cutaway's markers and its list in step. Everything it touches is
 * server-rendered: without JavaScript the markers are plain links that jump to
 * the list, and the list is an exclusive accordion of <details> that works on
 * its own. With it, a marker opens its answer (bringing it into view on phones,
 * where the list sits under the drawing) and the open answer's marker is
 * highlighted.
 */
export function CutawayInteractive({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const markers = Array.from(root.querySelectorAll<HTMLAnchorElement>("a[data-hotspot]"));
    const items = Array.from(root.querySelectorAll<HTMLDetailsElement>("details[data-hotspot-item]"));

    const sync = () => {
      const open = items.find((item) => item.open)?.dataset.hotspotItem;
      for (const marker of markers) {
        marker.dataset.active = String(marker.dataset.hotspot === open);
      }
    };

    const onClick = (event: MouseEvent) => {
      const marker = (event.target as Element | null)?.closest<HTMLAnchorElement>("a[data-hotspot]");
      if (!marker || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const item = items.find((candidate) => candidate.dataset.hotspotItem === marker.dataset.hotspot);
      if (!item) return;
      event.preventDefault();
      item.open = true;
      sync();
      const box = item.getBoundingClientRect();
      if (box.top < 0 || box.bottom > window.innerHeight) {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        item.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" });
      }
      item.querySelector("summary")?.focus({ preventScroll: true });
    };

    root.addEventListener("click", onClick);
    for (const item of items) item.addEventListener("toggle", sync);
    sync();
    return () => {
      root.removeEventListener("click", onClick);
      for (const item of items) item.removeEventListener("toggle", sync);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
