import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { cta, site } from "@/config/site";
import { trackAttrs } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { whatsappUrl } from "@/lib/whatsapp";

/**
 * A hero's actions: the primary CTA, Call (the number itself on desktop) and
 * WhatsApp, outlined so it never competes with the primary. `id="hero-cta"`
 * lets the header CTA, the floating WhatsApp button and the phone action bar
 * wait until these have scrolled out of view.
 *
 * `primary="mobile"` hides the primary button on desktop, where the hero's
 * form (and its submit button) is the one primary action.
 */
export function HeroCtas({
  contactHref = "/contact",
  whatsappText,
  location,
  primary = "always",
  urgent = false,
  tone = "dark",
  className,
}: {
  contactHref?: string;
  whatsappText: string;
  location: string;
  primary?: "always" | "mobile";
  /** Phones: add the "Leaking right now?" call link under the buttons. */
  urgent?: boolean;
  /** `dark` for navy heroes, `light` for white and concrete ones. */
  tone?: "dark" | "light";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <div id="hero-cta" className={className}>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Button
          href={contactHref}
          size="lg"
          className={primary === "mobile" ? "lg:hidden" : undefined}
          iconRight={<ArrowRight className="size-5" aria-hidden="true" />}
          track={{ event: "cta_click", location }}
        >
          {cta.primary}
        </Button>
        <div className="grid grid-cols-2 gap-3 sm:flex">
          <Button
            href={site.contact.phone.href}
            size="lg"
            variant={dark ? "outline-light" : "outline"}
            // Half-width on phones: less side padding so the labels fit at 320px.
            className="max-sm:px-3"
            icon={<Phone className="size-5" aria-hidden="true" />}
            track={{ event: "call_click", location }}
          >
            <span className="lg:hidden">{cta.call}</span>
            <span className="tabular hidden lg:inline">{site.contact.phone.display}</span>
          </Button>
          <Button
            href={whatsappUrl(whatsappText)}
            size="lg"
            variant={dark ? "whatsapp-light" : "whatsapp-outline"}
            className="max-sm:px-3"
            icon={<WhatsAppIcon className="size-5" />}
            track={{ event: "whatsapp_click", location }}
          >
            WhatsApp
          </Button>
        </div>
      </div>
      {urgent && site.urgentLeak.enabled ? (
        <a
          href={site.contact.phone.href}
          className={cn(
            "mt-4 inline-flex items-center gap-2 font-semibold underline-offset-4 hover:underline lg:hidden",
            dark ? "text-wave-300 hover:text-white" : "text-royal-700",
          )}
          {...trackAttrs("call_click", `${location}-urgent`)}
        >
          <Phone className="size-4" aria-hidden="true" />
          {site.urgentLeak.label}
        </a>
      ) : null}
    </div>
  );
}
