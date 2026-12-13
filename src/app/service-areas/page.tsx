import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/layout/section-header";
import { ZoneMap } from "@/components/media/zone-map";
import { ClosingBand } from "@/components/sections/closing-band";
import { HeroSection } from "@/components/sections/hero-section";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { cta, site } from "@/config/site";
import { getAreas, getFormOptions } from "@/lib/content";
import { buildMetadata, withCity, withCta } from "@/lib/seo";
import { whatsappMessage, whatsappUrl } from "@/lib/whatsapp";

export const metadata = buildMetadata({
  title: withCity("Areas We Serve"),
  description: withCta(`The areas we cover across ${site.market.serviceRegion}, with the waterproofing problems we come across most often in each one.`),
  path: "/service-areas",
});

const zoneId = (zone: string) => `zone-${zone.replace(/\W+/g, "-").toLowerCase()}`;

export default async function ServiceAreasPage() {
  const [areas, formOptions] = await Promise.all([getAreas(), getFormOptions()]);
  const zones = Array.from(new Set(areas.map((area) => area.zone))).map((zone) => ({
    name: zone,
    areas: areas.filter((area) => area.zone === zone),
  }));
  const footprint = site.market.projectFootprint;

  return (
    <>
      <HeroSection
        variant="page"
        breadcrumbs={[{ name: "Service areas", href: "/service-areas" }]}
        eyebrow="Service areas"
        title={`Waterproofing across ${site.market.serviceRegion}`}
        intro={`From our office in ${site.contact.address.locality} we cover ${areas.length} areas in ${zones.length} zones. Pick yours to see the problems we come across most often there.`}
        cta={{ whatsappText: whatsappMessage(), location: "areas-hero" }}
        aside={
          <figure className="mx-auto max-w-md rounded-md border border-concrete-300 bg-white p-3 shadow-card sm:p-4 lg:max-w-none">
            <ZoneMap />
            <figcaption className="mt-3 px-1 text-small text-ink-muted">
              Schematic, not to scale. Our office is in {site.contact.address.locality}.
            </figcaption>
          </figure>
        }
      />

      <Section labelledBy="areas-list-title">
        <SectionHeader variant="split" id="areas-list-title" title="Choose your area" intro="Each page covers a cluster of neighbouring localities, with the problems we see most there." />
        <div className="mt-10 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {zones.map((zone) => (
            <section key={zone.name} aria-labelledby={zoneId(zone.name)} className="border-t-2 border-navy-900 pt-5">
              <h3 id={zoneId(zone.name)} className="text-h4">
                {zone.name}
              </h3>
              <ul className="hairline-rows mt-3">
                {zone.areas.map((area) => (
                  <li key={area.slug}>
                    <Link href={`/service-areas/${area.slug}`} className="group block py-3.5">
                      <span className="flex items-center justify-between gap-3 font-semibold text-navy-900 group-hover:text-royal-700">
                        <span className="underline-offset-4 group-hover:underline">{area.name}</span>
                        <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-royal-700 transition-transform group-hover:translate-x-0.5" />
                      </span>
                      {area.commonProblems[0] ? (
                        <span className="mt-1 block text-small text-ink-muted">{area.commonProblems[0].problem}</span>
                      ) : null}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <div className="mt-14 grid gap-6 rounded-md bg-concrete-100 p-6 sm:p-8 lg:mt-16 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-8">
            <h2 className="text-h3">Don&apos;t see your area?</h2>
            <p className="mt-2 max-w-2xl text-ink">
              Ask us. Larger jobs can often be arranged further afield.
              {footprint.length > 0 ? ` Our projects have also taken us to ${footprint.slice(0, -1).join(", ")} and ${footprint.at(-1)}.` : null}
            </p>
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <Button
              href={whatsappUrl(whatsappMessage())}
              variant="whatsapp-outline"
              icon={<WhatsAppIcon className="size-5" />}
              track={{ event: "whatsapp_click", location: "areas-index" }}
            >
              Ask on WhatsApp
            </Button>
          </div>
        </div>
      </Section>

      <ClosingBand
        title={`${cta.contactHeading.replace(/^./, (c) => c.toUpperCase())} near you`}
        intro={`Choose your area in the form and we'll arrange a visit. ${cta.quoteNote}`}
        formOptions={formOptions}
        whatsappText={whatsappMessage()}
        location="areas-closing"
      />
    </>
  );
}
