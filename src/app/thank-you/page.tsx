import Link from "next/link";
import { ArrowRight, CircleCheck, Phone } from "lucide-react";
import { SubmissionReference } from "@/components/forms/submission-reference";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { cta, site } from "@/config/site";
import { trackAttrs } from "@/lib/analytics";
import { buildMetadata } from "@/lib/seo";
import { whatsappUrl } from "@/lib/whatsapp";

export const metadata = buildMetadata({
  title: "Thanks — we've got your request",
  description: "Your inspection request has been received. Here's what happens next.",
  path: "/thank-you",
  noindex: true,
});

const steps = [
  { title: "We call you back", text: `${cta.callback}.` },
  {
    title: site.inspection.isFree ? "Free inspection and diagnosis" : "Inspection and diagnosis",
    text: "On site we trace where the water is getting in and explain the cause.",
  },
  { title: "You get a written quotation", text: "Itemised, with the recommended system and schedule. No obligation to go ahead." },
];

/** After the form: calm, with one next step (send photos), and no closing band. */
export default function ThankYouPage() {
  const photoMessage = `Hi ${site.shortName}, I've just booked an inspection. Here are some photos of the problem:`;
  return (
    <section aria-labelledby="hero-title" className="bg-concrete-50">
      <Container className="grid gap-12 py-14 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:py-24">
        <div className="lg:col-span-6">
          <CircleCheck className="size-12 text-success-700" aria-hidden="true" />
          <h1 id="hero-title" className="mt-6 text-h1">
            Thanks, we&apos;ve got your request
          </h1>
          <p className="mt-5 max-w-xl text-lead text-ink">
            {site.responseTime ? `${site.responseTime}. ` : "We'll be in touch soon. "}If it&apos;s urgent, call us now on{" "}
            <a
              href={site.contact.phone.href}
              className="tabular font-semibold text-navy-900 underline underline-offset-4"
              {...trackAttrs("call_click", "thank-you-lead")}
            >
              {site.contact.phone.display}
            </a>
            .
          </p>
          <SubmissionReference />

          <div className="mt-10 border-l-4 border-wave-500 pl-6">
            <h2 className="text-h4">Speed things up: send us photos</h2>
            <p className="mt-2 max-w-lg text-ink">Photos of the damp patch, the area above it and any cracks help us prepare for the visit.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button
                href={whatsappUrl(photoMessage)}
                variant="whatsapp-outline"
                icon={<WhatsAppIcon className="size-5" />}
                track={{ event: "whatsapp_click", location: "thank-you" }}
              >
                Send photos on WhatsApp
              </Button>
              <Button
                href={site.contact.phone.href}
                variant="outline"
                icon={<Phone className="size-4" aria-hidden="true" />}
                track={{ event: "call_click", location: "thank-you" }}
              >
                Call us
              </Button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <h2 className="label text-royal-700">What happens next</h2>
          <ol className="mt-5">
            {steps.map((step, i) => (
              <li key={step.title} className="relative flex gap-5 pb-8 last:pb-0">
                {i < steps.length - 1 ? (
                  <span aria-hidden="true" className="absolute top-10 bottom-0 left-[1.125rem] w-px bg-concrete-300" />
                ) : null}
                <span
                  aria-hidden="true"
                  className="tabular relative flex size-9 shrink-0 items-center justify-center rounded-full bg-navy-900 font-heading text-[0.9375rem] font-bold text-white"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="pt-1">
                  <p className="text-h4 font-heading font-bold text-navy-900">{step.title}</p>
                  <p className="mt-1 text-ink">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <ul className="mt-10 space-y-1 border-t border-concrete-300 pt-6 font-semibold">
            {[
              { href: "/how-we-work", label: "How we work, step by step" },
              { href: "/projects", label: "See the work we do" },
              { href: "/faq", label: "Read the FAQs" },
            ].map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="inline-flex min-h-11 items-center gap-2 text-royal-700 underline-offset-4 hover:underline">
                  {link.label}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
