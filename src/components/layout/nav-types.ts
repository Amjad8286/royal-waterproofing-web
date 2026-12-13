import type { LayerKind } from "@/content/systems";
import type { IconName } from "@/types/content";

/** Serialisable navigation data passed from the server layout to client nav components. */
export interface NavService {
  slug: string;
  name: string;
  summary: string;
  icon: IconName;
  /** The service's system section as layer kinds for the menu thumbnail; null for leak detection (tests, not layers). */
  thumb: LayerKind[] | null;
}

export interface NavGroup {
  id: string;
  label: string;
  description: string;
  services: NavService[];
}

/** slug → display name, for page-aware CTA and WhatsApp messages. */
export interface NavLookups {
  services: Record<string, string>;
  areas: Record<string, string>;
}

/** Which optional pages have real content (and so belong in the navigation). */
export interface NavAvailability {
  caseStudies: boolean;
  gallery: boolean;
  reviews: boolean;
}
