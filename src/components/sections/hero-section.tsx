import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/layout/breadcrumbs";
import { Container } from "@/components/layout/container";
import { Eyebrow } from "@/components/layout/section-heading";
import { ContactForm, type FormOption } from "@/components/forms/contact-form";
import { SiteImage } from "@/components/media/site-image";
import { PlaceholderBadge } from "@/components/ui/placeholder-badge";
import { cta, site } from "@/config/site";
import { getImage } from "@/content/images";
import { isShown } from "@/lib/samples";
import { cn } from "@/lib/utils";
import { whatsappMessage } from "@/lib/whatsapp";
import type { Fact, HeroSlide, ImageAsset } from "@/types/content";
import { HeroCtas } from "./hero-ctas";
import { TrustStrip } from "./trust-strip";

/* ------------------------------------------------------------------ */
/* Home                                                                */
/* ------------------------------------------------------------------ */

/**
 * How much navy to lay over a photo so its light areas end up about as bright
 * as a mid grey: bright photos are toned down, dark ones are left alone. With
 * every photo evened out, one light scrim keeps the hero text readable on all
 * of them, whichever photos are swapped in later.
 */
function shadeFor(...photos: ImageAsset[]) {
  const target = 125; // sRGB level the brightest areas are brought down to
  const navy = 19; // roughly navy-950
  const highlights = Math.max(...photos.map((photo) => photo.highlights ?? 0));
  const level = 255 * (highlights <= 0.0031308 ? 12.92 * highlights : 1.055 * highlights ** (1 / 2.4) - 0.055);
  return Math.round(Math.min(0.6, Math.max(0, (level - target) / (level - navy))) * 100) / 100;
}

