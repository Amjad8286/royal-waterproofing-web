import type { CSSProperties } from "react";
import { Section } from "@/components/layout/section";
import { SectionHeader } from "@/components/layout/section-header";
import { SiteImage } from "@/components/media/site-image";
import { getImage } from "@/content/images";
import type { Client } from "@/types/content";
import { ClientWall } from "./client-wall";

/**
 * Logos are sized by optical weight rather than by box: wider logos get less
 * height, so a square emblem and a long wordmark look equally prominent — but
 * only a little less, or a long lockup's lettering becomes unreadable. (A
 * height of 3rem × ratio^-0.25 gives Tata ~46px tall, Adani ~37px and
 * Godrej & Boyce ~32px.) Returns the width in rem.
 */
function logoWidth(width: number, height: number) {
  const ratio = width / height;
  const rem = 3 * ratio ** -0.25 * ratio;
  return Math.round(rem * 100) / 100;
}

/** The widest a logo gets: a wide-screen tile (one sixth of the container) less its padding. */
const MAX_LOGO_REM = 10.75;

/**
 * Greyscale turns pale logos (gold, yellow) almost white beside dark ones, so
 * at rest they're darkened until their artwork is no lighter than this (mean
 * luma, `ink` from `npm run images:meta`). Hover shows the true colours.
 */
const MAX_INK = 0.4;

/** A client's logo, in greyscale until hovered (so mixed brand colours sit calmly beside the names), or its name set as a wordmark. */
export function ClientMark({ client }: { client: Client }) {
  if (client.logo) {
    const logo = getImage(client.logo);
    const width = logoWidth(logo.width, logo.height);
    const dim = logo.ink && logo.ink > MAX_INK ? Math.round((MAX_INK / logo.ink) * 100) / 100 : 1;
    return (
      <div
        className="w-[calc(var(--logo-w)*0.85)] max-w-full sm:w-(--logo-w)"
        style={{ "--logo-w": `${width}rem`, "--logo-dim": dim } as CSSProperties}
      >
        <SiteImage
          // No blurred placeholder: a smudge of a logo reads as a broken image.
          image={{ ...logo, blurDataURL: undefined }}
          alt={client.name}
          sizes={`${Math.min(width, MAX_LOGO_REM)}rem`}
          draggable={false}
          imgClassName="grayscale brightness-(--logo-dim) transition-[filter] duration-300 group-hover:grayscale-0 group-hover:brightness-100"
        />
      </div>
    );
  }
  return (
    <span className="text-balance text-center font-heading text-sm font-semibold uppercase leading-tight tracking-[0.06em] text-ink-muted transition-colors duration-300 group-hover:text-navy-900 sm:text-[0.9375rem]">
      {client.name}
    </span>
  );
}

/** Our work: every organisation the company has worked for. Renders nothing until there are clients to show. */
export function ClientsSection({ clients, tone = "white" }: { clients: Client[]; tone?: "white" | "quiet" }) {
  if (clients.length === 0) return null;
  const withLogo = clients.filter((client) => client.logo);
  const byName = clients.filter((client) => !client.logo);
  return (
    <Section labelledBy="clients-title" tone={tone}>
      <SectionHeader
        variant="split"
        id="clients-title"
        title="Organisations we've worked for"
        intro="Developers, companies, colleges and a hospital, as well as the flats and societies next door."
      />
      <div data-reveal className="mt-12 lg:mt-16">
        <ClientWall
          logos={withLogo.map((client) => <ClientMark key={client.slug} client={client} />)}
          names={byName.map((client) => client.name)}
          namesTitle="Also worked for"
        />
      </div>
    </Section>
  );
}
