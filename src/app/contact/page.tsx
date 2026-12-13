import type { ReactNode } from "react";
import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/layout/section-header";
import { MapFacade } from "@/components/media/map-facade";
import { FAQAccordion } from "@/components/sections/faq-accordion";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { cta, site } from "@/config/site";
import { contactFaqIds } from "@/content/faqs";
import { trackAttrs } from "@/lib/analytics";
import { getFaqsByIds, getFormOptions } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { whatsappMessage, whatsappUrl } from "@/lib/whatsapp";

export const metadata = buildMetadata({
  title: `Contact Us — ${cta.contactHeading.replace(/^./, (c) => c.toUpperCase())}`,
  description: `Call ${site.contact.phone.display}, WhatsApp or send the form. We call you back, inspect, find the cause and give you a written quotation, with no obligation.`,
  path: "/contact",
});

const nextSteps = [
  { title: "We call you back", text: `${cta.callback}.` },
  {
    title: site.inspection.isFree ? "Free inspection and diagnosis" : "Inspection and diagnosis",
    text: "We trace where the water is getting in and explain the cause on site.",
  },
  { title: "You get a written quotation", text: "Itemised, with the recommended system and schedule. No obligation to go ahead." },
];

function Channel({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <li className="flex gap-4 py-4">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-royal-50 text-royal-700">{icon}</span>
      <div className="min-w-0">
        <p className="label text-ink-muted">{label}</p>
        <div className="mt-1 text-navy-900">{children}</div>
      </div>
    </li>
  );
}

/** In a narrow column (small phones, the sidebar at 1024px) the address wraps after the "@", not mid-word. */
function EmailAddress({ email }: { email: string }) {
  const at = email.indexOf("@");
  if (at < 0) return email;
  return (
    <>
      {email.slice(0, at + 1)}
      <wbr />
      {email.slice(at + 1)}
    </>
  );
}

export default async function ContactPage() {
  const [formOptions, faqs] = await Promise.all([getFormOptions(), getFaqsByIds(contactFaqIds)]);
  const { address } = site.contact;

  return (
    <>
      <section aria-labelledby="hero-title" className="bg-concrete-50">
        <Container className="pt-6 pb-6 sm:pt-10 sm:pb-10 lg:pt-12">
          <Breadcrumbs items={[{ name: "Contact", href: "/contact" }]} className="mb-5 sm:mb-8" />
          <h1 id="hero-title" className="text-h1">
            {cta.contactHeading.replace(/^./, (c) => c.toUpperCase())}
          </h1>
          <p className="mt-3 max-w-2xl text-lead text-ink">
            Tell us what&apos;s happening. We call you back, inspect, find the cause and give you a written quotation.
          </p>
        </Container>
      </section>

      <div className="bg-concrete-50 pb-16 lg:pb-24">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <section aria-labelledby="form-title" className="rounded-md border border-concrete-300 bg-white p-5 shadow-card sm:p-8 lg:col-span-7">
            <h2 id="form-title" className="text-h3">
              Your details
            </h2>
            <p className="mt-1 text-small text-ink-muted">Takes about a minute.</p>
            <ContactForm
              className="mt-6"
              variant="full"
              location="contact-page"
              prefillFromQuery
              services={formOptions.services}
              areas={formOptions.areas}
            />
          </section>

          <aside className="space-y-12 lg:col-span-4 lg:col-start-9 lg:pt-2" aria-label="Other ways to reach us">
            <div>
              <h2 className="text-h4">Or reach us directly</h2>
              <ul className="hairline-rows mt-2">
                <Channel icon={<Phone className="size-5" aria-hidden="true" />} label="Call">
                  <a
                    href={site.contact.phone.href}
                    className="tabular text-lead font-bold hover:text-royal-700 hover:underline"
                    {...trackAttrs("call_click", "contact-page")}
                  >
                    {site.contact.phone.display}
                  </a>
                </Channel>
                <Channel icon={<WhatsAppIcon className="size-5 text-whatsapp-dark" />} label="WhatsApp">
                  <a
                    href={whatsappUrl(whatsappMessage())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold hover:text-royal-700 hover:underline"
                    {...trackAttrs("whatsapp_click", "contact-page")}
                  >
                    Message us — photos welcome
                  </a>
                </Channel>
                <Channel icon={<Mail className="size-5" aria-hidden="true" />} label="Email">
                  <a href={`mailto:${site.contact.email}`} className="font-semibold wrap-break-word hover:text-royal-700 hover:underline">
                    <EmailAddress email={site.contact.email} />
                  </a>
                </Channel>
                <Channel icon={<MapPin className="size-5" aria-hidden="true" />} label="Office">
                  <address className="not-italic">{address.full}</address>
                  <a
                    href={site.contact.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 text-small font-semibold text-royal-700 hover:underline"
                  >
                    Get directions <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                </Channel>
                {site.hours ? (
                  <Channel icon={<Clock className="size-5" aria-hidden="true" />} label="Hours">
                    {site.hours.display}
                  </Channel>
                ) : null}
              </ul>
            </div>

            <div>
              <h2 className="text-h4">What happens next</h2>
              <ol className="mt-6">
                {nextSteps.map((step, i) => (
                  <li key={step.title} className="relative flex gap-4 pb-7 last:pb-0">
                    {i < nextSteps.length - 1 ? (
                      <span aria-hidden="true" className="absolute top-9 bottom-1 left-4 w-px bg-concrete-400" />
                    ) : null}
                    <span
                      aria-hidden="true"
                      className="tabular relative flex size-8 shrink-0 items-center justify-center rounded-full bg-navy-900 font-heading font-bold text-white"
                    >
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-navy-900">{step.title}</p>
                      <p className="mt-1 text-ink-muted">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </Container>
      </div>

      <Section labelledBy="map-title">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <SectionHeader id="map-title" title={`Our office in ${address.locality}`} />
            <p className="mt-4 text-ink">{address.full}. Call or WhatsApp before visiting so someone is there to meet you.</p>
            <div className="mt-8">
              <MapFacade query={site.contact.mapEmbedQuery} mapsUrl={site.contact.mapsUrl} addressLabel={address.full} />
            </div>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <SectionHeader title="Quick answers" />
            <FAQAccordion faqs={faqs} className="mt-8" />
          </div>
        </div>
      </Section>
    </>
  );
}
