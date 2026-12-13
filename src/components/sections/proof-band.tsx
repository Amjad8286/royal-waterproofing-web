import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/layout/section-header";
import { ClientMark } from "@/components/sections/clients-section";
import { CountUp } from "@/components/ui/count-up";
import type { Client, ProjectRecord, Stat } from "@/types/content";

/**
 * The home page's proof, straight under the hero: confirmed figures, a strip of
 * client logos and a line of recent projects, all from the company's own record.
 * White, because the logos are dark artwork. Each part renders only with real
 * content, and the band disappears if none has any.
 */
export function ProofBand({
  stats,
  logos,
  clientCount,
  projects,
}: {
  stats: Stat[];
  logos: Client[];
  clientCount: number;
  projects: ProjectRecord[];
}) {
  if (stats.length === 0 && logos.length === 0 && projects.length === 0) return null;
  return (
    <Section labelledBy="proof-title" spacing="compact">
      <SectionHeader
        variant="split"
        id="proof-title"
        title="Organisations we've worked for"
        intro="Developers, companies, colleges and a hospital, as well as the flats and societies next door."
        action={
          clientCount > 0 ? (
            <Link
              href="/projects#clients-title"
              className="inline-flex items-center gap-2 font-semibold text-royal-700 underline-offset-[6px] hover:underline"
            >
              See all {clientCount} clients
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          ) : null
        }
      />

      {logos.length > 0 ? (
        // Phones: two rows that scroll sideways (focusable, so the keyboard can scroll them:
        // the logos aren't links). Larger screens: every logo in view.
        <ul
          aria-label="Selected clients"
          tabIndex={0}
          className="swipe-row -mx-4 mt-10 grid scroll-px-4 auto-cols-[44%] grid-flow-col grid-rows-2 gap-2 px-4 sm:mx-0 sm:auto-cols-auto sm:grid-flow-row sm:grid-cols-5 sm:grid-rows-none sm:gap-px sm:border-y sm:border-concrete-300 sm:bg-concrete-300 sm:px-0 lg:mt-12"
        >
          {logos.map((client) => (
            <li
              key={client.slug}
              className="group flex h-24 items-center justify-center rounded-sm border border-concrete-300 bg-white px-4 sm:h-28 sm:rounded-none sm:border-0"
            >
              <ClientMark client={client} />
            </li>
          ))}
        </ul>
      ) : null}

      {stats.length > 0 || projects.length > 0 ? (
        <div className="mt-10 grid gap-10 lg:mt-12 lg:grid-cols-12 lg:items-start lg:gap-10">
          {stats.length > 0 ? (
            <dl className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4 lg:col-span-7">
              {stats.map((stat) => (
                <div key={stat.id} className="flex flex-col-reverse justify-end gap-2 border-l-2 border-wave-500 pl-4">
                  <dt className="text-small text-ink-muted">{stat.label}</dt>
                  <dd className="tabular font-heading text-[2.5rem] leading-none font-bold text-navy-900 lg:text-[3rem]">
                    {/* Counts up once on scroll; the final figure is in the HTML and reduced motion skips it. */}
                    <CountUp value={stat.value} prefix={stat.prefix} />
                    <span className="text-[0.6em]">{stat.suffix}</span>
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
          {projects.length > 0 ? (
            <div className="lg:col-span-5 lg:border-l lg:border-concrete-300 lg:pl-10">
              <p className="label text-royal-700">Recent projects include</p>
              <ul className="mt-3 space-y-1.5 text-ink">
                {projects.map((project) => (
                  <li key={project.slug}>
                    <span className="font-semibold text-navy-900">{project.name}</span>
                    {project.location ? <span className="text-ink-muted">, {project.location}</span> : null}
                    {project.status === "ongoing" ? <span className="text-ink-muted"> (ongoing)</span> : null}
                  </li>
                ))}
              </ul>
              <Link
                href="/projects#project-record"
                className="mt-4 inline-flex items-center gap-2 font-semibold text-royal-700 underline-offset-[6px] hover:underline"
              >
                Our work
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          ) : null}
        </div>
      ) : null}
    </Section>
  );
}
