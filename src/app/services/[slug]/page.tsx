import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ArrowRight, Check, CircleAlert, Phone } from "lucide-react";
import { ProjectCard } from "@/components/cards/project-card";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/layout/section-header";
import { isSymptomId, SymptomPictogram } from "@/components/illustrations/symptom-pictogram";
import { SystemHeroVisual, SystemSection } from "@/components/illustrations/system-section";
import { BeforeAfterSlider } from "@/components/media/before-after-slider";
import { ClosingBand } from "@/components/sections/closing-band";
import { FAQAccordion } from "@/components/sections/faq-accordion";
import { HeroSection } from "@/components/sections/hero-section";
import { HowWeWorkLink } from "@/components/sections/how-we-work-band";
import { ServiceRows } from "@/components/sections/service-rows";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { WarrantyBlock } from "@/components/sections/warranty-block";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { cta, inCity, site } from "@/config/site";
import { climateFacts, climateForService } from "@/content/climate";
import { getImage } from "@/content/images";
import { serviceGroups } from "@/content/services";
import { systemDiagrams } from "@/content/systems";
import { getAreas, getFormOptions, getProblems, getProjects, getReviews, getService, getServices } from "@/lib/content";
import { areasForService, projectsForService, resolveSlugs, reviewsForService } from "@/lib/relations";
import { isShown } from "@/lib/samples";
import { faqJsonLd, serviceJsonLd } from "@/lib/schema";
import { buildMetadata, withCity, withCta } from "@/lib/seo";
import { whatsappMessage, whatsappUrl } from "@/lib/whatsapp";

export const dynamicParams = false;

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) return {};
  return buildMetadata({
    title: withCity(service.seo.title),
    description: withCta(service.seo.description),
    path: `/services/${service.slug}`,
    image: { url: `/services/${service.slug}/opengraph-image`, alt: `${service.name}${inCity} — ${site.name}` },
  });
}

const toc = [
  { id: "signs", label: "Signs" },
  { id: "causes", label: "Causes" },
  { id: "solution", label: "How we fix it" },
  { id: "results", label: "Results" },
  { id: "warranty", label: "Warranty" },
  { id: "process", label: "Process" },
  { id: "cost", label: "Cost" },
  { id: "faq", label: "FAQ" },
];

const upperFirst = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

function Block({ id, title, intro, children }: { id: string; title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-28">
      <h2 id={`${id}-title`} className="text-h2">
        {title}
      </h2>
      {intro ? <p className="mt-4 max-w-[62ch] text-lead text-ink">{intro}</p> : null}
      <div className="mt-8">{children}</div>
    </section>
  );
}

/**
 * The service template (redesign, docs/REDESIGN.md §6): hero with fact bar →
 * signs → causes with the Mumbai climate note → how we fix it, with the system
 * section → process and where it's used → cost → FAQs → related services and
 * areas → closing band with the form, pre-set to this service. Results,
 * warranty terms and reviews appear only when real.
 */
