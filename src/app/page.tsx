import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/layout/section-header";
import { CutawayExplorer } from "@/components/illustrations/cutaway-explorer";
import { AreaDirectory } from "@/components/sections/area-directory";
import { BeforeAfterGallery } from "@/components/sections/before-after-gallery";
import { FaqClosing } from "@/components/sections/closing-band";
import { HeroSection } from "@/components/sections/hero-section";
import { HowWeWorkBand } from "@/components/sections/how-we-work-band";
import { ProofBand } from "@/components/sections/proof-band";
import { SectorPhotoTiles } from "@/components/sections/sector-photo-tiles";
import { ServiceGroupTabs } from "@/components/sections/service-rows";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { JsonLd } from "@/components/seo/json-ld";
import { cta, processSteps, site } from "@/config/site";
import { cutawayHotspots } from "@/content/cutaway";
import { homeFaqIds } from "@/content/faqs";
import {
  getAreas,
  getClients,
  getFaqsByIds,
  getFeaturedProjectRecord,
  getFeaturedProjects,
  getFormOptions,
  getHeroSlides,
  getProofStripClients,
  getReviews,
  getSectors,
  getServices,
  getServicesByGroup,
  getStats,
} from "@/lib/content";
import { websiteJsonLd } from "@/lib/schema";
import { buildMetadata, withCity } from "@/lib/seo";
import { whatsappMessage } from "@/lib/whatsapp";

// The root layout's title template doesn't apply to the root page, so the home title is absolute.
// "Company" rather than "Services", so the home page doesn't compete with /services for the same title.
export const metadata = buildMetadata({
  title: `${withCity("Waterproofing Company")} | ${site.name}`,
  absoluteTitle: true,
  description: `Terrace, bathroom, external wall and basement waterproofing in ${site.market.primaryCity}. We find the cause of the leak first, then give you a written quotation. ${cta.primary}.`,
  path: "/",
});

/** "Basements & podiums" is a part of a building, now covered by the cutaway, so the tiles show the other five. */
const HOME_SECTORS = ["housing-societies", "flats-and-bungalows", "commercial", "industrial", "new-construction"];

/**
 * Home, in eight sections (redesign, docs/REDESIGN.md §6): hero → proof →
 * where the water gets in → services → how we work → who we work for → areas →
 * FAQ and closing. Before/after and reviews slot in after the proof once real.
 */
export default async function HomePage() {
  const [heroSlides, services, groups, clients, logos, record, sectors, featured, stats, reviews, areas, faqs, formOptions] =
    await Promise.all([
      getHeroSlides(),
      getServices(),
      getServicesByGroup(),
      getClients(),
      getProofStripClients(),
      getFeaturedProjectRecord(),
      getSectors(),
      getFeaturedProjects(3),
      getStats(),
      getReviews(),
      getAreas(),
      getFaqsByIds(homeFaqIds),
      getFormOptions(),
    ]);
  const serviceNames = Object.fromEntries(services.map((service) => [service.slug, service.name]));
  const homeSectors = HOME_SECTORS.flatMap((id) => sectors.filter((sector) => sector.id === id));

  return (
    <>
      <JsonLd data={websiteJsonLd()} />
      <HeroSection variant="home" formOptions={formOptions} slide={heroSlides[0]} />

      <ProofBand stats={stats} logos={logos} clientCount={clients.length} projects={record} />

      {featured.length > 0 ? (
        <Section tone="navy" labelledBy="results-title">
          <SectionHeader variant="split" tone="dark" id="results-title" title="Before and after" intro="Drag the slider to compare." />
          <BeforeAfterGallery projects={featured} className="mt-12" />
        </Section>
      ) : null}

      <TestimonialsSection reviews={reviews} />

      <Section tone="quiet" id="where-water-gets-in" labelledBy="water-title">
        <SectionHeader
          variant="split"
          id="water-title"
          eyebrow="Start with the symptom"
          title="Where is the water getting in?"
          intro="Pick the part of the building that's leaking. We'll show you what usually causes it and how it's fixed."
        />
        <CutawayExplorer hotspots={cutawayHotspots} serviceNames={serviceNames} className="mt-10 lg:mt-14" />
      </Section>

      <Section labelledBy="services-title">
        <SectionHeader
          variant="split"
          id="services-title"
          title="Waterproofing for every part of a building"
          intro="From a single bathroom to a factory roof — every job starts with finding where the water gets in."
          action={
            <Link
              href="/services"
              className="inline-flex items-center gap-2 font-semibold text-royal-700 underline-offset-[6px] hover:underline"
            >
              All services
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          }
        />
        <ServiceGroupTabs groups={groups} className="mt-10 lg:mt-12" />
      </Section>

      <HowWeWorkBand steps={processSteps} />

      <Section labelledBy="sectors-title">
        <SectionHeader
          variant="split"
          id="sectors-title"
          title="From one flat to whole societies and factories"
          intro="Each kind of building has its own problems and its own way of working."
          action={
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 font-semibold text-royal-700 underline-offset-[6px] hover:underline"
            >
              Our work
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          }
        />
        <SectorPhotoTiles sectors={homeSectors} className="mt-10 lg:mt-12" />
      </Section>

      <Section tone="quiet" labelledBy="areas-title">
        <SectionHeader
          variant="split"
          id="areas-title"
          title={`Across ${site.market.serviceRegion}`}
          intro={`From our office in ${site.contact.address.locality}. Pick your area to see the problems we come across most there.`}
        />
        <AreaDirectory areas={areas} className="mt-10 lg:mt-12" />
      </Section>

      <FaqClosing faqs={faqs} formOptions={formOptions} whatsappText={whatsappMessage()} location="home-cta" />
    </>
  );
}
