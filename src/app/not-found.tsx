import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { SymptomPictogram } from "@/components/illustrations/symptom-pictogram";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { cta, site } from "@/config/site";
import { trackAttrs } from "@/lib/analytics";
import { robotsFor } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Page not found",
  // Replaces the layout's robots tags, which would contradict the noindex Next.js adds to 404s.
  robots: robotsFor(true),
};

const pages = [
  { href: "/services", label: "Services", text: "Every service, and which one fits what you're seeing." },
  { href: "/how-we-work", label: "How we work", text: "Inspection, the written quotation, treatment and the water test." },
  { href: "/projects", label: "Our work", text: "Who we've worked for and recent projects." },
  { href: "/service-areas", label: "Service areas", text: `The areas we cover across ${site.market.serviceRegion}.` },
];

export default function NotFound() {
  return (
    <section aria-labelledby="nf-title" className="border-b border-concrete-300 bg-concrete-50">
      <Container className="grid gap-12 py-16 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:py-24">
        <div className="lg:col-span-6">
          <SymptomPictogram symptom="unknown-leak" className="size-16" />
          <p className="label mt-8 text-royal-700">Error 404</p>
          <h1 id="nf-title" className="mt-3 text-h1">
            We couldn&apos;t find that page
          </h1>
          <p className="mt-5 max-w-xl text-lead text-ink">
            The link may be old or mistyped. If you were looking for help with a leak, the quickest way is to tell us what you&apos;re
            seeing.
          </p>
          <Button href="/contact" size="lg" className="mt-8" track={{ event: "cta_click", location: "404" }}>
            {cta.primary}
          </Button>
          <a
            href={site.contact.phone.href}
            className="mt-6 flex w-fit items-center gap-2 font-semibold text-navy-900 underline-offset-4 hover:underline"
            {...trackAttrs("call_click", "404")}
          >
            <Phone className="size-4 text-royal-700" aria-hidden="true" />
            Or call <span className="tabular">{site.contact.phone.display}</span>
          </a>
        </div>
        <nav aria-labelledby="nf-pages" className="lg:col-span-5 lg:col-start-8 lg:pt-24">
          <h2 id="nf-pages" className="label text-ink-muted">
            Or start from
          </h2>
          <ul className="hairline-rows mt-3 border-y border-concrete-300">
            {[{ href: "/", label: "Home", text: "Where water gets in, and what we do about it." }, ...pages].map((page) => (
              <li key={page.href}>
                <Link href={page.href} className="group flex items-center gap-4 py-4">
                  <span className="flex-1">
                    <span className="block font-semibold text-navy-900 underline-offset-4 group-hover:text-royal-700 group-hover:underline">
                      {page.label}
                    </span>
                    <span className="mt-0.5 block text-small text-ink-muted">{page.text}</span>
                  </span>
                  <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-royal-700 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </section>
  );
}
