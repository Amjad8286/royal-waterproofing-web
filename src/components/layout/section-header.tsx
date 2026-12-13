import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Eyebrow } from "./section-heading";

export type SectionHeaderVariant = "stacked" | "split" | "rail" | "band" | "compact";

/**
 * Section headers in five shapes, so sections don't all open the same way:
 * - `stacked` — title with the intro under it (the default reading layout).
 * - `split` — title on the left, intro and action on the right, aligned to the baseline.
 * - `rail` — a narrow label column (e.g. "01" or a short label) beside the title and intro.
 * - `band` — a large tagline for navy bands (h2 set near display size).
 * - `compact` — a small title with an inline action, for strips.
 * Eyebrows are optional: use about one per screen, only where they add context.
 */
export function SectionHeader({
  variant = "stacked",
  id,
  eyebrow,
  rail,
  title,
  intro,
  action,
  tone = "light",
  as: Tag = "h2",
  className,
}: {
  variant?: SectionHeaderVariant;
  id?: string;
  eyebrow?: ReactNode;
  /** `rail` variant: the label in the narrow column. */
  rail?: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  action?: ReactNode;
  tone?: "light" | "dark";
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  const dark = tone === "dark";
  const introClass = cn("text-lead", dark ? "text-white/80" : "text-ink");
  const eyebrowNode = eyebrow ? (
    <Eyebrow tone={tone} className="mb-4">
      {eyebrow}
    </Eyebrow>
  ) : null;

  if (variant === "split") {
    return (
      <div className={cn("grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10", className)}>
        <div className="lg:col-span-6">
          {eyebrowNode}
          <Tag id={id} className={cn("text-h2", dark && "text-white")}>
            {title}
          </Tag>
        </div>
        {intro || action ? (
          <div className="flex flex-col items-start gap-5 lg:col-span-5 lg:col-start-8">
            {intro ? <p className={cn(introClass, "max-w-xl")}>{intro}</p> : null}
            {action}
          </div>
        ) : null}
      </div>
    );
  }

  if (variant === "rail") {
    return (
      <div className={cn("grid gap-4 md:grid-cols-12 md:gap-10", className)}>
        <div className="md:col-span-3">
          {rail ? <p className={cn("label tabular pt-2", dark ? "text-wave-300" : "text-royal-700")}>{rail}</p> : null}
        </div>
        <div className="md:col-span-9">
          <Tag id={id} className={cn("text-h2", dark && "text-white")}>
            {title}
          </Tag>
          {intro ? <p className={cn(introClass, "mt-5 max-w-2xl")}>{intro}</p> : null}
          {action ? <div className="mt-6">{action}</div> : null}
        </div>
      </div>
    );
  }

  if (variant === "band") {
    return (
      <div className={cn("max-w-4xl", className)}>
        {eyebrowNode}
        <Tag
          id={id}
          className={cn("text-h1 xl:text-[4rem] xl:leading-[1.02]", dark ? "text-white" : "text-navy-900")}
        >
          {title}
        </Tag>
        {intro ? <p className={cn(introClass, "mt-6 max-w-2xl")}>{intro}</p> : null}
        {action ? <div className="mt-8">{action}</div> : null}
      </div>
    );
  }

  if (variant === "compact") {
    return (
      <div className={cn("flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3", className)}>
        <div className="max-w-2xl">
          <Tag id={id} className={cn("text-h3", dark && "text-white")}>
            {title}
          </Tag>
          {intro ? <p className={cn("mt-2", dark ? "text-white/75" : "text-ink-muted")}>{intro}</p> : null}
        </div>
        {action}
      </div>
    );
  }

  return (
    <div className={cn("max-w-3xl", className)}>
      {eyebrowNode}
      <Tag id={id} className={cn("text-h2", dark && "text-white")}>
        {title}
      </Tag>
      {intro ? <p className={cn(introClass, "mt-5 max-w-2xl")}>{intro}</p> : null}
      {action ? <div className="mt-7">{action}</div> : null}
    </div>
  );
}
