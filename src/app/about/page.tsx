import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/layout/section-header";
import { MapFacade } from "@/components/media/map-facade";
import { SiteImage } from "@/components/media/site-image";
import { ClientMark } from "@/components/sections/clients-section";
import { ClosingBand } from "@/components/sections/closing-band";
import { HeroSection } from "@/components/sections/hero-section";
import { HowWeWorkLink } from "@/components/sections/how-we-work-band";
import { Button } from "@/components/ui/button";
import { PlaceholderBadge } from "@/components/ui/placeholder-badge";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { capabilities, cta, site } from "@/config/site";
import { trackAttrs } from "@/lib/analytics";
import { getAreas, getCertifications, getClients, getProofStripClients, getStats, getTeam } from "@/lib/content";
import { buildMetadata, withCta } from "@/lib/seo";
import { whatsappMessage, whatsappUrl } from "@/lib/whatsapp";

export const metadata = buildMetadata({
  title: "About Us",
  description: withCta(
    `${site.name} is a waterproofing company in ${site.contact.address.locality}, ${site.market.primaryCity}. We find the cause of a leak before quoting, then fix it properly.`,
  ),
  path: "/about",
});

const approach = [
  {
    title: "Diagnosis first",
    text: "Moisture readings, flood tests and pressure tests show where water is getting in before we recommend anything.",
  },
  {
    title: "Workmanship you can check",
    text: "The specified system, the right number of coats and a water test before handover where the area allows it.",
  },
  {
    title: "Safe, clean sites",
    text: "Proper safety gear, floors and furniture protected, and debris cleared every day.",
  },
];

const values = [
  { title: "Honest diagnosis", text: "We tell you what's actually wrong, even when the fix is small." },
  { title: "Done properly", text: "Surface preparation, the right thickness and proper curing. No shortcuts that show up next monsoon." },
  { title: "Clear communication", text: "Written quotations, agreed schedules and updates at every stage." },
  { title: "Respect for your home", text: "Protected floors, tidy sites and a team that cleans up after itself." },
  { title: "Straight answers", text: "If the problem is something we don't fix — or doesn't need fixing yet — we'll say so." },
];

const credentialLabels = {
  certification: "Training & certification",
  licence: "Registration",
  insurance: "Insurance",
  membership: "Safety & memberships",
};

const list = (items: string[]) => `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`;

