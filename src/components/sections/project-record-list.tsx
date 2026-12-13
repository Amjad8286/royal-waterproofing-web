import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/layout/section-header";
import { CollapsibleList } from "@/components/ui/collapsible-list";
import { cn } from "@/lib/utils";
import type { ProjectRecord } from "@/types/content";

function Status({ project }: { project: ProjectRecord }) {
  const ongoing = project.status === "ongoing";
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-[0.75rem] font-semibold",
        ongoing ? "bg-royal-50 text-royal-700" : "bg-concrete-100 text-ink-muted",
      )}
    >
      {ongoing ? "Ongoing" : project.completed ? `Completed ${project.completed}` : "Completed"}
    </span>
  );
}

/**
 * Our work: ongoing and completed jobs from the company's own record (the
 * company profile) — project, client, place and scope only. Renders nothing
 * without real entries.
 */
export function ProjectRecordList({ projects, tone = "white" }: { projects: ProjectRecord[]; tone?: "white" | "quiet" }) {
  if (projects.length === 0) return null;
  const ordered = [...projects.filter((p) => p.status === "ongoing"), ...projects.filter((p) => p.status === "completed")];
  return (
    <Section id="project-record" labelledBy="project-record-title" tone={tone}>
      <SectionHeader
        variant="split"
        id="project-record-title"
        title="Selected projects"
        intro="Ongoing and completed jobs, with the scope of our work on each."
      />
      <div className="mt-10 lg:mt-12">
        <div
          aria-hidden="true"
          className="label hidden grid-cols-[minmax(0,4fr)_minmax(0,3fr)_minmax(0,4fr)_minmax(0,2fr)] gap-6 border-b border-concrete-400 pb-3 text-ink-muted md:grid"
        >
          <span>Project</span>
          <span>Location</span>
          <span>Scope</span>
          <span>Status</span>
        </div>
        <CollapsibleList
          initial={10}
          moreLabel={`Show all ${ordered.length} projects`}
          lessLabel="Show fewer projects"
          className="hairline-rows border-b border-concrete-300"
        >
          {ordered.map((project) => (
            <li
              key={project.slug}
              className="grid gap-1 py-4 md:grid-cols-[minmax(0,4fr)_minmax(0,3fr)_minmax(0,4fr)_minmax(0,2fr)] md:items-baseline md:gap-6"
            >
              <div>
                <p className="font-semibold text-navy-900">{project.name}</p>
                {project.client && project.client !== project.name ? (
                  <p className="text-small text-ink-muted">for {project.client}</p>
                ) : null}
              </div>
              <p className="text-small text-ink md:text-body">{project.location ?? "—"}</p>
              <p className="text-small text-ink md:text-body">
                {project.scope}
                {project.scale ? <span className="text-ink-muted"> · {project.scale}</span> : null}
              </p>
              <div className="pt-1 md:pt-0">
                <Status project={project} />
              </div>
            </li>
          ))}
        </CollapsibleList>
      </div>
    </Section>
  );
}
