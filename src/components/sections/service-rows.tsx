import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Tabs } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import type { Service } from "@/types/content";

/** Services as rows: name, one-line benefit and an arrow, divided by hairlines. */
export function ServiceRows({ services, className }: { services: Service[]; className?: string }) {
  return (
    <ul className={cn("hairline-rows border-y border-concrete-300", className)}>
      {services.map((service) => (
        <li key={service.slug}>
          <Link
            href={`/services/${service.slug}`}
            className="group grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-1 py-5 sm:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_auto] sm:items-center sm:gap-x-8 sm:py-6"
          >
            <span className="font-heading text-h4 font-bold text-navy-900 group-hover:text-royal-700 lg:text-[1.5rem]">
              {service.name}
            </span>
            <ArrowRight
              aria-hidden="true"
              className="row-span-2 size-5 self-center text-royal-700 transition-transform duration-200 group-hover:translate-x-1 sm:order-last sm:row-span-1"
            />
            <span className="col-start-1 text-ink-muted sm:col-start-auto">{service.summary}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** The home page's services: the three groups as tabs, every panel in the HTML. */
export function ServiceGroupTabs({
  groups,
  className,
}: {
  groups: { id: string; label: string; description: string; services: Service[] }[];
  className?: string;
}) {
  return (
    <Tabs
      label="Service groups"
      className={className}
      panelClassName="pt-6"
      items={groups.map((group) => ({
        id: group.id,
        label: group.label,
        panel: (
          <>
            <p className="max-w-2xl text-ink-muted">{group.description}</p>
            <ServiceRows services={group.services} className="mt-4" />
          </>
        ),
      }))}
    />
  );
}
