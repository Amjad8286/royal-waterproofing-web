import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteImage } from "@/components/media/site-image";
import { cn } from "@/lib/utils";
import type { Sector } from "@/types/content";

/**
 * Home: who the company works for, as large photo tiles with a title and one
 * line. Phones: a sideways-scrolling row. The text sits on a navy gradient that
 * is at least 60% opaque wherever text is, so it stays readable on any photo.
 */
export function SectorPhotoTiles({ sectors, className }: { sectors: Sector[]; className?: string }) {
  return (
    <ul
      className={cn(
        "swipe-row -mx-4 grid scroll-px-4 auto-cols-[78%] grid-flow-col gap-3 px-4 sm:mx-0 sm:auto-cols-auto sm:grid-flow-row sm:grid-cols-2 sm:px-0 lg:grid-cols-5",
        className,
      )}
    >
      {sectors.map((sector) => (
        <li key={sector.id}>
          <Link
            href={`/projects#${sector.id}`}
            className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-md bg-navy-900 p-5 text-white lg:aspect-[4/5]"
          >
            <SiteImage
              image={sector.image}
              alt=""
              fill
              sizes="(min-width: 1280px) 15rem, (min-width: 1024px) 19vw, (min-width: 640px) 48vw, 78vw"
              className="absolute inset-0"
              imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(to_top,color-mix(in_srgb,var(--color-navy-950)_88%,transparent)_0%,color-mix(in_srgb,var(--color-navy-950)_70%,transparent)_45%,transparent_75%)]"
            />
            <span className="relative">
              <span className="flex items-center justify-between gap-3 font-heading text-h4 font-bold">
                {sector.title}
                <ArrowRight aria-hidden="true" className="size-5 shrink-0 text-wave-300 transition-transform group-hover:translate-x-1" />
              </span>
              <span className="mt-1.5 block text-small text-white/85">{sector.summary}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
