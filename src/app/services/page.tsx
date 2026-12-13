import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MiniCutaway, miniCutawayPoints } from "@/components/illustrations/mini-cutaway";
import { isSymptomId, SymptomPictogram } from "@/components/illustrations/symptom-pictogram";
import { SystemThumb } from "@/components/illustrations/system-thumb";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/layout/section-header";
import { ClosingBand } from "@/components/sections/closing-band";
import { HeroSection } from "@/components/sections/hero-section";
import { Button } from "@/components/ui/button";
import { inCity, site } from "@/config/site";
import { cutawayHotspots } from "@/content/cutaway";
import { isTestDiagram, systemDiagrams } from "@/content/systems";
import { getProblems, getServicesByGroup, serviceName } from "@/lib/content";
import { buildMetadata, withCity, withCta } from "@/lib/seo";
import { whatsappMessage } from "@/lib/whatsapp";

export const metadata = buildMetadata({
  title: withCity("Waterproofing Services"),
  description: withCta(
    "Terrace, bathroom, basement and external wall waterproofing in Mumbai, crack and leak repairs, plus commercial, industrial and new-build work.",
  ),
  path: "/services",
});

const groupLabel: Record<string, string> = { residential: "For homes", repairs: "Repairs", commercial: "For larger sites" };

/** The services each part of the drawing leads to, in the drawing's numbered order. */
const drawingPoints = [
  { slug: "terrace-roof-waterproofing", ...miniCutawayPoints.terrace },
  { slug: "wall-dampness-treatment", ...miniCutawayPoints.walls },
  { slug: "bathroom-waterproofing", ...miniCutawayPoints.bathrooms },
  { slug: "crack-repair-sealing", ...miniCutawayPoints.cracks },
  { slug: "leakage-detection-repair", ...miniCutawayPoints.hidden },
  { slug: "basement-waterproofing", ...miniCutawayPoints.basement },
];

const layersFor = (slug: string) => {
  const diagram = systemDiagrams[slug];
  return diagram && !isTestDiagram(diagram) ? diagram.layers.map((layer) => layer.kind) : null;
};

