"use client";

import { Children, cloneElement, isValidElement, useId, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { buttonClasses } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const subscribe = () => () => {};

/**
 * A long list that shows its first few items, with a button for the rest.
 * Every item is server HTML and stays visible without JavaScript; the list only
 * collapses once hydrated, so search engines and no-JS visitors see it all.
 */
export function CollapsibleList({
  children,
  initial,
  moreLabel,
  lessLabel,
  className,
  buttonClassName,
}: {
  /** The <li> items. */
  children: ReactNode;
  /** How many items show while collapsed. */
  initial: number;
  moreLabel: string;
  lessLabel: string;
  className?: string;
  buttonClassName?: string;
}) {
  const listId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const [expanded, setExpanded] = useState(false);
  const items = Children.toArray(children);
  const collapsible = hydrated && items.length > initial + 2;
  const collapsed = collapsible && !expanded;

  const toggle = () => {
    setExpanded(!expanded);
    if (expanded) requestAnimationFrame(() => buttonRef.current?.scrollIntoView({ block: "nearest" }));
  };

  return (
    <>
      <ul id={listId} className={className}>
        {/* Collapsed items stay in the page, hidden, so they're still found by search and by find-in-page once shown. */}
        {items.map((item, i) =>
          collapsed && i >= initial && isValidElement<{ className?: string }>(item)
            ? cloneElement(item, { className: cn(item.props.className, "hidden") })
            : item,
        )}
      </ul>
      {collapsible ? (
        <button
          ref={buttonRef}
          type="button"
          aria-expanded={expanded}
          aria-controls={listId}
          onClick={toggle}
          className={cn(buttonClasses({ variant: "outline" }), "mt-8 w-full sm:w-auto", buttonClassName)}
        >
          {expanded ? lessLabel : moreLabel}
          <ChevronDown className={cn("size-4 transition-transform duration-200", expanded && "rotate-180")} aria-hidden="true" />
        </button>
      ) : null}
    </>
  );
}
