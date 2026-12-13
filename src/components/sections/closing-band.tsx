import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Check, Phone } from "lucide-react";
import { ContactForm, type FormOption } from "@/components/forms/contact-form";
import { Container } from "@/components/layout/container";
import { FAQAccordion } from "@/components/sections/faq-accordion";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { cta, site } from "@/config/site";
import { trackAttrs } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { whatsappUrl } from "@/lib/whatsapp";
import type { FAQ } from "@/types/content";

type FormOptions = { services: FormOption[]; areas: FormOption[] };

const DEFAULT_TITLE = "Get the leak fixed properly";
const DEFAULT_INTRO = "Tell us what you're seeing. We'll inspect, find the cause and give you a written quotation — with no obligation.";

/** Three short points, without full stops, like the rest of the list. */
function closingPoints() {
  return [cta.callback, cta.quoteNote, site.inspection.isFree ? "Free site inspection, with no obligation" : "No obligation to go ahead"].map(
    (point) => point.replace(/\.$/, ""),
  );
}

/** The phone number, large, with WhatsApp beside it. */
function DirectContact({ whatsappText, location }: { whatsappText: string; location: string }) {
  return (
    <div className="flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
      <a
        href={site.contact.phone.href}
        className="group inline-flex items-center gap-3 font-heading text-[1.75rem] leading-none font-bold text-white hover:text-wave-300 sm:text-[2rem]"
        {...trackAttrs("call_click", location)}
      >
        <span className="flex size-11 items-center justify-center rounded-full bg-wave-300 text-navy-900">
          <Phone className="size-5" aria-hidden="true" />
        </span>
        <span className="tabular">{site.contact.phone.display}</span>
      </a>
      <Button
        href={whatsappUrl(whatsappText)}
        variant="whatsapp-light"
        icon={<WhatsAppIcon className="size-5" />}
        track={{ event: "whatsapp_click", location }}
      >
        {cta.whatsapp}
      </Button>
    </div>
  );
}

/** The compact form on a white card. Its submit button is the band's one primary action. */
function FormCard({
  formOptions,
  defaultService,
  defaultArea,
  location,
  className,
}: {
  formOptions: FormOptions;
  defaultService?: string;
  defaultArea?: string;
  location: string;
  className?: string;
}) {
  return (
    <div className={cn("rounded-md bg-white p-5 text-ink shadow-float sm:p-7", className)}>
      <h3 className="text-h4 text-navy-900">Request a call back</h3>
      <ContactForm
        className="mt-4"
        variant="compact"
        location={location}
        services={formOptions.services}
        areas={formOptions.areas}
        defaultService={defaultService}
        defaultArea={defaultArea}
        fieldsClassName="sm:grid-cols-2"
      />
    </div>
  );
}

/**
 * The end of a page. With the form (home, service and area pages), or with
 * buttons only (services index, Our work, About, FAQ). Contact and Thank you
 * have none.
 */
export function ClosingBand({
  variant = "form",
  title = DEFAULT_TITLE,
  intro = DEFAULT_INTRO,
  formOptions,
  defaultService,
  defaultArea,
  whatsappText,
  location,
}: {
  variant?: "form" | "buttons";
  title?: string;
  intro?: string;
  formOptions?: FormOptions;
  defaultService?: string;
  defaultArea?: string;
  whatsappText: string;
  location: string;
}) {
  const withForm = variant === "form" && formOptions;
  return (
    <section aria-labelledby="closing-title" className="tone-navy bg-navy-900 text-white">
      <Container className={cn("py-16 sm:py-20 lg:py-24", withForm && "grid gap-12 lg:grid-cols-12 lg:gap-10")}>
        <div className={cn(withForm ? "lg:col-span-6 lg:pt-4" : "max-w-3xl")}>
          <span className="membrane-rule mb-6" aria-hidden="true" />
          <h2 id="closing-title" className="text-h2 text-white">
            {title}
          </h2>
          <p className="mt-5 max-w-xl text-lead text-white/80">{intro}</p>
          <ul className="mt-8 space-y-3">
            {closingPoints().map((point) => (
              <li key={point} className="flex items-start gap-3 text-white/90">
                <Check className="mt-1 size-5 shrink-0 text-wave-300" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-10">
            {withForm ? null : (
              <Button href="/contact" size="lg" className="mb-6" track={{ event: "cta_click", location }}>
                {cta.primary}
              </Button>
            )}
            <DirectContact whatsappText={whatsappText} location={location} />
          </div>
        </div>
        {withForm ? (
          <FormCard
            className="lg:col-span-5 lg:col-start-8 lg:self-start"
            formOptions={formOptions}
            defaultService={defaultService}
            defaultArea={defaultArea}
            location={location}
          />
        ) : null}
      </Container>
    </section>
  );
}

/**
 * Home: the last screen answers the common questions and converts — the FAQs
 * beside the phone number, WhatsApp and the compact form, in one navy band.
 */
export function FaqClosing({
  faqs,
  formOptions,
  whatsappText,
  location,
  faqAction,
}: {
  faqs: FAQ[];
  formOptions: FormOptions;
  whatsappText: string;
  location: string;
  faqAction?: ReactNode;
}) {
  return (
    // navy-900, like ClosingBand, so the band reads apart from the navy-950 footer below it.
    <section aria-labelledby="faq-title" className="tone-navy bg-navy-900 text-white">
      <Container className="grid gap-12 py-16 sm:gap-16 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:py-24">
        <div className="lg:col-span-6">
          <h2 id="faq-title" className="text-h2 text-white">
            Questions we&apos;re asked most
          </h2>
          <FAQAccordion faqs={faqs} tone="dark" className="mt-8" />
          {faqAction ?? (
            <Link
              href="/faq"
              className="mt-6 inline-flex items-center gap-2 font-semibold text-wave-300 underline-offset-[6px] hover:text-white hover:underline"
            >
              All FAQs
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          )}
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <span className="membrane-rule mb-6" aria-hidden="true" />
          <h2 id="closing-title" className="text-h3 text-white">
            {DEFAULT_TITLE}
          </h2>
          <p className="mt-3 text-white/80">{DEFAULT_INTRO}</p>
          <div className="mt-6">
            <DirectContact whatsappText={whatsappText} location={location} />
          </div>
          <FormCard className="mt-8" formOptions={formOptions} location={location} />
        </div>
      </Container>
    </section>
  );
}
