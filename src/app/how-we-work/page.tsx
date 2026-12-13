import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { QuotationAnatomy } from "@/components/illustrations/quotation-anatomy";
import { SystemSection, TestPictogram } from "@/components/illustrations/system-section";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/layout/section-header";
import { SiteImage } from "@/components/media/site-image";
import { ClosingBand } from "@/components/sections/closing-band";
import { FAQAccordion } from "@/components/sections/faq-accordion";
import { HeroSection } from "@/components/sections/hero-section";
import { Icon } from "@/components/ui/icon";
import { JsonLd } from "@/components/seo/json-ld";
import { capabilities, projectDelivery, site } from "@/config/site";
import { howWeWorkFaqIds, howWeWorkIntro, howWeWorkStages, societyConduct } from "@/content/how-we-work";
import { systemDiagrams } from "@/content/systems";
import { getFaqsByIds } from "@/lib/content";
import { faqJsonLd } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { whatsappMessage } from "@/lib/whatsapp";
import type { HowWeWorkStage } from "@/content/how-we-work";

export const metadata = buildMetadata({
  title: "How We Work: Inspection to Water Test",
  description:
    "How a waterproofing job runs with us: inspection and diagnosis, a written itemised quotation, supervised treatment, then a water test and handover.",
  path: "/how-we-work",
});

const stage = (id: string) => howWeWorkStages.find((item) => item.id === id) as HowWeWorkStage;
const number = (id: string) => String(howWeWorkStages.findIndex((item) => item.id === id) + 1).padStart(2, "0");

/** A stage's points as hairline rows (or, with `columns`, side by side on desktop): title and one or two sentences each. */
function Points({ points, columns = false, className }: { points: HowWeWorkStage["points"]; columns?: boolean; className?: string }) {
  return (
    <ul
      className={cn(
        columns ? "grid border-b border-concrete-300 lg:grid-cols-3 lg:gap-x-8 lg:border-b-0" : "hairline-rows border-y border-concrete-300",
        className,
      )}
    >
      {points.map((point) => (
        <li key={point.title} className={cn("py-5", columns && "border-t border-concrete-300 lg:border-t-2 lg:border-navy-900")}>
          <h3 className="text-h4">{point.title}</h3>
          <p className="mt-1.5 max-w-prose text-ink">{point.text}</p>
        </li>
      ))}
    </ul>
  );
}

