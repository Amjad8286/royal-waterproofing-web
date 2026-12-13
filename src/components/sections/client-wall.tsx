"use client";

import { useId, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { buttonClasses } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Logos shown before "Show all": about four rows on a phone, five on a tablet. */
const COLLAPSED = { phone: 10, tablet: 15 };

const subscribe = () => () => {};

/**
 * Our work's client wall: the logos as a centred cloud (each sized by optical
 * weight, so rows balance without a grid and a short last row sits centred),
 * then the clients without a logo as a typographic list. Everything is in the
 * HTML and visible without JavaScript. Once hydrated, phones and tablets show
 * the first few logos with a button for the rest; desktops show everything.
 */
export function ClientWall({
  logos,
  names,
  namesTitle,
  className,
}: {
  logos: ReactNode[];
  names: string[];
  namesTitle: string;
  className?: string;
}) {
  const wallId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const [expanded, setExpanded] = useState(false);
  const total = logos.length + names.length;
  const collapsible = hydrated && total > COLLAPSED.phone;
  const collapsed = collapsible && !expanded;

  const toggle = () => {
    setExpanded(!expanded);
    // Collapsing removes rows above the button; bring it back into view.
    if (expanded) requestAnimationFrame(() => buttonRef.current?.scrollIntoView({ block: "nearest" }));
  };

  return (
    <div className={className}>
      <div id={wallId}>
        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-6 sm:gap-x-12 sm:gap-y-9 lg:gap-x-14 lg:gap-y-10">
          {logos.map((logo, i) => (
            <li
              key={i}
              className={cn(
                "group flex h-14 max-w-[42%] items-center justify-center sm:h-16 sm:max-w-none",
                collapsed && i >= COLLAPSED.tablet && "max-lg:hidden",
                collapsed && i >= COLLAPSED.phone && i < COLLAPSED.tablet && "max-sm:hidden",
              )}
            >
              {logo}
            </li>
          ))}
        </ul>
        {names.length > 0 ? (
          <div className={cn("mt-12 border-t border-concrete-300 pt-8 lg:mt-14", collapsed && "max-lg:hidden")}>
            <h3 className="label text-ink-muted">{namesTitle}</h3>
            <ul className="mt-5 columns-2 gap-x-8 sm:columns-3 lg:columns-4">
              {names.map((name) => (
                <li
                  key={name}
                  className="break-inside-avoid py-1.5 font-heading text-[0.9375rem] leading-snug font-semibold tracking-[0.04em] text-navy-900 uppercase"
                >
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
      {collapsible ? (
        <button
          ref={buttonRef}
          type="button"
          aria-expanded={expanded}
          aria-controls={wallId}
          onClick={toggle}
          className={cn(buttonClasses({ variant: "outline" }), "mt-8 w-full sm:w-auto lg:hidden")}
        >
          {expanded ? "Show fewer clients" : `Show all ${total} clients`}
          <ChevronDown className={cn("size-4 transition-transform duration-200", expanded && "rotate-180")} aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}
