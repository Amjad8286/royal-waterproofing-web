import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/layout/section-header";
import { QuotationAnatomy } from "@/components/illustrations/quotation-anatomy";
import { Icon } from "@/components/ui/icon";
import { PlaceholderBadge } from "@/components/ui/placeholder-badge";
import { differentiators, site } from "@/config/site";
import { climateFacts } from "@/content/climate";
import { quotationAnatomy } from "@/content/quotation";
import { isShown } from "@/lib/samples";
import { cn } from "@/lib/utils";
import type { ProcessStep } from "@/types/content";

/** The process as a compact numbered strip: five columns on desktop, a vertical timeline on phones. */
export function ProcessStrip({
  steps,
  tone = "dark",
  titlesOnPhones = false,
  className,
}: {
  steps: ProcessStep[];
  tone?: "dark" | "light";
  /** Phones show just the step names (for the home page, where the full steps are a link away). */
  titlesOnPhones?: boolean;
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <ol className={cn("grid gap-0 md:grid-cols-5 md:gap-6", className)}>
      {steps.map((step, i) => (
        <li key={step.title} className={cn("relative flex gap-5 last:pb-0 md:block md:pb-0", titlesOnPhones ? "items-center pb-4 sm:items-start sm:pb-7" : "pb-7")}>
          {/* The connecting line: down the left on phones, across the top on wider screens. */}
          <span
            aria-hidden="true"
            className={cn(
              "absolute top-9 bottom-0 left-[1.125rem] w-px md:top-[1.125rem] md:right-[-1.5rem] md:bottom-auto md:left-9 md:h-px md:w-auto",
              i === steps.length - 1 && "hidden",
              dark ? "bg-white/20" : "bg-concrete-300",
            )}
          />
          <span
            aria-hidden="true"
            className={cn(
              "tabular relative flex size-9 shrink-0 items-center justify-center rounded-full font-heading text-[0.9375rem] font-bold",
              dark ? "bg-wave-300 text-navy-900" : "bg-navy-900 text-white",
            )}
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className="md:mt-5">
            <h3 className={cn("text-h4", dark ? "text-white" : "text-navy-900")}>{step.title}</h3>
            <p className={cn("mt-2 text-small", dark ? "text-white/75" : "text-ink-muted", titlesOnPhones && "max-sm:hidden")}>
              {step.short ?? step.description}
              {step.timing && isShown(step.timing) ? (
                <span className="block pt-1 font-semibold">
                  {step.timing.value} <PlaceholderBadge show={step.timing.placeholder} />
                </span>
              ) : null}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** The link from every process strip to the page that explains the process in full. */
export function HowWeWorkLink({ tone = "light", className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <Link
      href="/how-we-work"
      className={cn(
        "inline-flex min-h-11 items-center gap-2 font-semibold underline-offset-[6px] hover:underline",
        tone === "dark" ? "text-wave-300 hover:text-white" : "text-royal-700 hover:text-royal-800",
        className,
      )}
    >
      How we work, step by step
      <ArrowRight aria-hidden="true" className="size-4" />
    </Link>
  );
}

/** The four Mumbai climate facts, one line each. General facts, no claims about the company. */
export function ClimateStrip({ className }: { className?: string }) {
  return (
    <div className={cn("grid gap-6 lg:grid-cols-12 lg:items-start lg:gap-10", className)}>
      <h3 className="text-h4 text-white lg:col-span-3 xl:col-span-2">Built for {site.market.primaryCity}</h3>
      <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-4 xl:col-span-10">
        {climateFacts.map((fact) => (
          <li key={fact.id} className="flex gap-3 text-white/85">
            <Icon name={fact.icon} className="mt-0.5 size-5 shrink-0 text-wave-300" />
            <span className="text-small">{fact.short}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The three ways of working the home page leads with (all in `differentiators`). */
const featured = ["Diagnosis before quoting", "Engineer-supervised, on record", "Tested before handover"];

/**
 * Home: "Diagnosed first. Fixed properly." — the process, what the written
 * quotation covers, three ways of working and the climate, in one navy band
 * (replacing Why us, Built for Mumbai and How it works).
 */
export function HowWeWorkBand({ steps }: { steps: ProcessStep[] }) {
  const points = featured.flatMap((title) => differentiators.filter((item) => item.title === title));
  return (
    <Section tone="navy" labelledBy="how-we-work-title">
      {/* Large screens: the link sits at the end of the header row, like the other home sections' actions.
          Smaller screens: under the steps it leads to. */}
      <div className="lg:flex lg:items-end lg:justify-between lg:gap-10">
        <SectionHeader
          variant="band"
          tone="dark"
          id="how-we-work-title"
          eyebrow="How we work"
          title={site.tagline}
          intro="Most leaks that keep coming back were repaired at the stain, not where the water was getting in. So every job starts the same way."
        />
        <HowWeWorkLink tone="dark" className="hidden shrink-0 lg:inline-flex" />
      </div>
      <ProcessStrip steps={steps} titlesOnPhones className="mt-10 lg:mt-12" />
      <HowWeWorkLink tone="dark" className="mt-6 sm:mt-8 lg:hidden" />

      <div className="mt-8 grid gap-8 border-t border-white/15 pt-8 sm:mt-10 sm:gap-10 sm:pt-10 lg:grid-cols-12 lg:gap-12">
        <QuotationAnatomy wideList className="hidden sm:grid lg:col-span-8" />
        {/* Phones: the quotation's six parts in a line; /how-we-work shows the full anatomy. */}
        <div className="sm:hidden">
          <h3 className="text-h4 text-white">{quotationAnatomy.title}</h3>
          <p className="mt-2 text-white/80">{quotationAnatomy.items.map((item) => item.label).join(" · ")}.</p>
          <Link
            href="/how-we-work#quotation"
            className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold text-wave-300 underline-offset-[6px] hover:text-white hover:underline"
          >
            What each part covers
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <div className="lg:col-span-4 lg:border-l lg:border-white/15 lg:pl-10">
          <ul className="hairline-rows-dark hairline-rows">
            {points.map((point) => (
              <li key={point.title} className="flex gap-4 py-5 first:pt-0 last:pb-0">
                <Icon name={point.icon} className="mt-1 size-5 shrink-0 text-wave-300" />
                <div>
                  <h3 className="text-h4 text-white">{point.title}</h3>
                  <p className="mt-1.5 text-small text-white/75">{point.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <ClimateStrip className="mt-8 border-t border-white/15 pt-8 sm:mt-10" />
    </Section>
  );
}
