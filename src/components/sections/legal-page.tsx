import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";
import { TriangleAlert } from "lucide-react";
import { Container } from "@/components/layout/container";
import { flags } from "@/config/site";
import { HeroSection } from "./hero-section";

/** The plain text of a heading, for its contents entry and its id. */
function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children);
  return "";
}

const slug = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/**
 * Shared layout for the legal pages: the long-form measure, with a contents
 * list built from the page's own h2 headings (each gets an id to link to).
 * The text was written without legal advice: have it reviewed before launch
 * (it's on the content checklist). The reminder banner only shows in preview mode.
 */
export function LegalPage({ title, path, updated, children }: { title: string; path: string; updated: string; children: ReactNode }) {
  const sections: { id: string; title: string }[] = [];
  const content = Children.map(children, (child) => {
    if (isValidElement(child) && child.type === "h2") {
      const heading = child as ReactElement<{ children?: ReactNode; id?: string }>;
      const text = textOf(heading.props.children);
      const id = heading.props.id ?? slug(text);
      sections.push({ id, title: text });
      return cloneElement(heading, { id });
    }
    return child;
  });

  return (
    <>
      <HeroSection variant="page" breadcrumbs={[{ name: title, href: path }]} title={title} intro={`Last updated ${updated}`} />
      <div className="bg-white py-12 sm:py-16 lg:py-20">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-10">
          {sections.length > 1 ? (
            <nav aria-labelledby="contents-title" className="lg:col-span-3 lg:sticky lg:top-28 lg:self-start">
              <h2 id="contents-title" className="label text-ink-muted">
                Contents
              </h2>
              <ol className="mt-3 border-l border-concrete-300">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="-ml-px flex min-h-10 items-center border-l-2 border-transparent py-1.5 pl-4 text-small font-semibold text-navy-900 hover:border-wave-500 hover:text-royal-700"
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}
          <div className={sections.length > 1 ? "lg:col-span-8 lg:col-start-5" : "lg:col-span-9"}>
            {flags.previewSamples ? (
              <p
                role="note"
                className="mb-10 flex max-w-[70ch] gap-3 rounded-sm border border-warning-700/40 bg-warning-100 p-4 text-sm text-navy-900"
              >
                <TriangleAlert className="mt-0.5 size-5 shrink-0 text-warning-700" aria-hidden="true" />
                <span>
                  <strong className="font-semibold">Needs legal review.</strong> This page was written without legal advice. Have it
                  reviewed before the site goes live.
                </span>
              </p>
            ) : null}
            <div className="prose-site">{content}</div>
          </div>
        </Container>
      </div>
    </>
  );
}
