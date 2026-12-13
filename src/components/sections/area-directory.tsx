import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ZoneMap } from "@/components/media/zone-map";
import { Tabs } from "@/components/ui/tabs";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { site } from "@/config/site";
import { trackAttrs } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { whatsappMessage, whatsappUrl } from "@/lib/whatsapp";
import type { Area } from "@/types/content";

/** Areas grouped by zone, in the order the zones first appear in the content. */
function byZone(areas: Area[]) {
  const zones = new Map<string, Area[]>();
  for (const area of areas) zones.set(area.zone, [...(zones.get(area.zone) ?? []), area]);
  return [...zones.entries()].map(([zone, list]) => ({ zone, areas: list }));
}

/**
 * Areas as text links under zone tabs (every link in the HTML), beside the
 * schematic zone map, with a way to ask about anywhere else.
 */
export function AreaDirectory({ areas, className }: { areas: Area[]; className?: string }) {
  const zones = byZone(areas);
  const footprint = site.market.projectFootprint;
  return (
    <div className={cn("min-w-0", className)}>
      {/* The tab row spans the full width, so all four zones fit on a laptop; the map sits beside the panels. */}
      <Tabs
        label="Zones"
        panelClassName="pt-6"
        aside={
          <>
            <ZoneMap className="max-w-xs" />
            <p className="mt-3 text-small text-ink-muted">Schematic, not to scale.</p>
          </>
        }
        items={zones.map(({ zone, areas: list }) => ({
          id: zone.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
          label: `${zone} (${list.length})`,
          panel: (
            <ul className="grid gap-x-8 sm:grid-cols-2">
              {list.map((area) => (
                <li key={area.slug} className="border-b border-concrete-300">
                  <Link
                    href={`/service-areas/${area.slug}`}
                    className="group flex min-h-12 items-center justify-between gap-3 py-3 font-semibold text-navy-900 hover:text-royal-700"
                  >
                    {area.name}
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 shrink-0 text-royal-700 transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          ),
        }))}
        after={
          <>
            <div className="mt-10 flex flex-col gap-4 border-l-2 border-wave-500 pl-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-ink">
                <strong className="font-semibold text-navy-900">Don&apos;t see your area?</strong> Ask us — larger jobs can often
                be arranged further afield.
                {footprint.length > 0 ? (
                  <span className="mt-1 block text-small text-ink-muted">
                    Our projects have also taken us to {footprint.slice(0, -1).join(", ")} and {footprint.at(-1)}.
                  </span>
                ) : null}
              </p>
              <a
                href={whatsappUrl(whatsappMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 font-semibold text-royal-700 underline-offset-[6px] hover:underline"
                {...trackAttrs("whatsapp_click", "home-areas")}
              >
                <WhatsAppIcon className="size-4 text-whatsapp-dark" />
                Ask on WhatsApp
              </a>
            </div>
            <Link
              href="/service-areas"
              className="mt-6 inline-flex items-center gap-2 font-semibold text-royal-700 underline-offset-[6px] hover:underline"
            >
              All service areas
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </>
        }
      />
    </div>
  );
}
