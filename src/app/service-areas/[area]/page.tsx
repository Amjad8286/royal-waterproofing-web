import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { ProjectCard } from "@/components/cards/project-card";
import { TestimonialCard } from "@/components/cards/testimonial-card";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/layout/section-header";
import { ZoneMap } from "@/components/media/zone-map";
import { ClosingBand } from "@/components/sections/closing-band";
import { FAQAccordion } from "@/components/sections/faq-accordion";
import { HeroSection } from "@/components/sections/hero-section";
import { ServiceRows } from "@/components/sections/service-rows";
import { JsonLd } from "@/components/seo/json-ld";
import { getArea, getAreas, getFormOptions, getProjects, getReviews, getServices, serviceName } from "@/lib/content";
import { projectsForArea, resolveSlugs, reviewsForArea } from "@/lib/relations";
import { faqJsonLd } from "@/lib/schema";
import { buildMetadata, describeList } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { whatsappMessage } from "@/lib/whatsapp";

export const dynamicParams = false;

export async function generateStaticParams() {
  const areas = await getAreas();
  return areas.map((area) => ({ area: area.slug }));
}

export async function generateMetadata({ params }: PageProps<"/service-areas/[area]">): Promise<Metadata> {
  const { area: slug } = await params;
  const area = await getArea(slug);
  if (!area) return {};
  return buildMetadata({
    title: `Waterproofing in ${area.name}`,
    description: describeList(
      `Waterproofing and leakage repair in ${area.name}`,
      area.commonProblems.map(({ problem }) => problem.charAt(0).toLowerCase() + problem.slice(1)),
    ),
    path: `/service-areas/${area.slug}`,
  });
}

export default async function AreaPage({ params }: PageProps<"/service-areas/[area]">) {
  const { area: slug } = await params;
  const area = await getArea(slug);
  if (!area) notFound();

  const [areas, services, projects, reviews, formOptions] = await Promise.all([
    getAreas(),
    getServices(),
    getProjects(),
    getReviews(),
    getFormOptions(),
  ]);
  const featured = resolveSlugs(services, area.featuredServices);
  const localProjects = projectsForArea(projects, area.slug);
  const localReviews = reviewsForArea(reviews, area.slug);
  const nearby = resolveSlugs(areas, area.nearby);
  const waText = whatsappMessage({ area: area.name });

  return (
    <>
      <HeroSection
        variant="page"
        tone="navy"
        breadcrumbs={[
          { name: "Service areas", href: "/service-areas" },
          { name: area.name, href: `/service-areas/${area.slug}` },
        ]}
        eyebrow={area.zone}
        title={`Waterproofing services in ${area.name}`}
        intro={area.intro[0]}
        cta={{ whatsappText: waText, location: `area-${area.slug}`, contactHref: `/contact?area=${area.slug}` }}
        aside={
          <figure className="hidden rounded-md bg-white p-3 md:mx-auto md:block md:max-w-sm lg:max-w-none">
            <ZoneMap highlight={area.slug} />
            <figcaption className="mt-2 px-1 text-small text-ink-muted">
              {area.name} on a schematic of the areas we cover (not to scale).
            </figcaption>
          </figure>
        }
      />
      <JsonLd data={faqJsonLd(area.faqs)} />

      <Section labelledBy="local-title">
        <SectionHeader
          variant="rail"
          rail={`About ${area.name}`}
          id="local-title"
          title={`Common problems in ${area.name}`}
          intro={area.intro[1]}
        />
        <div className="mt-10 grid gap-10 md:grid-cols-12 lg:mt-12">
          {area.intro.length > 2 ? (
            <div className="space-y-4 text-ink md:col-span-9 md:col-start-4 lg:col-span-5 lg:col-start-4">
              {area.intro.slice(2).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          ) : null}
          <ol
            className={cn(
              "hairline-rows border-y border-concrete-300 md:col-span-9 md:col-start-4 lg:self-start",
              area.intro.length > 2 ? "lg:col-span-4 lg:col-start-9" : "lg:col-span-6 lg:col-start-4",
            )}
          >
            {area.commonProblems.map((item, i) => (
              <li key={item.problem}>
                <Link href={`/services/${item.service}`} className="group flex gap-4 py-4">
                  <span className="label tabular mt-1 w-6 shrink-0 text-royal-700">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1">
                    <span className="block font-semibold text-navy-900">{item.problem}</span>
                    <span className="mt-1 inline-flex items-center gap-1.5 text-small font-semibold text-royal-700">
                      <span className="underline-offset-4 group-hover:underline">{serviceName(item.service)}</span>
                      <ArrowRight aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section tone="quiet" labelledBy="area-services-title">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <SectionHeader
            className="lg:col-span-4"
            id="area-services-title"
            title={`Most requested in ${area.name}`}
            intro="We offer every service in every area. These are the ones we're asked for most here."
            action={
              <Link href="/services" className="inline-flex min-h-11 items-center gap-2 font-semibold text-royal-700 underline-offset-[6px] hover:underline">
                All services
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            }
          />
          <ServiceRows services={featured} className="lg:col-span-8" />
        </div>
      </Section>

      {localProjects.length > 0 ? (
        <Section labelledBy="area-projects-title">
          <SectionHeader variant="split" id="area-projects-title" title={`Recent work in ${area.name}`} />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {localProjects.map((project) => (
              <li key={project.slug}>
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {localReviews.length > 0 ? (
        <Section tone={localProjects.length > 0 ? "quiet" : "white"} labelledBy="area-reviews-title">
          <SectionHeader variant="split" id="area-reviews-title" title={`What customers in ${area.name} say`} />
          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {localReviews.map((review) => (
              <li key={review.id}>
                <TestimonialCard review={review} />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <Section labelledBy="area-faq-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <SectionHeader id="area-faq-title" title={`Questions from ${area.name}`} />
            <FAQAccordion faqs={area.faqs} className="mt-8" />
          </div>
          {nearby.length > 0 ? (
            <aside aria-labelledby="nearby-title" className="lg:col-span-4 lg:col-start-9">
              <h2 id="nearby-title" className="text-h4">
                Nearby areas
              </h2>
              <ul className="hairline-rows mt-4 border-y border-concrete-300">
                {nearby.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/service-areas/${item.slug}`}
                      className="group flex min-h-12 items-center justify-between gap-3 py-3 font-semibold text-navy-900 hover:text-royal-700"
                    >
                      <span className="underline-offset-4 group-hover:underline">{item.name}</span>
                      <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-royal-700 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/service-areas"
                className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-royal-700 underline-offset-[6px] hover:underline"
              >
                All service areas
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              {/* Phones and small tablets: the map isn't in the hero, so it sits with the nearby areas. */}
              <figure className="mt-8 max-w-xs md:hidden">
                <ZoneMap highlight={area.slug} />
                <figcaption className="mt-2 text-small text-ink-muted">Schematic, not to scale.</figcaption>
              </figure>
            </aside>
          ) : null}
        </div>
      </Section>

      <ClosingBand
        title={`Book an inspection in ${area.name}`}
        intro="Tell us what you're seeing and where. We'll arrange a visit, find the cause and give you a written quotation."
        formOptions={formOptions}
        defaultArea={area.slug}
        whatsappText={waText}
        location={`area-${area.slug}-closing`}
      />
    </>
  );
}
