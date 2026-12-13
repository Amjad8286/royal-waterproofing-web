import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Container } from "./container";

export type SectionTone = "white" | "quiet" | "concrete" | "navy" | "deep";

/**
 * Surfaces: white for reading, concrete-50/100 for quiet bands, navy-900/950 for
 * the few anchor moments (hero, proof, process, closing). `--section-bg` lets
 * children (e.g. ring cut-outs) match whatever background they sit on.
 */
const tones: Record<SectionTone, string> = {
  white: "bg-white [--section-bg:var(--color-white)]",
  quiet: "bg-concrete-50 [--section-bg:var(--color-concrete-50)]",
  concrete: "bg-concrete-100 [--section-bg:var(--color-concrete-100)]",
  navy: "tone-navy bg-navy-900 text-white [--section-bg:var(--color-navy-900)]",
  deep: "tone-navy bg-navy-950 text-white [--section-bg:var(--color-navy-950)]",
};

/** Three rhythms, so bands differ in weight as well as colour. `tight` is the old name for `compact`. */
const spacings = {
  default: "py-16 sm:py-20 lg:py-24",
  compact: "py-12 sm:py-14 lg:py-16",
  tight: "py-12 sm:py-14 lg:py-16",
  none: "",
};

export function Section({
  children,
  tone = "white",
  spacing = "default",
  id,
  labelledBy,
  className,
  containerClassName,
}: {
  children: ReactNode;
  tone?: SectionTone;
  spacing?: keyof typeof spacings;
  id?: string;
  labelledBy?: string;
  className?: string;
  containerClassName?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn(tones[tone], spacings[spacing], className)}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