export default async function HowWeWorkPage() {
  const faqs = await getFaqsByIds(howWeWorkFaqIds);
  const inspection = stage("inspection");
  const quotation = stage("quotation");
  const treatment = stage("treatment");
  const handover = stage("handover");
  const tests = systemDiagrams["leakage-detection-repair"];

  return (
    <>
      <HeroSection
        variant="page"
        breadcrumbs={[{ name: "How we work", href: "/how-we-work" }]}
        eyebrow="How we work"
        title={site.tagline}
        intro={howWeWorkIntro}
        cta={{ whatsappText: whatsappMessage(), location: "how-we-work-hero" }}
        aside={
          <nav aria-labelledby="stages-title" className="rounded-md border border-concrete-300 bg-white p-6 shadow-card sm:p-8">
            <p id="stages-title" className="label text-royal-700">
              Four stages, every job
            </p>
            <ol className="hairline-rows mt-4">
              {howWeWorkStages.map((item, i) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="group flex min-h-14 items-center gap-4 py-3 text-navy-900 hover:text-royal-700">
                    <span className="tabular font-heading text-h3 leading-none font-bold text-royal-700">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-semibold underline-offset-4 group-hover:underline">{item.title}</span>
                    <ArrowRight aria-hidden="true" className="ml-auto size-4 shrink-0 opacity-60 group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        }
      />

      {/* 01 Inspection and diagnosis */}
      <Section id={inspection.id} labelledBy={`${inspection.id}-title`}>
        <SectionHeader variant="rail" rail={number("inspection")} id={`${inspection.id}-title`} title={inspection.title} intro={inspection.lead} />
        <div className="mt-10 grid gap-10 md:grid-cols-12 md:gap-10 lg:mt-12">
          <div className="md:col-span-9 md:col-start-4">
            <Points points={inspection.points} columns />
            {tests ? <SystemSection diagram={tests} id="hww-tests" className="mt-8" /> : null}
            <Link
              href="/services/leakage-detection-repair"
              className="mt-4 inline-block py-2.5 font-semibold text-royal-700 underline-offset-[6px] hover:underline"
            >
              When the source is hard to find: leak detection
              <ArrowRight aria-hidden="true" className="ml-2 inline size-4 align-[-0.15em]" />
            </Link>
          </div>
        </div>
      </Section>

      {/* 02 The written quotation */}
      <Section tone="quiet" id={quotation.id} labelledBy={`${quotation.id}-title`}>
        <SectionHeader variant="rail" rail={number("quotation")} id={`${quotation.id}-title`} title={quotation.title} intro={quotation.lead} />
        <div className="mt-10 md:grid md:grid-cols-12 md:gap-10 lg:mt-12">
          <QuotationAnatomy tone="light" className="md:col-span-9 md:col-start-4" />
        </div>
      </Section>

      {/* 03 Treatment and site conduct */}
      <Section id={treatment.id} labelledBy={`${treatment.id}-title`}>
        <SectionHeader variant="rail" rail={number("treatment")} id={`${treatment.id}-title`} title={treatment.title} intro={treatment.lead} />
        <div className="mt-10 grid gap-10 md:grid-cols-12 lg:mt-12">
          <div className="md:col-span-9 md:col-start-4 lg:col-span-5 lg:col-start-4">
            <Points points={treatment.points} />
            <h3 className="mt-10 text-h4">Systems we work with</h3>
            <dl className="mt-4 grid gap-5 sm:grid-cols-2">
              {capabilities.treatments.map((item) => (
                <div key={item.title}>
                  <dt className="font-semibold text-navy-900">{item.title}</dt>
                  <dd className="mt-1 text-ink">{item.description}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-ink">
              Materials are selected to suit site conditions: {capabilities.materials.join(", ").toLowerCase()}. We work with systems from{" "}
              {capabilities.materialBrands.slice(0, -1).join(", ")} and {capabilities.materialBrands.at(-1)}.
            </p>
          </div>
          <figure className="md:col-span-9 md:col-start-4 lg:col-span-4 lg:col-start-9">
            <SiteImage image="coating-materials" fill sizes="(min-width: 1024px) 30vw, (min-width: 768px) 70vw, 100vw" className="aspect-[4/3] rounded-sm" />
            <figcaption className="mt-2 text-small text-ink-muted">Stock photo: a coating system ready to apply.</figcaption>
          </figure>
        </div>

        <div className="mt-14 rounded-md bg-concrete-100 px-5 py-8 sm:px-8 lg:mt-16 lg:px-12 lg:py-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <h3 id="society-title" className="text-h3">
                Working in a housing society
              </h3>
              <p className="mt-3 text-ink">
                Terraces, external walls, tanks and common areas belong to the whole society, so the work is planned with the committee and
                the residents.
              </p>
            </div>
            <ul aria-labelledby="society-title" className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:col-span-8">
              {societyConduct.map((item) => (
                <li key={item.title} className="flex gap-4">
                  <Icon name={item.icon} className="mt-1 size-5 shrink-0 text-royal-700" />
                  <div>
                    <p className="font-semibold text-navy-900">{item.title}</p>
                    <p className="mt-1 text-ink">{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* 04 Water test and handover */}
      <Section tone="quiet" id={handover.id} labelledBy={`${handover.id}-title`}>
        <SectionHeader variant="rail" rail={number("handover")} id={`${handover.id}-title`} title={handover.title} intro={handover.lead} />
        <div className="mt-10 grid gap-10 md:grid-cols-12 lg:mt-12">
          <div className="md:col-span-6 md:col-start-4 lg:col-span-5 lg:col-start-4">
            <Points points={handover.points} />
            <p className="mt-8 flex items-start gap-3 text-ink">
              <Icon name="shield-check" className="mt-1 size-5 shrink-0 text-royal-700" />
              <span>
                <strong className="font-semibold text-navy-900">{site.warranty.headline}.</strong> {site.warranty.statement}{" "}
                <Link href="/faq#warranty" className="font-semibold text-royal-700 underline underline-offset-4">
                  Warranty questions
                </Link>
              </span>
            </p>
          </div>
          <figure className="max-w-56 md:col-span-3 md:col-start-10 md:max-w-none lg:col-span-3 lg:col-start-10">
            <TestPictogram kind="flood" />
            <figcaption className="mt-3 text-small text-ink-muted">A flood test: water held on the finished surface to show it holding.</figcaption>
          </figure>
        </div>
      </Section>

      {/* Larger projects: the company profile's "From mobilisation to handover" */}
      <Section spacing="compact" labelledBy="larger-title">
        <SectionHeader
          variant="compact"
          id="larger-title"
          title="On larger projects and new buildings"
          intro="Commercial, industrial and new construction work follows the same stages, with method statements and safety documentation."
        />
        <ol className="mt-8 grid gap-8 md:grid-cols-3">
          {projectDelivery.map((item, i) => (
            <li key={item.title} className="border-t-2 border-navy-900 pt-5">
              <p className="label tabular text-royal-700">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 text-h4">{item.title}</h3>
              <p className="mt-2 text-ink">{item.description}</p>
            </li>
          ))}
        </ol>
      </Section>

      {faqs.length > 0 ? (
        <Section tone="quiet" labelledBy="hww-faq-title">
          <div className="grid gap-10 lg:grid-cols-12">
            <SectionHeader
              className="lg:col-span-4"
              id="hww-faq-title"
              title="Questions about the process"
              action={
                <Link href="/faq" className="inline-flex min-h-11 items-center gap-2 font-semibold text-royal-700 underline-offset-[6px] hover:underline">
                  All FAQs
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              }
            />
            <FAQAccordion faqs={faqs} className="lg:col-span-8" />
          </div>
          <JsonLd data={faqJsonLd(faqs)} />
        </Section>
      ) : null}

      <ClosingBand
        variant="buttons"
        title="Start with an inspection"
        intro="Tell us what you're seeing. We'll find the cause and give you a written quotation, with no obligation."
        whatsappText={whatsappMessage()}
        location="how-we-work-closing"
      />
    </>
  );
}
