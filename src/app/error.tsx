"use client";

import { Phone, RotateCcw } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { site } from "@/config/site";
import { whatsappMessage, whatsappUrl } from "@/lib/whatsapp";

/**
 * Route-level error boundary. Whatever broke, the visitor can still reach us,
 * so the phone and WhatsApp options are always shown.
 */
export default function Error({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <section aria-labelledby="error-title" className="border-b border-concrete-300 bg-concrete-50">
      <Container className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-2xl">
          <p className="label text-royal-700">Error</p>
          <h1 id="error-title" className="mt-3 text-h1">
            Something went wrong on our side
          </h1>
          <p className="mt-5 text-lead text-ink">
            Sorry about that. Try again, or contact us directly. We&apos;ll still get back to you quickly.
          </p>
          {error.digest ? <p className="mt-3 font-mono text-xs text-ink-subtle">Reference: {error.digest}</p> : null}
          {/* Not a conversion, so the retry is navy: the wave-blue fill stays for "Get Free Inspection" alone. */}
          <Button onClick={() => retry()} variant="secondary" size="lg" className="mt-8" icon={<RotateCcw className="size-4" aria-hidden="true" />}>
            Try again
          </Button>
          <div className="mt-8 flex flex-col gap-3 border-t border-concrete-300 pt-6 sm:flex-row sm:flex-wrap">
            <Button href={site.contact.phone.href} variant="outline" icon={<Phone className="size-4" aria-hidden="true" />}>
              Call {site.contact.phone.display}
            </Button>
            <Button href={whatsappUrl(whatsappMessage())} variant="whatsapp-outline" icon={<WhatsAppIcon className="size-5" />}>
              WhatsApp us
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
