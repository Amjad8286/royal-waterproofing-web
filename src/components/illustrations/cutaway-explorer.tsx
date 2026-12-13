import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { BuildingCutaway } from "@/components/illustrations/building-cutaway";
import { CutawayInteractive } from "@/components/illustrations/cutaway-interactive";
import type { CutawayHotspot } from "@/content/cutaway";
import { cn } from "@/lib/utils";

/**
 * "Where is the water getting in?": the building cutaway with numbered
 * markers, beside the same hotspots as a crawlable list (symptom → usual cause →
 * how it's fixed → the service). All of it is server HTML; the client leaf only
 * links markers and list together.
 */
export function CutawayExplorer({
  hotspots,
  serviceNames,
  className,
}: {
  hotspots: CutawayHotspot[];
  /** Service names by slug, for the links. */
  serviceNames: Record<string, string>;
  className?: string;
}) {
  return (
    <CutawayInteractive className={cn("grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12", className)}>
      <figure className="lg:sticky lg:top-28 lg:col-span-7">
        <div className="relative overflow-hidden rounded-md border border-concrete-300">
          <BuildingCutaway titleId="cutaway-title" descId="cutaway-desc" />
          {hotspots.map((hotspot, i) => (
            <a
              key={hotspot.id}
              href={`#hotspot-${hotspot.id}`}
              data-hotspot={hotspot.id}
              aria-label={`${i + 1}: ${hotspot.label}`}
              className="tabular absolute flex size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-navy-900 font-heading text-[0.9375rem] font-bold text-white shadow-float transition-[background-color,scale] duration-150 hover:scale-110 hover:bg-royal-700 data-[active=true]:bg-royal-700 data-[active=true]:ring-4 data-[active=true]:ring-wave-300"
              style={{ left: `${hotspot.marker.x}%`, top: `${hotspot.marker.y}%` }}
            >
              {i + 1}
            </a>
          ))}
        </div>
        <figcaption className="mt-3 text-small text-ink-muted">
          A typical society block, cut open on the left. Tap a number to see what goes wrong there.
        </figcaption>
      </figure>

      <div className="hairline-rows border-y border-concrete-300 lg:col-span-5">
        {hotspots.map((hotspot, i) => {
          const service = hotspot.service ? serviceNames[hotspot.service] : undefined;
          return (
            <details
              key={hotspot.id}
              id={`hotspot-${hotspot.id}`}
              name="cutaway-hotspots"
              data-hotspot-item={hotspot.id}
              className="group"
            >
              <summary className="flex cursor-pointer list-none items-center gap-4 py-4 text-navy-900 hover:text-royal-700">
                <span
                  aria-hidden="true"
                  className="tabular flex size-7 shrink-0 items-center justify-center rounded-full bg-navy-900 font-heading text-[0.875rem] font-bold text-white group-open:bg-royal-700"
                >
                  {i + 1}
                </span>
                <span className="font-heading text-h4 font-bold">{hotspot.label}</span>
                <ChevronDown aria-hidden="true" className="ml-auto size-5 shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <div className="pb-6 pl-11">
                <dl className="space-y-3">
                  <div>
                    <dt className="label text-royal-700">What you see</dt>
                    <dd className="mt-1 text-ink">{hotspot.symptom}</dd>
                  </div>
                  <div>
                    <dt className="label text-royal-700">Usual cause</dt>
                    <dd className="mt-1 text-ink">{hotspot.cause}</dd>
                  </div>
                  <div>
                    <dt className="label text-royal-700">How it&apos;s fixed</dt>
                    <dd className="mt-1 text-ink">{hotspot.fix}</dd>
                  </div>
                </dl>
                {hotspot.service && service ? (
                  <Link
                    href={`/services/${hotspot.service}`}
                    className="mt-4 inline-flex items-center gap-2 font-semibold text-royal-700 underline-offset-4 hover:underline"
                  >
                    {service}
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                ) : (
                  <Link
                    href="/contact"
                    className="mt-4 inline-flex items-center gap-2 font-semibold text-royal-700 underline-offset-4 hover:underline"
                  >
                    Ask us about your {hotspot.label.toLowerCase()}
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                )}
              </div>
            </details>
          );
        })}
      </div>
    </CutawayInteractive>
  );
}
