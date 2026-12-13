"use client";

import { useId, useRef, useState, useSyncExternalStore, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface TabItem {
  id: string;
  label: string;
  /** Server-rendered panel content. */
  panel: ReactNode;
}

const subscribe = () => () => {};

/**
 * Tabs that never hide content from crawlers or no-JS visitors: every panel is
 * in the HTML. Before hydration the panels are stacked, each under its own
 * heading; once hydrated, they collapse into tabs (the ClientWall pattern).
 * Keyboard: arrow keys, Home and End move between tabs (automatic activation).
 */
export function Tabs({
  items,
  label,
  tone = "light",
  headingLevel = 3,
  className,
  panelClassName,
  aside,
  after,
}: {
  items: TabItem[];
  /** Accessible name of the tab list. */
  label: string;
  tone?: "light" | "dark";
  /** Heading level for each panel's title in the stacked (no-JS) layout. */
  headingLevel?: 3 | 4;
  className?: string;
  panelClassName?: string;
  /** Shown beside the panels from lg up (under the tab list), e.g. a map. Hidden on smaller screens. */
  aside?: ReactNode;
  /** Shown after the panels, in the same column (whichever tab is selected). */
  after?: ReactNode;
}) {
  const uid = useId();
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const dark = tone === "dark";
  const Heading = headingLevel === 3 ? "h3" : "h4";

  const select = (index: number) => {
    const next = (index + items.length) % items.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const keys: Record<string, () => void> = {
      ArrowRight: () => select(active + 1),
      ArrowDown: () => select(active + 1),
      ArrowLeft: () => select(active - 1),
      ArrowUp: () => select(active - 1),
      Home: () => select(0),
      End: () => select(items.length - 1),
    };
    const action = keys[event.key];
    if (!action) return;
    event.preventDefault();
    action();
  };

  return (
    // min-w-0, so a long tab row scrolls instead of widening a grid or flex parent.
    <div className={cn("min-w-0", className)}>
      {hydrated ? (
        <div
          role="tablist"
          aria-label={label}
          className={cn(
            // Phones: one row that scrolls sideways (scroll-px matches px, so snapping keeps the
            // first tab clear of the edge). Wider screens: the tabs wrap rather than hide off the edge.
            "swipe-row -mx-4 flex scroll-px-4 gap-1 border-b px-4 sm:mx-0 sm:flex-wrap sm:gap-y-1 sm:scroll-px-0 sm:px-0",
            dark ? "border-white/15" : "border-concrete-300",
          )}
        >
          {items.map((item, i) => {
            const selected = i === active;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${uid}-tab-${item.id}`}
                aria-selected={selected}
                aria-controls={`${uid}-panel-${item.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={onKeyDown}
                className={cn(
                  "relative -mb-px shrink-0 whitespace-nowrap px-1 pt-2 pb-4 font-semibold transition-colors first:pl-0 sm:px-0",
                  "mr-6 border-b-2 last:mr-0 sm:mr-8",
                  selected
                    ? cn("border-wave-500", dark ? "text-white" : "text-navy-900")
                    : cn("border-transparent", dark ? "text-white/70 hover:text-white" : "text-ink-muted hover:text-navy-900"),
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      ) : null}
      <div className={aside ? "lg:grid lg:grid-cols-12 lg:gap-12" : undefined}>
        {aside ? <div className="hidden pt-8 lg:col-span-4 lg:block">{aside}</div> : null}
        <div className={aside ? "lg:col-span-8" : undefined}>
          {items.map((item, i) => (
            <div
              key={item.id}
              id={`${uid}-panel-${item.id}`}
              role={hydrated ? "tabpanel" : undefined}
              aria-labelledby={hydrated ? `${uid}-tab-${item.id}` : undefined}
              hidden={hydrated && i !== active}
              tabIndex={hydrated ? 0 : undefined}
              className={cn("focus-visible:outline-offset-4", panelClassName, !hydrated && i > 0 && "mt-12")}
            >
              <Heading className={cn(hydrated ? "sr-only" : "mb-4 text-h4", dark && "text-white")}>{item.label}</Heading>
              {item.panel}
            </div>
          ))}
          {after}
        </div>
      </div>
    </div>
  );
}