export default async function AboutPage() {
  const [team, stats, certifications, areas, logos, clients] = await Promise.all([
    getTeam(),
    getStats(),
    getCertifications(),
    getAreas(),
    getProofStripClients(),
    getClients(),
  ]);
  const { address } = site.contact;
  const zones = Array.from(new Set(areas.map((area) => area.zone)));
  const figures = stats.filter((stat) => stat.id !== "warranty");
  const strip = logos.filter((client) => client.logo).slice(0, 6);

  return (
    <>
      <HeroSection
        variant="page"
        breadcrumbs={[{ name: "About us", href: "/about" }]}
        eyebrow="About us"
        title={`A ${site.market.primaryCity} waterproofing company that diagnoses first`}
        intro={`We're based in ${address.locality} and work across ${site.market.serviceRegion}. We fix leaks by finding the cause, not by painting over the stain.`}
        aside={
          <figure className="border-l-4 border-wave-500 pl-6 lg:pl-8">
            <blockquote className="font-heading text-h3 leading-snug font-semibold text-navy-900">
              &ldquo;If we can&apos;t show you where the water is getting in, we shouldn&apos;t be quoting to fix it.&rdquo;
            </blockquote>
            <figcaption className="mt-5 text-small text-ink-muted">The principle behind every inspection</figcaption>
          </figure>
        }
      />

      {/* Story: confirmed facts from the company profile only. */}
      <Section labelledBy="story-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <SectionHeader id="story-title" title="Why we work this way" />
            <div className="mt-8 max-w-[68ch] space-y-5 text-ink">
              <p className="text-lead">
                {site.name} waterproofs and repairs leaks in flats, bungalows, housing societies, commercial buildings and industrial
                sites across {site.market.serviceRegion}.
              </p>
              <p>
                Most leaks that keep coming back were &ldquo;repaired&rdquo; at the stain, not where the water was getting in. So every
                job starts the same way: we trace the water with moisture readings, flood and pressure tests and a careful look at
                everything around the problem. Only then do we recommend a system and put a price on it, in writing.
              </p>
              <p>
                {site.market.primaryCity} makes that diagnosis matter. Four months of heavy rain, wind-driven rain on tall and
                sea-facing walls, salt air near the coast and a large number of older society buildings mean a leak rarely has one
                simple cause.
              </p>
              <p>
                {capabilities.team} {capabilities.assessment}
              </p>
            </div>
            {figures.length > 0 ? (
              <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-concrete-300 pt-8 sm:grid-cols-3">
                {figures.map((stat) => (
                  <div key={stat.id} className="flex flex-col-reverse justify-end gap-2">
                    <dt className="text-small text-ink-muted">{stat.label}</dt>
                    <dd className="tabular font-heading text-[2.5rem] leading-none font-bold text-navy-900">
                      {stat.value}
                      <span className="text-[0.6em]">{stat.suffix}</span>
                      <PlaceholderBadge show={stat.placeholder} className="ml-2 align-middle" />
                    </dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <figure>
              <SiteImage image="about" fill sizes="(min-width: 1024px) 30vw, 100vw" className="aspect-[4/5] rounded-sm max-lg:aspect-[16/10]" />
              <figcaption className="mt-2 text-small text-ink-muted">Stock photo: a Mumbai housing society.</figcaption>
            </figure>
            <dl className="mt-8 space-y-5">
              <div>
                <dt className="label text-royal-700">What we waterproof</dt>
                <dd className="mt-2 text-ink">{list(capabilities.scope.map((item, i) => (i === 0 ? item : item.toLowerCase())))}.</dd>
              </div>
              <div>
                <dt className="label text-royal-700">Treatments</dt>
                <dd className="mt-2 text-ink">
                  {capabilities.treatments.map((item) => `${item.title}: ${item.description.replace(/\.$/, "").toLowerCase()}`).join(". ")}.
                </dd>
              </div>
              <div>
                <dt className="label text-royal-700">Systems we work with</dt>
                <dd className="mt-2 text-ink">{list(capabilities.materialBrands)}.</dd>
              </div>
            </dl>
          </div>
        </div>
      </Section>

      {/* Approach: three numbered rows. */}
      <Section tone="quiet" labelledBy="approach-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
          <SectionHeader
            className="lg:col-span-4"
            id="approach-title"
            title="Our approach"
            intro="Three habits that separate a lasting repair from a temporary one."
            action={<HowWeWorkLink />}
          />
          <ol className="border-b border-concrete-300 lg:col-span-8">
            {approach.map((item, i) => (
              <li key={item.title} className="grid gap-2 border-t border-concrete-300 py-6 sm:grid-cols-[4rem_minmax(0,1fr)] sm:gap-6">
                <span className="tabular font-heading text-h3 leading-none font-bold text-royal-700">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-h4">{item.title}</h3>
                  <p className="mt-1.5 text-ink">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* Values: an editorial list on navy. */}
      <Section tone="navy" labelledBy="values-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SectionHeader id="values-title" tone="dark" title="What we stand for" />
            <p className="mt-6 text-lead text-white/80">
              Keep homes and buildings dry by fixing the cause of water damage properly, the first time, and be the contractor people
              recommend to their neighbours and their society.
            </p>
          </div>
          <ol className="hairline-rows lg:col-span-7">
            {values.map((value, i) => (
              <li key={value.title} className="flex gap-5 py-5 first:pt-0">
                <span className="label tabular mt-1.5 w-6 shrink-0 text-wave-300">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-h4 text-white">{value.title}</h3>
                  <p className="mt-1 text-white/80">{value.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* Client excerpt: a strip of logos, linking to the full wall. */}
      {strip.length > 0 ? (
        <Section spacing="compact" labelledBy="about-clients-title">
          <SectionHeader
            variant="compact"
            id="about-clients-title"
            title="Organisations we've worked for"
            action={
              <Link
                href="/projects#clients-title"
                className="inline-flex min-h-11 items-center gap-2 font-semibold text-royal-700 underline-offset-[6px] hover:underline"
              >
                See all {clients.length} clients
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            }
          />
          <ul className="mt-8 grid grid-cols-2 gap-px border-y border-concrete-300 bg-concrete-300 sm:grid-cols-3 lg:grid-cols-6">
            {strip.map((client) => (
              <li key={client.slug} className="group flex h-24 items-center justify-center bg-white px-4">
                <ClientMark client={client} />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {/* Office and map. */}
      <Section tone="quiet" labelledBy="office-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <SectionHeader id="office-title" title={`Our office in ${address.locality}`} intro={`We cover ${areas.length} areas in ${zones.length} zones from here.`} />
            <address className="mt-8 space-y-4 not-italic">
              <p className="flex gap-3">
                <MapPin className="mt-1 size-5 shrink-0 text-royal-700" aria-hidden="true" />
                <span className="text-navy-900">{address.full}</span>
              </p>
              <a
                href={site.contact.phone.href}
                className="flex min-h-11 items-center gap-3 font-semibold text-navy-900 hover:underline"
                {...trackAttrs("call_click", "about-office")}
              >
                <Phone className="size-5 text-royal-700" aria-hidden="true" />
                <span className="tabular">{site.contact.phone.display}</span>
              </a>
              <a href={`mailto:${site.contact.email}`} className="flex min-h-11 items-center gap-3 text-navy-900 hover:underline">
                <Mail className="size-5 shrink-0 text-royal-700" aria-hidden="true" />
                <span className="min-w-0 [overflow-wrap:anywhere]">{site.contact.email}</span>
              </a>
            </address>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                href={whatsappUrl(whatsappMessage())}
                variant="whatsapp-outline"
                icon={<WhatsAppIcon className="size-5" />}
                track={{ event: "whatsapp_click", location: "about-office" }}
              >
                {cta.whatsapp}
              </Button>
              <Button href="/service-areas" variant="outline" iconRight={<ArrowRight className="size-4" aria-hidden="true" />}>
                Areas we cover
              </Button>
            </div>
          </div>
          <div className="lg:col-span-8">
            <MapFacade query={site.contact.mapEmbedQuery} mapsUrl={site.contact.mapsUrl} addressLabel={address.full} />
          </div>
        </div>
      </Section>

      {team.length > 0 ? (
        <Section labelledBy="team-title">
          <SectionHeader variant="split" id="team-title" title="The people who run your project" intro="Names and roles from our company profile." />
          <ul className="mt-10 grid gap-x-10 border-b border-concrete-300 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => (
              <li key={member.id} className="flex items-start gap-4 border-t border-concrete-300 py-5">
                <span
                  aria-hidden="true"
                  className="flex size-12 shrink-0 items-center justify-center rounded-sm bg-navy-900 font-heading text-lg font-bold tracking-wider text-white"
                >
                  {member.initials}
                </span>
                <div>
                  <h3 className="text-h4">
                    {member.name} <PlaceholderBadge show={member.placeholder} />
                  </h3>
                  <p className="text-small font-semibold text-royal-700">{member.role}</p>
                  <p className="mt-1 text-small text-ink-muted">{member.bio}</p>
                </div>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {certifications.length > 0 ? (
        <Section tone="quiet" labelledBy="credentials-title">
          <SectionHeader variant="split" id="credentials-title" title="Registration, insurance and training" />
          <ul className="mt-10 grid gap-x-10 border-b border-concrete-300 sm:grid-cols-2 lg:grid-cols-4">
            {certifications.map((item) => (
              <li key={item.id} className="border-t border-concrete-300 py-5">
                <div className="flex items-center justify-between gap-2">
                  <p className="label text-royal-700">{credentialLabels[item.kind]}</p>
                  <PlaceholderBadge show={item.placeholder} />
                </div>
                <p className="mt-3 text-h4 font-heading font-bold text-navy-900">{item.title}</p>
                <p className="mt-1 text-small text-ink-muted">{item.detail}</p>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <ClosingBand
        variant="buttons"
        title="Let's find out what's causing your leak"
        whatsappText={whatsappMessage()}
        location="about-closing"
      />
    </>
  );
}