export default async function ServicesPage() {
  const [groups, problems] = await Promise.all([getServicesByGroup(), getProblems()]);

  return (
    <>
      <HeroSection
        variant="page"
        breadcrumbs={[{ name: "Services", href: "/services" }]}
        eyebrow="Services"
        title={`Waterproofing services${inCity}`}
        intro={`Every job starts the same way: we find where the water is getting in, then recommend the treatment that fixes it, for flats, housing societies and businesses across ${site.market.serviceRegion}.`}
        cta={{ whatsappText: whatsappMessage(), location: "services-hero" }}
        aside={
          <MiniCutaway
            className="mx-auto hidden max-w-md md:block lg:max-w-none"
            points={drawingPoints.map((point) => ({
              label: serviceName(point.slug),
              href: `/services/${point.slug}`,
              x: point.x,
              y: point.y,
            }))}
          />
        }
      />

      {/* Which service do I need? Symptom → where it usually starts → the service. */}
      <Section id="finder" labelledBy="finder-title">
        <SectionHeader
          variant="split"
          id="finder-title"
          title="Which service do I need?"
          intro="Most people don't know what their leak is called, and they don't need to. Find what you can see, and where it usually starts."
        />
        <table className="mt-10 w-full border-collapse text-left max-md:block lg:mt-12">
          <caption className="sr-only">Symptoms, where the water usually gets in, and the service that fixes it</caption>
          <thead className="max-md:sr-only">
            <tr className="border-b-2 border-navy-900">
              <th scope="col" className="label w-[38%] py-3 pr-6 text-navy-900">
                What you see
              </th>
              <th scope="col" className="label py-3 pr-6 text-navy-900">
                Where it usually starts
              </th>
              <th scope="col" className="label w-[24%] py-3 text-navy-900">
                The service
              </th>
            </tr>
          </thead>
          <tbody className="max-md:block">
            {problems.map((problem) => {
              const hotspot = cutawayHotspots.find((item) => item.problems.includes(problem.slug));
              return (
                <tr
                  key={problem.slug}
                  id={`symptom-${problem.slug}`}
                  className="border-b border-concrete-300 align-top max-md:grid max-md:grid-cols-[3rem_minmax(0,1fr)] max-md:gap-x-4 max-md:py-6"
                >
                  <th scope="row" className="py-6 pr-6 text-left font-normal max-md:contents">
                    <span className="flex gap-4 max-md:contents">
                      {isSymptomId(problem.slug) ? (
                        <SymptomPictogram symptom={problem.slug} className="size-12 max-md:row-span-3" />
                      ) : (
                        <span className="size-12 max-md:row-span-3" />
                      )}
                      <span className="block">
                        <span className="block font-heading text-h4 font-bold text-navy-900">{problem.title}</span>
                        <span className="mt-1 block text-ink">{problem.description}</span>
                      </span>
                    </span>
                  </th>
                  <td className="py-6 pr-6 max-md:col-start-2 max-md:block max-md:pt-3 max-md:pb-0">
                    {hotspot ? (
                      <>
                        <span className="label mb-1 block text-royal-700 md:hidden">Where it usually starts</span>
                        <span className="block font-semibold text-navy-900">{hotspot.label}</span>
                        <span className="mt-1 block text-small text-ink-muted">{hotspot.cause}</span>
                      </>
                    ) : null}
                  </td>
                  <td className="py-6 max-md:col-start-2 max-md:block max-md:pt-3 max-md:pb-0">
                    <ul className="space-y-1">
                      {problem.services.map((slug) => (
                        <li key={slug}>
                          {/* Inline arrow, so it follows the last word when a long name wraps. */}
                          <Link href={`/services/${slug}`} className="group inline-block py-2.5 font-semibold text-royal-700 md:py-1">
                            <span className="underline-offset-4 group-hover:underline">{serviceName(slug)}</span>
                            <ArrowRight
                              aria-hidden="true"
                              className="ml-1.5 inline size-4 align-[-0.15em] transition-transform group-hover:translate-x-0.5"
                            />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Section>

      {/* The three groups, each service with its system section in miniature. */}
      <Section tone="quiet" labelledBy="groups-title">
        <SectionHeader id="groups-title" title="All services" intro="Grouped by the kind of building and the kind of job." />
        <div className="mt-12 space-y-14 lg:mt-14 lg:space-y-16">
          {groups.map((group) => (
            <div key={group.id} id={`group-${group.id}`} className="grid gap-6 border-t-2 border-navy-900 pt-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <p className="label text-royal-700">{groupLabel[group.id]}</p>
                <h3 className="mt-3 text-h3">{group.label}</h3>
                <p className="mt-3 max-w-md text-ink">{group.description}</p>
              </div>
              <ul className="hairline-rows lg:col-span-8">
                {group.services.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="group grid grid-cols-[3rem_minmax(0,1fr)_auto] items-center gap-x-4 py-5 sm:grid-cols-[3.5rem_minmax(0,1fr)_auto] sm:gap-x-6"
                    >
                      <SystemThumb layers={layersFor(service.slug)} className="size-12 sm:size-14" />
                      <span>
                        <span className="block font-heading text-h4 font-bold text-navy-900 group-hover:text-royal-700 lg:text-[1.5rem]">
                          {service.name}
                        </span>
                        <span className="mt-1 block text-ink">{service.summary}</span>
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        className="size-5 text-royal-700 transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* Not sure? We diagnose first. */}
      <Section spacing="compact" labelledBy="diagnose-title">
        <div className="grid gap-8 rounded-md border border-concrete-300 bg-white p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-10">
          <div className="flex gap-5 lg:col-span-8">
            <SymptomPictogram symptom="unknown-leak" className="hidden size-16 sm:block" />
            <div>
              <h2 id="diagnose-title" className="text-h3">
                Not sure what&apos;s causing it? We diagnose first.
              </h2>
              <p className="mt-3 max-w-2xl text-ink">
                We trace the water with moisture readings, thermal imaging, and pressure and flood tests, then tell you which repair you
                need. If the cause turns out to be something we don&apos;t fix, we&apos;ll tell you.
              </p>
            </div>
          </div>
          <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
            <Button
              href="/contact?service=leakage-detection-repair"
              variant="secondary"
              size="lg"
              track={{ event: "cta_click", location: "services-diagnose" }}
            >
              Book a leak inspection
            </Button>
            <Link
              href="/services/leakage-detection-repair"
              className="inline-flex min-h-11 items-center gap-2 font-semibold text-royal-700 underline-offset-[6px] hover:underline"
            >
              How leak detection works
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </Section>

      <ClosingBand variant="buttons" whatsappText={whatsappMessage()} location="services-closing" />
    </>
  );
}