export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) notFound();

  const [services, projects, reviews, areas, formOptions, problems] = await Promise.all([
    getServices(),
    getProjects(),
    getReviews(),
    getAreas(),
    getFormOptions(),
    getProblems(),
  ]);
  const related = resolveSlugs(services, service.related);
  // The symptoms this service treats, drawn as pictograms above the signs (the sector services have none).
  const symptoms = problems.filter((problem) => problem.services.includes(service.slug));
  const serviceProjects = projectsForService(projects, service.slug);
  const showcase = serviceProjects[0];
  const serviceReviews = reviewsForService(reviews, service.slug);
  const serviceAreas = areasForService(areas, service.slug);
  const group = serviceGroups.find((g) => g.id === service.group);
  const climate = climateFacts.find((fact) => fact.id === climateForService[service.slug]);
  const diagram = systemDiagrams[service.slug];
  const contactHref = `/contact?service=${service.slug}`;
  const waText = whatsappMessage({ service: service.name });
  const location = `service-${service.slug}`;
  const showWarranty = isShown(service.warranty);
  const sections = toc.filter(
    (item) => (item.id !== "results" || serviceProjects.length > 0) && (item.id !== "warranty" || showWarranty),
  );

  return (
    <>
      <HeroSection
        variant="service"
        breadcrumbs={[
          { name: "Services", href: "/services" },
          { name: service.name, href: `/services/${service.slug}` },
        ]}
        eyebrow={group?.label ?? "Service"}
        title={`${service.name}${inCity}`}
        intro={service.intro}
        image={service.image}
        visual={service.heroVisual === "diagram" && diagram ? <SystemHeroVisual diagram={diagram} id={`hero-${service.slug}`} /> : undefined}
        facts={[
          { label: "Suitable for", fact: { value: service.keyFacts.suitableFor, placeholder: false } },
          {
            label: "Inspection",
            fact: { value: site.inspection.isFree ? "Free site visit" : "Site visit before quoting", placeholder: false },
          },
          { label: "Where", fact: { value: site.market.serviceRegion, placeholder: false } },
          // The company-wide workmanship warranty (company profile); per-service terms stay hidden until confirmed.
          { label: "Warranty", fact: { value: upperFirst(site.warranty.headline), placeholder: site.warranty.placeholder } },
          { label: "Typical duration", fact: service.keyFacts.duration },
        ]}
        contactHref={contactHref}
        whatsappText={waText}
        location={location}
      />
      <JsonLd data={[serviceJsonLd(service), faqJsonLd(service.faqs)]} />

      <div className="bg-white py-16 sm:py-20 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16 xl:grid-cols-[minmax(0,1fr)_20rem] xl:gap-20">
          <div className="min-w-0 space-y-20 lg:space-y-24">
            <Block id="signs" title={service.signsTitle ?? "Signs you need it"}>
              {symptoms.length > 0 ? (
                <div className="mb-8">
                  <p id="symptoms-label" className="label text-ink-muted">
                    What it usually looks like
                  </p>
                  <ul aria-labelledby="symptoms-label" className="mt-4 grid gap-x-10 gap-y-5 sm:grid-cols-2">
                    {symptoms.map((problem) =>
                      isSymptomId(problem.slug) ? (
                        <li key={problem.slug} className="flex items-center gap-4">
                          <SymptomPictogram symptom={problem.slug} className="size-14 shrink-0" />
                          <span>
                            <span className="block font-semibold text-navy-900">{problem.title}</span>
                            <span className="mt-0.5 block text-small text-ink-muted">{problem.description}</span>
                          </span>
                        </li>
                      ) : null,
                    )}
                  </ul>
                </div>
              ) : null}
              <ul className="grid gap-x-10 sm:grid-cols-2">
                {service.signs.map((sign) => (
                  <li key={sign} className="flex gap-3 border-b border-concrete-300 py-4">
                    <CircleAlert className="mt-1 size-5 shrink-0 text-royal-700" aria-hidden="true" />
                    <span className="text-ink">{sign}</span>
                  </li>
                ))}
              </ul>
            </Block>

            <Block id="causes" title={service.causesTitle ?? "Why it happens"}>
              <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_16rem] xl:gap-12">
                <ol className="hairline-rows border-y border-concrete-300">
                  {service.causes.map((cause, i) => (
                    <li key={cause.title} className="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-x-3 py-6">
                      <span aria-hidden="true" className="tabular label pt-1.5 text-royal-700">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="text-h4">{cause.title}</h3>
                        <p className="mt-2 text-ink">{cause.description}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                {climate ? (
                  <aside aria-labelledby="climate-note-title" className="self-start border-l-2 border-wave-500 bg-concrete-50 p-5">
                    <p className="label flex items-center gap-2 text-royal-700">
                      <Icon name={climate.icon} className="size-4" />
                      Built for {site.market.primaryCity}
                    </p>
                    <h3 id="climate-note-title" className="mt-3 text-h4">
                      {climate.title}
                    </h3>
                    <p className="mt-2 text-small text-ink">{climate.text}</p>
                  </aside>
                ) : null}
              </div>
            </Block>

            <Block id="solution" title="How we fix it" intro={service.solutionIntro}>
              {diagram ? <SystemSection diagram={diagram} id={`system-${service.slug}`} /> : null}
              <h3 className="mt-14 text-h3">{service.systems.length > 1 ? "The systems we use" : "The system we use"}</h3>
              <ul className="mt-6 hairline-rows border-y border-concrete-300">
                {service.systems.map((system) => (
                  <li key={system.name} className="grid gap-4 py-6 md:grid-cols-[minmax(0,1fr)_14rem] md:gap-8">
                    <div>
                      <h4 className="text-h4">{system.name}</h4>
                      <p className="mt-2 text-ink">{system.description}</p>
                    </div>
                    <dl className="self-start border-l-2 border-wave-500 pl-4">
                      <dt className="label text-royal-700">Best for</dt>
                      <dd className="mt-1.5 text-small text-ink">{system.bestFor}</dd>
                    </dl>
                  </li>
                ))}
              </ul>
              <h3 className="mt-14 text-h3">What you get</h3>
              <ul className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
                {service.benefits.map((benefit) => (
                  <li key={benefit.title} className="flex gap-3">
                    <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-royal-700 text-white">
                      <Check className="size-4" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-semibold text-navy-900">{benefit.title}</span>
                      <span className="mt-1 block text-ink-muted">{benefit.description}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </Block>

            {showcase ? (
              <Block id="results" title="Before and after" intro="Drag the slider to compare.">
                <figure>
                  <BeforeAfterSlider
                    before={getImage(showcase.before)}
                    after={getImage(showcase.after)}
                    label={showcase.title}
                    sizes="(min-width: 1280px) 50rem, (min-width: 1024px) 60vw, 100vw"
                  />
                  <figcaption className="mt-3 text-small text-ink-muted">
                    <Link href={`/projects/${showcase.slug}`} className="font-semibold text-royal-700 underline underline-offset-4">
                      {showcase.title}
                    </Link>{" "}
                    — {showcase.outcome}
                  </figcaption>
                </figure>
                {serviceProjects.length > 1 ? (
                  <ul className="mt-10 grid gap-6 sm:grid-cols-2">
                    {serviceProjects.slice(1, 3).map((project) => (
                      <li key={project.slug}>
                        <ProjectCard project={project} />
                      </li>
                    ))}
                  </ul>
                ) : null}
              </Block>
            ) : null}

            {showWarranty ? (
              <Block id="warranty" title="Warranty">
                <WarrantyBlock warranty={service.warranty} term={service.keyFacts.warranty} />
              </Block>
            ) : null}

            <Block id="process" title="Our process" intro="What happens, in order, from the inspection to the handover.">
              <ol className="grid gap-x-10 sm:grid-cols-2">
                {service.process.map((step, i) => (
                  <li key={step.title} className="flex gap-4 border-t border-concrete-300 py-5">
                    <span
                      aria-hidden="true"
                      className="tabular flex size-8 shrink-0 items-center justify-center rounded-full bg-navy-900 font-heading text-[0.875rem] font-bold text-white"
                    >
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-h4">{step.title}</h3>
                      <p className="mt-1.5 text-ink-muted">{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <HowWeWorkLink className="mt-6" />
              <h3 className="mt-12 text-h4">Suitable for</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {service.applications.map((application) => (
                  <li key={application} className="rounded-full border border-concrete-400 bg-white px-3.5 py-1.5 text-small text-ink">
                    {application}
                  </li>
                ))}
              </ul>
            </Block>

            <Block
              id="cost"
              title="What affects the cost"
              intro="We don't publish one-size prices because the cause decides the treatment. These are the things that move the price."
            >
              <ul className="grid gap-x-10 sm:grid-cols-2">
                {service.costFactors.map((factor) => (
                  <li key={factor} className="flex gap-3 border-b border-concrete-300 py-4 text-ink">
                    <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rotate-45 bg-wave-500" />
                    {factor}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col gap-5 rounded-md bg-royal-50 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
                <p>
                  <span className="block font-heading text-h4 font-bold text-navy-900">Get an exact price</span>
                  <span className="mt-1 block text-ink">{cta.quoteNote}</span>
                </p>
                <Button
                  href={contactHref}
                  variant="secondary"
                  size="lg"
                  className="shrink-0"
                  iconRight={<ArrowRight className="size-5" aria-hidden="true" />}
                  track={{ event: "cta_click", location: `${location}-cost` }}
                >
                  {cta.primary}
                </Button>
              </div>
            </Block>

            <Block id="faq" title={`${upperFirst(service.shortName)} FAQs`}>
              <FAQAccordion faqs={service.faqs} />
              <p className="mt-6 text-ink-muted">
                More questions?{" "}
                <Link href="/faq" className="font-semibold text-royal-700 underline underline-offset-4">
                  Read all FAQs
                </Link>{" "}
                or{" "}
                <a
                  href={whatsappUrl(waText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-royal-700 underline underline-offset-4"
                >
                  ask us on WhatsApp
                </a>
                .
              </p>
            </Block>
          </div>

          <aside className="hidden lg:block" aria-label="Book this service">
            <div className="sticky top-28 space-y-8">
              <div className="rounded-md bg-concrete-50 p-6">
                <p className="font-heading text-h4 font-bold text-navy-900">{cta.contactHeading}</p>
                <p className="mt-1 text-small text-ink-muted">{cta.callback}.</p>
                <div className="mt-5 grid gap-3">
                  <Button href={contactHref} fullWidth track={{ event: "cta_click", location: `${location}-sidebar` }}>
                    {cta.primary}
                  </Button>
                  <Button
                    href={site.contact.phone.href}
                    variant="outline"
                    fullWidth
                    icon={<Phone className="size-4" aria-hidden="true" />}
                    track={{ event: "call_click", location: `${location}-sidebar` }}
                  >
                    <span className="tabular">{site.contact.phone.display}</span>
                  </Button>
                  <Button
                    href={whatsappUrl(waText)}
                    variant="whatsapp-outline"
                    fullWidth
                    icon={<WhatsAppIcon className="size-4" />}
                    track={{ event: "whatsapp_click", location: `${location}-sidebar` }}
                  >
                    {cta.whatsapp}
                  </Button>
                </div>
              </div>
              <nav aria-label="On this page">
                <p className="label text-ink-muted">On this page</p>
                <ul className="mt-3 border-l border-concrete-300 text-small">
                  {sections.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-ink-muted hover:border-wave-500 hover:text-navy-900"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>
        </Container>
      </div>

      {serviceReviews.length > 0 ? (
        <TestimonialsSection
          reviews={serviceReviews}
          title={`What customers say about our ${service.shortName.toLowerCase()} work`}
          intro="Reviews from customers who had this service."
          tone="concrete"
          showSummary={false}
        />
      ) : null}

      <Section tone="quiet" labelledBy="related-title">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <SectionHeader
              variant="compact"
              id="related-title"
              title="Often needed together"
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
            <ServiceRows services={related} className="mt-6" />
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <h2 id="areas-title" className="text-h3">
              {upperFirst(service.shortName)} across {site.market.primaryCity}
            </h2>
            <p className="mt-2 text-ink-muted">
              We offer this service in every area we cover; these are the areas where it&apos;s asked for most.
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 text-small">
              {serviceAreas.map((area) => (
                <li key={area.slug} className="border-b border-concrete-300">
                  <Link href={`/service-areas/${area.slug}`} className="block py-2.5 font-semibold text-navy-900 hover:text-royal-700">
                    {area.name}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/service-areas"
              className="mt-5 inline-flex items-center gap-2 font-semibold text-royal-700 underline-offset-[6px] hover:underline"
            >
              All service areas
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </Section>

      <ClosingBand
        title={`Book your ${service.shortName.toLowerCase()} inspection`}
        intro={`Tell us what's happening. We'll find the cause, explain it, and give you a written quotation for the right ${service.shortName.toLowerCase()} treatment.`}
        formOptions={formOptions}
        defaultService={service.slug}
        whatsappText={waText}
        location={`${location}-cta`}
      />
    </>
  );
}
