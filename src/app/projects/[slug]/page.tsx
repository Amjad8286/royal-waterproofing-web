import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { ProjectCard } from "@/components/cards/project-card";
import { TestimonialCard } from "@/components/cards/testimonial-card";
import { SystemSection } from "@/components/illustrations/system-section";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/layout/section-header";
import { BeforeAfterSlider } from "@/components/media/before-after-slider";
import { GalleryGrid, type GalleryEntry } from "@/components/media/gallery-grid";
import { ClosingBand } from "@/components/sections/closing-band";
import { HeroSection } from "@/components/sections/hero-section";
import { ServiceRows } from "@/components/sections/service-rows";
import { PlaceholderBadge } from "@/components/ui/placeholder-badge";
import { getImage } from "@/content/images";
import { systemDiagrams } from "@/content/systems";
import { areaName, getFormOptions, getProject, getProjects, getReview, getServices, serviceName } from "@/lib/content";
import { relatedProjects } from "@/lib/relations";
import { buildMetadata } from "@/lib/seo";
import { whatsappMessage } from "@/lib/whatsapp";

export const dynamicParams = false;

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return {};
  return buildMetadata({
    title: project.title,
    description: `${project.summary} ${project.outcome} See how we fixed it.`,
    path: `/projects/${project.slug}`,
  });
}

/** A case study: the "after" photo, the facts, then challenge → solution (with its system section) → result. */
export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  const [projects, review, formOptions, services] = await Promise.all([
    getProjects(),
    project.review ? getReview(project.review) : Promise.resolve(null),
    getFormOptions(),
    getServices(),
  ]);
  const related = relatedProjects(projects, project, 3);
  const primaryService = project.services[0];
  const diagram = systemDiagrams[primaryService];
  const projectServices = project.services.flatMap((s) => services.filter((service) => service.slug === s));
  const waText = whatsappMessage({ service: serviceName(primaryService), area: areaName(project.area) });
  // The page itself is a sample in preview builds, so its facts carry one badge (in the hero), not one each.
  const fact = (value: string) => ({ value, placeholder: false });

  const gallery: GalleryEntry[] = project.gallery.map((id) => {
    const image = getImage(id);
    const tag = id.endsWith("-before") ? "Before" : id.endsWith("-after") ? "After" : "In progress";
    const caption = image.alt.replace(/^Illustration of /, "").replace(/^./, (c) => c.toUpperCase());
    return { id, kind: "photo", image, caption, tag, service: primaryService };
  });

  return (
    <>
      <HeroSection
        variant="service"
        breadcrumbs={[
          { name: "Our work", href: "/projects" },
          { name: project.title, href: `/projects/${project.slug}` },
        ]}
        eyebrow="Case study"
        badge={<PlaceholderBadge show={project.placeholder} label="Sample project" />}
        title={project.title}
        intro={project.summary}
        image={project.after}
        facts={[
          { label: "Location", fact: fact(areaName(project.area)) },
          { label: "Property", fact: fact(project.propertyLabel) },
          { label: "Services", fact: fact(project.services.map(serviceName).join(", ")) },
          { label: "Area treated", fact: fact(project.areaTreated) },
          { label: "Duration", fact: fact(project.duration) },
          { label: "Completed", fact: fact(project.year) },
        ]}
        contactHref={`/contact?service=${primaryService}&area=${project.area}`}
        whatsappText={waText}
        location={`project-${project.slug}`}
      />

      <Section spacing="compact" labelledBy="challenge-title">
        <SectionHeader variant="rail" rail="01" id="challenge-title" title="The challenge" intro={project.challenge} />
      </Section>

      <Section tone="quiet" labelledBy="solution-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="label tabular text-royal-700">02</p>
            <SectionHeader id="solution-title" title="What we did" className="mt-4" />
            <ol className="mt-8 space-y-4">
              {project.solution.map((step, i) => (
                <li key={step} className="flex gap-4 text-ink">
                  <span
                    aria-hidden="true"
                    className="tabular mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-navy-900 text-[0.8125rem] font-bold text-white"
                  >
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
          {diagram ? <SystemSection diagram={diagram} id={`case-${project.slug}`} className="lg:col-span-7" /> : null}
        </div>
      </Section>

      <Section spacing="compact" labelledBy="result-title">
        <SectionHeader variant="rail" rail="03" id="result-title" title="The result" intro={project.result} />
      </Section>

      <Section tone="navy" labelledBy="compare-title">
        <SectionHeader variant="split" tone="dark" id="compare-title" title="Before and after" intro="Drag the slider, or use the arrow keys, to compare." />
        <div className="mt-10 max-w-4xl">
          <BeforeAfterSlider
            before={getImage(project.before)}
            after={getImage(project.after)}
            label={project.title}
            sizes="(min-width: 1024px) 56rem, 100vw"
          />
        </div>
      </Section>

      {gallery.length > 0 ? (
        <Section labelledBy="photos-title">
          <SectionHeader variant="split" id="photos-title" title="On site" intro="Select a photo to view it larger." />
          <div className="mt-10">
            <GalleryGrid items={gallery} filters={[]} />
          </div>
        </Section>
      ) : null}

      {review ? (
        <Section tone="quiet" labelledBy="review-title">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <SectionHeader className="lg:col-span-4" id="review-title" title="What they said" />
            <TestimonialCard review={review} className="text-lead lg:col-span-8" />
          </div>
        </Section>
      ) : null}

      <Section tone={review ? "white" : "quiet"} labelledBy="related-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeader variant="compact" id="related-title" title="The services used" />
            <ServiceRows services={projectServices} className="mt-6" />
          </div>
          {related.length > 0 ? (
            <div className="lg:col-span-7">
              <SectionHeader
                variant="compact"
                as="h3"
                title="Similar jobs"
                action={
                  <Link
                    href="/projects"
                    className="inline-flex min-h-11 items-center gap-2 font-semibold text-royal-700 underline-offset-[6px] hover:underline"
                  >
                    All our work
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                }
              />
              <ul className="mt-6 grid gap-6 sm:grid-cols-2">
                {related.slice(0, 2).map((item) => (
                  <li key={item.slug}>
                    <ProjectCard project={item} />
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </Section>

      <ClosingBand
        title="Facing something similar?"
        intro="Tell us what's happening at your property. We'll inspect, find the cause and give you a written quotation."
        formOptions={formOptions}
        defaultService={primaryService}
        defaultArea={project.area}
        whatsappText={waText}
        location={`project-${project.slug}-closing`}
      />
    </>
  );
}
