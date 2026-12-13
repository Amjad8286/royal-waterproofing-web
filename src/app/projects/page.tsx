import { ArrowRight } from "lucide-react";
import { ProjectCard } from "@/components/cards/project-card";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/layout/section-header";
import { ClientsSection } from "@/components/sections/clients-section";
import { ClosingBand } from "@/components/sections/closing-band";
import { HeroSection } from "@/components/sections/hero-section";
import { HowWeWorkLink, ProcessStrip } from "@/components/sections/how-we-work-band";
import { ProjectRecordList } from "@/components/sections/project-record-list";
import { ProjectsExplorer } from "@/components/sections/projects-explorer";
import { SectorRows } from "@/components/sections/sector-rows";
import { Button } from "@/components/ui/button";
import { PlaceholderBadge } from "@/components/ui/placeholder-badge";
import { processSteps, site, stats } from "@/config/site";
import { propertyTypes } from "@/content/projects";
import { getClients, getGallery, getProjectRecord, getProjects, getSectors, getServices } from "@/lib/content";
import { isShown } from "@/lib/samples";
import { buildMetadata, withCity, withCta } from "@/lib/seo";
import { whatsappMessage } from "@/lib/whatsapp";

export const metadata = buildMetadata({
  title: withCity("Our Waterproofing Work"),
  description: withCta(
    "Who we've worked for, a record of recent projects, and the buildings we waterproof across Mumbai, from flats and societies to offices and factories.",
  ),
  path: "/projects",
});

export default async function ProjectsPage() {
  const [projects, sectors, gallery, services, clients, record] = await Promise.all([
    getProjects(),
    getSectors(),
    getGallery(),
    getServices(),
    getClients(),
    getProjectRecord(),
  ]);

  const items = projects.map((project, i) => ({
    key: project.slug,
    services: project.services,
    propertyType: project.propertyType,
    node: <ProjectCard project={project} eager={i < 3} />,
  }));
  const serviceOptions = services
    .map((service) => ({
      value: service.slug,
      label: service.shortName.charAt(0).toUpperCase() + service.shortName.slice(1),
      count: projects.filter((p) => p.services.includes(service.slug)).length,
    }))
    .filter((option) => option.count > 0);
  const typeOptions = propertyTypes.map((type) => ({
    value: type.id,
    label: type.label,
    count: projects.filter((p) => p.propertyType === type.id).length,
  }));
  // The confirmed figures from the company profile, as a quiet line under the hero's title.
  const figures = stats.filter((stat) => isShown(stat)).slice(0, 3);

  return (
    <>
      <HeroSection
        variant="page"
        breadcrumbs={[{ name: "Our work", href: "/projects" }]}
        eyebrow="Our work"
        title="Waterproofing for every kind of building"
        intro={`From a single leaking bathroom to society terraces, offices and factories: who we've worked for, the projects on our record, and what each kind of job involves across ${site.market.serviceRegion}.`}
        cta={{ whatsappText: whatsappMessage(), location: "projects-hero" }}
        aside={
          figures.length > 0 ? (
            <dl className="grid grid-cols-3 gap-x-4 lg:grid-cols-1 lg:divide-y lg:divide-concrete-300 lg:border-y lg:border-concrete-300">
              {figures.map((stat) => (
                <div key={stat.id} className="flex flex-col-reverse justify-end gap-2 border-l-2 border-wave-500 pl-3 sm:pl-4 lg:border-l-0 lg:py-5 lg:pl-0">
                  <dt className="text-small text-ink-muted lg:text-body">{stat.label}</dt>
                  <dd className="tabular font-heading text-[2.25rem] leading-none font-bold text-navy-900 sm:text-[2.75rem] lg:text-stat">
                    {stat.value}
                    <span className="text-[0.6em]">{stat.suffix}</span>
                  </dd>
                </div>
              ))}
            </dl>
          ) : undefined
        }
      />

      {projects.length > 0 ? (
        <Section spacing="tight" labelledBy="projects-list-title">
          <div className="mb-8 flex flex-wrap items-center gap-3">
            <h2 id="projects-list-title" className="text-h2">
              Case studies
            </h2>
            <PlaceholderBadge show={projects.some((p) => p.placeholder)} label="Sample projects — replace with your own jobs" />
          </div>
          <ProjectsExplorer items={items} serviceOptions={serviceOptions} typeOptions={typeOptions} />
          {gallery.length > 0 ? (
            <Button href="/gallery" variant="link" className="mt-8" iconRight={<ArrowRight className="size-4" aria-hidden="true" />}>
              Browse the photo gallery
            </Button>
          ) : null}
        </Section>
      ) : null}

      <ClientsSection clients={clients} tone={projects.length > 0 ? "quiet" : "white"} />

      <ProjectRecordList projects={record} tone={projects.length > 0 ? "white" : "quiet"} />

      <Section labelledBy="sectors-title" tone={projects.length > 0 ? "quiet" : "white"}>
        <SectionHeader
          variant="split"
          id="sectors-title"
          title="The buildings we waterproof"
          intro="Each kind of building has its own problems and its own way of working. Here's what a typical job involves."
        />
        <SectorRows sectors={sectors} className="mt-10 lg:mt-12" />
      </Section>

      <Section tone="navy" spacing="compact" labelledBy="process-title">
        <SectionHeader
          variant="compact"
          tone="dark"
          id="process-title"
          title="How every project runs"
          intro="Whether it's one bathroom or a whole building, the steps are the same."
          action={<HowWeWorkLink tone="dark" />}
        />
        <ProcessStrip steps={processSteps} className="mt-10" />
      </Section>

      <ClosingBand
        variant="buttons"
        title="Planning work on your building?"
        intro="Tell us about the building and the problem. We'll inspect, explain the cause and give you a written quotation, for one flat or a whole society."
        whatsappText={whatsappMessage()}
        location="projects-closing"
      />
    </>
  );
}
