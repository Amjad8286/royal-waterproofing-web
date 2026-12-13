import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Icon } from "@/components/ui/icon";
import { serviceName } from "@/lib/content";
import { cn } from "@/lib/utils";
import type { Sector } from "@/types/content";

/**
 * Our work: the kinds of building we work on, as editorial rows — what each
 * job usually involves and the services it draws on. No photos (the home
 * page's sector tiles have them), so no photo appears on two templates.
 * Each row's id matches the home tiles' links (/projects#housing-societies).
 */
export function SectorRows({ sectors, className }: { sectors: Sector[]; className?: string }) {
  return (
    <ol className={cn("border-b border-concrete-300", className)}>
      {sectors.map((sector, i) => (
        <li
          key={sector.id}
          id={sector.id}
          className="grid gap-5 border-t border-concrete-300 py-8 md:grid-cols-12 md:gap-8 lg:py-10"
        >
          <div className="flex items-start gap-4 md:col-span-4">
            <span className="label tabular mt-1.5 w-6 shrink-0 text-royal-700">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <Icon name={sector.icon} className="size-6 text-royal-700" />
              <h3 className="mt-3 text-h3">{sector.title}</h3>
            </div>
          </div>
          <div className="md:col-span-5">
            <p className="text-ink">{sector.description}</p>
            <h4 className="label mt-5 text-ink-muted">Typical work</h4>
            <ul className="mt-2 space-y-1.5">
              {sector.scope.map((item) => (
                <li key={item} className="flex gap-3 text-ink">
                  <span aria-hidden="true" className="mt-[0.65em] size-1.5 shrink-0 rotate-45 bg-wave-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-3">
            <h4 className="label text-ink-muted">Services</h4>
            <ul className="mt-2">
              {sector.services.map((slug) => (
                <li key={slug}>
                  <Link href={`/services/${slug}`} className="group inline-block py-2.5 font-semibold text-royal-700 md:py-2">
                    <span className="underline-offset-4 group-hover:underline">{serviceName(slug)}</span>
                    <ArrowRight aria-hidden="true" className="ml-1.5 inline size-4 align-[-0.15em]" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}