function HomeHero({
  formOptions,
  slide,
}: {
  formOptions: { services: FormOption[]; areas: FormOption[] };
  slide: HeroSlide;
}) {
  const shade = shadeFor(getImage(slide.image), getImage(slide.portraitImage));
  return (
    // Large screens: pulled up under the header, which stays transparent over the photo until the page scrolls.
    <section aria-labelledby="hero-title" className="tone-navy relative isolate overflow-hidden bg-navy-950 text-white lg:-mt-20">
      {/* Phones and tablets: the photo as a band above the text (the skyline, not just sky).
          Large screens: full bleed behind the text and the form. */}
      <SiteImage
        image={slide.image}
        portrait={slide.portraitImage}
        fill
        preload
        // Height-bound on most laptops, so the photo renders wider than the window.
        sizes="(min-width: 1440px) 100vw, 1440px"
        portraitSizes="100vw"
        className="aspect-video max-h-[50svh] w-full lg:absolute lg:inset-0 lg:-z-20 lg:aspect-auto lg:max-h-none"
        imgClassName="object-[50%_85%] lg:object-center"
      />
      {/* Evens out bright photos, so the scrim below works for any photo swapped in later. */}
      <span aria-hidden="true" className="absolute inset-0 -z-10 hidden bg-navy-950 lg:block" style={{ opacity: shade }} />
      {/* Under the transparent header: enough navy for its white links and logo on any photo. */}
      <span aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 hidden h-44 bg-linear-to-b from-navy-950/80 to-transparent lg:block" />
      <Container className="grid gap-10 pt-8 pb-12 sm:pt-10 lg:min-h-[min(calc(100svh-2.5rem),55rem)] lg:grid-cols-12 lg:content-center lg:items-center lg:pt-32 lg:pb-16">
        <div className="relative lg:col-span-7">
          {/* Large screens: navy only behind the text, at least 60% wherever text sits (4.5:1 on any photo). */}
          <span aria-hidden="true" className="hero-scrim" />
          <div className="relative">
            <h1 id="hero-title" className="text-display text-white">
              {site.market.primaryCity} waterproofing that fixes the cause
            </h1>
            <p className="mt-5 max-w-xl text-lead text-white/90 lg:mt-6">
              We find where the water gets in and repair that, not the stain — for flats, housing societies and businesses across{" "}
              {site.market.serviceRegion}.
            </p>
            <HeroCtas className="mt-8" whatsappText={whatsappMessage()} location="home-hero" primary="mobile" urgent />
            <TrustStrip limit={3} layout="row" className="mt-8 border-t border-white/20 pt-6" />
          </div>
        </div>
        <div className="hidden lg:col-span-4 lg:col-start-9 lg:block">
          <div className="rounded-md bg-white p-6 text-ink shadow-float">
            <h2 className="text-h4 text-navy-900">{cta.contactHeading}</h2>
            <p className="mt-1 text-small text-ink-muted">{cta.quoteNote}</p>
            <ContactForm
              className="mt-4"
              variant="compact"
              location="home-hero"
              services={formOptions.services}
              areas={formOptions.areas}
            />
          </div>
        </div>
      </Container>
      <p className="absolute top-3 right-3 rounded-xs bg-navy-950/70 px-2 py-1 text-[0.75rem] text-white/85 lg:top-auto lg:bottom-3">
        {slide.label} (stock photo)
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Service hero: navy, photo bleeding off the right edge, fact bar      */
/* (service pages, and case studies with their "after" photo)          */
/* ------------------------------------------------------------------ */

export interface FactItem {
  label: string;
  fact: Fact;
}

function ServiceHero({
  breadcrumbs,
  eyebrow,
  title,
  intro,
  image,
  facts,
  contactHref,
  whatsappText,
  location,
  badge,
  visual,
}: {
  breadcrumbs: Crumb[];
  eyebrow?: string;
  title: string;
  intro: string;
  image: string;
  facts: FactItem[];
  contactHref: string;
  whatsappText: string;
  location: string;
  /** E.g. the "Sample project" badge in preview builds. */
  badge?: ReactNode;
  /** Shown in place of the photo, on a light panel (e.g. the service's system section). */
  visual?: ReactNode;
}) {
  // Unconfirmed facts (e.g. sample durations) are hidden on the live site.
  const visibleFacts = facts.filter((item) => isShown(item.fact));
  return (
    <section aria-labelledby="hero-title" className="tone-navy bg-navy-900 text-white">
      <div className="relative">
        <Container className="grid lg:min-h-[36rem] lg:grid-cols-12 lg:items-center">
          <div className="py-10 sm:py-14 lg:col-span-6 lg:py-20">
            <Breadcrumbs items={breadcrumbs} tone="dark" className="mb-8" />
            {eyebrow || badge ? (
              <div className="mb-4 flex flex-wrap items-center gap-3">
                {eyebrow ? <Eyebrow tone="dark">{eyebrow}</Eyebrow> : null}
                {badge}
              </div>
            ) : null}
            <h1 id="hero-title" className="text-h1 text-white">
              {title}
            </h1>
            <p className="mt-5 max-w-xl text-lead text-white/85">{intro}</p>
            <HeroCtas className="mt-8" contactHref={contactHref} whatsappText={whatsappText} location={location} />
          </div>
        </Container>
        {visual ? (
          <div className="flex items-center bg-concrete-50 px-4 py-10 text-ink sm:px-8 sm:py-12 lg:absolute lg:inset-y-0 lg:right-0 lg:w-[46%] lg:px-12 xl:px-16">
            {visual}
          </div>
        ) : (
          <SiteImage
            image={image}
            fill
            preload
            sizes="(min-width: 1024px) 46vw, 100vw"
            className="aspect-[16/10] sm:aspect-[2/1] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[46%]"
          />
        )}
      </div>
      {visibleFacts.length > 0 ? (
        <div className="border-t border-white/15 bg-navy-950">
          <Container>
            {/* One row on desktop however many facts are confirmed (duration joins once it is). */}
            <dl className="grid gap-x-8 gap-y-5 py-7 sm:grid-cols-2 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none">
              {visibleFacts.map((item) => (
                <div key={item.label}>
                  <dt className="label text-wave-300">{item.label}</dt>
                  <dd className="mt-1.5 font-semibold text-white">
                    {item.fact.value} <PlaceholderBadge show={item.fact.placeholder} />
                  </dd>
                </div>
              ))}
            </dl>
          </Container>
        </div>
      ) : null}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Page hero: typographic, light or navy, with an optional drawing      */
/* ------------------------------------------------------------------ */

function PageHero({
  breadcrumbs,
  eyebrow,
  title,
  intro,
  tone = "light",
  aside,
  cta: ctaProps,
  children,
  className,
}: {
  breadcrumbs: Crumb[];
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  /** `light` (concrete) for most pages; `navy` for area pages, beside the map. */
  tone?: "light" | "navy";
  /** A drawing or quote beside the text on large screens (below it on smaller ones). No photos. */
  aside?: ReactNode;
  /** The hero's actions: the primary CTA, Call and WhatsApp. */
  cta?: { whatsappText: string; location: string; contactHref?: string };
  children?: ReactNode;
  className?: string;
}) {
  const navy = tone === "navy";
  return (
    <section
      aria-labelledby="hero-title"
      className={cn(navy ? "tone-navy bg-navy-900 text-white" : "border-b border-concrete-300 bg-concrete-50", className)}
    >
      <Container
        className={cn(
          "py-10 sm:py-14 lg:py-16",
          aside && "grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12",
        )}
      >
        <div className={cn(aside && "lg:col-span-7")}>
          <Breadcrumbs items={breadcrumbs} tone={navy ? "dark" : "light"} className="mb-8 lg:mb-10" />
          <div className="max-w-3xl">
            {eyebrow ? (
              <Eyebrow tone={navy ? "dark" : "light"} className="mb-4">
                {eyebrow}
              </Eyebrow>
            ) : null}
            <h1 id="hero-title" className={cn("text-h1", navy && "text-white")}>
              {title}
            </h1>
            {intro ? <div className={cn("mt-5 max-w-2xl text-lead", navy ? "text-white/85" : "text-ink")}>{intro}</div> : null}
          </div>
          {ctaProps ? (
            <HeroCtas
              className="mt-8"
              tone={navy ? "dark" : "light"}
              contactHref={ctaProps.contactHref}
              whatsappText={ctaProps.whatsappText}
              location={ctaProps.location}
            />
          ) : null}
          {children ? <div className="mt-8">{children}</div> : null}
        </div>
        {aside ? <div className="lg:col-span-5">{aside}</div> : null}
      </Container>
    </section>
  );
}

type HeroSectionProps =
  | ({ variant: "home" } & Parameters<typeof HomeHero>[0])
  | ({ variant: "service" } & Parameters<typeof ServiceHero>[0])
  | ({ variant: "page" } & Parameters<typeof PageHero>[0]);

/** One entry point for every hero layout on the site. */
export function HeroSection(props: HeroSectionProps) {
  if (props.variant === "home") return <HomeHero {...props} />;
  if (props.variant === "service") return <ServiceHero {...props} />;
  return <PageHero {...props} />;
}
