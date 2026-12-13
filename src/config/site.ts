import type { Certification, IconName, ProcessStep, Stat, TitledText } from "@/types/content";

/**
 * Single source of truth for business facts.
 *
 * Confirmed facts (name, phone, email, office address, Mumbai, free
 * inspection) are used as-is. Anything not yet confirmed is either left out
 * (`null`) or flagged `placeholder: true`, which hides it on the live site.
 * `pendingFacts` lists what is still missing.
 *
 * Facts marked "company profile" come from the owner's own document,
 * "Royal Waterproofing Co. — Company Profile 2026" (supplied December 2026):
 * experience, projects and clients served, the workmanship warranty, the
 * treatments, materials and brands, and the wider project footprint. They are
 * worded as the profile words them; nothing is rounded up or extended.
 */

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export const flags = {
  /**
   * Preview mode for reviewing layouts: shows the invented sample content
   * (projects, reviews, gallery, team, stats, credentials, warranty terms)
   * with "Sample" badges. Off by default, so the live site only shows real,
   * confirmed content.
   */
  previewSamples: process.env.NEXT_PUBLIC_PREVIEW_SAMPLES === "true",
  /**
   * Search engines may index the site only when explicitly enabled, and never
   * in preview mode, where the invented sample content is on the pages.
   */
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true" && process.env.NEXT_PUBLIC_PREVIEW_SAMPLES !== "true",
};

export const features = {
  /**
   * Photo uploads on the enquiry form. Off until the form backend stores files
   * (src/lib/leads.ts) — until then the form points people to WhatsApp, which
   * does reach you, instead of collecting photos that would be lost.
   */
  photoUploads: false,
  /**
   * A WhatsApp confirmation to the customer for every enquiry (sent by the
   * lead API, src/lib/leads.ts), with no opt-in box on the form. The privacy
   * policy describes it while this is on.
   */
  customerWhatsApp: true,
  /**
   * The website assistant ("Ask us a question", bottom right). It answers
   * from the site's own content only (src/content/chat.ts), costs nothing to
   * run and needs no outside service. Set false to remove it everywhere.
   */
  chatAssistant: true,
};

const address = {
  /** Shown everywhere exactly as written. Keep it identical to the Google Business Profile. */
  full: "S-9, Adarsh Apartment, 7th Rd, Sen Nagar, Santacruz East, Mumbai, Maharashtra 400055",
  street: "S-9, Adarsh Apartment, 7th Rd, Sen Nagar",
  locality: "Santacruz East",
  city: "Mumbai",
  region: "Maharashtra",
  postalCode: "400055",
  /** ISO 3166-1 code, used in structured data. */
  country: "IN",
};

interface Hours {
  display: string;
  short: string;
  spec: { days: string[]; opens: string; closes: string }[];
}

export const site = {
  name: "Royal Waterproofing Co.",
  shortName: "Royal Waterproofing",
  legalName: "Royal Waterproofing Co.",
  tagline: "Diagnosed first. Fixed properly.",
  description:
    "Waterproofing and leakage repair in Mumbai for terraces, bathrooms, external walls, basements and water tanks — for flats, housing societies and businesses. Free site inspection.",
  url: siteUrl,
  /** Open Graph locale and the <html lang> value. */
  locale: "en_IN",
  language: "en-IN",

  market: {
    country: "India",
    primaryCity: "Mumbai",
    /** The cities covered, for structured data. The same cities as `serviceRegion`. */
    cities: ["Mumbai", "Thane", "Navi Mumbai"],
    /** The wider area covered, for copy such as "across Mumbai, Thane and Navi Mumbai". */
    serviceRegion: "Mumbai, Thane and Navi Mumbai",
    /**
     * Company profile: larger projects outside the home market ("Pan-India footprint").
     * Copy only — not service areas, area pages or `areaServed`, which stay Mumbai, Thane and Navi Mumbai.
     */
    projectFootprint: ["Delhi NCR", "Bengaluru", "Hyderabad", "Pune", "Chhatrapati Sambhajinagar"],
    areaUnit: "sq ft",
    rainySeason: "the monsoon",
  },

  /** Company profile: "Specialists in chemical and conventional waterproofing treatment". */
  specialism: "Specialists in chemical and conventional waterproofing",

  /**
   * Company profile: "Together with our sister concerns, we bring 58 years of
   * experience in specialized waterproofing." It's combined experience, not the
   * company's age, so it's always shown with "with our sister concerns" and
   * never used as a founding date (`foundedYear` stays null).
   */
  experience: { years: 58, with: "with our sister concerns" },

  contact: {
    phone: { display: "+91 97020 08187", href: "tel:+919702008187" },
    /** International format, digits only — used for wa.me links. */
    whatsappNumber: "919702008187",
    email: "info@royalwaterproofingco.com",
    address,
    mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address.full)}`,
    /** Text passed to the Google Maps embed on the contact page. */
    mapEmbedQuery: address.full as string | null,
    /** Map pin coordinates for structured data. Add them from Google Maps when convenient. */
    geo: null as { lat: number; lng: number } | null,
  },

  /** Business hours. Hidden everywhere until confirmed. */
  hours: null as Hours | null,

  urgentLeak: {
    enabled: true,
    label: "Leaking right now? Call us",
  },

  inspection: {
    /** Drives every CTA label. Set false if inspections are charged. */
    isFree: true,
  },

  /** Call-back promise, e.g. "We call back within 2 working hours". Hidden until confirmed. */
  responseTime: null as string | null,

  foundedYear: null as number | null,

  rating: {
    average: 4.9,
    count: 127,
    source: "Google",
    placeholder: true,
  },

  /**
   * Company profile: "Our workmanship is backed by a 10-year warranty." Shown as
   * the profile states it. What it covers and excludes, per service, is still to
   * come (pendingFacts → warranty), so the per-service warranty terms stay hidden.
   */
  warranty: {
    years: 10,
    headline: "10-year workmanship warranty",
    statement: "Our workmanship is backed by a 10-year warranty.",
    placeholder: false,
  },

  social: [] as { label: string; href: string }[],

  googleProfileUrl: null as string | null,
  googleReviewUrl: null as string | null,

  /** Phone numbers are validated as Indian numbers unless they start with another country code. */
  phoneHint: "10-digit mobile or landline. Outside India? Start with your country code, e.g. +971.",
} as const;

const googleSearch = `https://www.google.com/search?q=${encodeURIComponent(`${site.name} ${address.locality} ${address.city}`)}`;

export const links = {
  googleProfile: site.googleProfileUrl ?? googleSearch,
  googleReview: site.googleReviewUrl ?? googleSearch,
};

export const cta = {
  primary: site.inspection.isFree ? "Get Free Inspection" : "Book an Inspection",
  primaryShort: site.inspection.isFree ? "Free Inspection" : "Book Inspection",
  quote: "Request a Quote",
  contactHeading: site.inspection.isFree ? "Get a free inspection" : "Book an inspection",
  call: "Call Now",
  whatsapp: "WhatsApp Us",
  quoteNote: "We inspect first, then give you a written quotation.",
  noObligation: "No obligation.",
  /** What happens after someone gets in touch. Uses the response-time promise once it's confirmed. */
  callback: site.responseTime ?? "We call you back to understand the problem and fix a visit time",
};

/** " in Mumbai" — appended to headings and titles. */
export const inCity = ` in ${site.market.primaryCity}`;

/**
 * Honest trust signals shown beside CTAs, strongest first (heroes show the
 * first three). Only confirmed facts and the way the company works belong
 * here — never ratings or numbers until real.
 */
export const trustPoints: { icon: IconName; text: string }[] = [
  ...(site.warranty.placeholder ? [] : [{ icon: "shield-check" as const, text: site.warranty.headline }]),
  ...(site.inspection.isFree ? [{ icon: "clipboard-check" as const, text: "Free site inspection" }] : []),
  { icon: "file-text", text: "Written, itemised quotation" },
  { icon: "map-pin", text: `Based in ${address.locality}, ${address.city}` },
  { icon: "building", text: "Flats, societies & businesses" },
];

/** Company profile figures (cover page), worded as the profile states them. */
export const stats: Stat[] = [
  {
    id: "years",
    value: site.experience.years,
    suffix: "+",
    label: `Years of waterproofing, ${site.experience.with}`,
    placeholder: false,
  },
  { id: "projects", value: 500, suffix: "+", label: "Projects executed", placeholder: false },
  { id: "clients", value: 100, suffix: "+", label: "Clients served", placeholder: false },
  { id: "warranty", value: site.warranty.years, suffix: "-year", label: "Workmanship warranty", placeholder: site.warranty.placeholder },
];

/**
 * What the company does and uses, from the company profile ("Scope of works",
 * "Waterproofing treatments", "Materials and warranty", "Brands we work with").
 */
export const capabilities = {
  treatments: [
    { title: "Chemical waterproofing", description: "Polymer and chemical injection and coating treatments." },
    { title: "Conventional waterproofing", description: "Box-type and Shahabad stone treatments." },
  ] satisfies TitledText[],
  /** What the company waterproofs. */
  scope: ["Basements", "Terraces", "Bathrooms", "Water tanks", "Swimming pools", "Reservoirs", "Ducts", "Walls", "Expansion joints"],
  /** Selected to suit site conditions. */
  materials: [
    "Polyurethane and acrylic coatings",
    "HDPE and bituminous membranes",
    "Crystalline admixtures",
    "Epoxy and polyurethane injection grouts",
  ],
  /** Manufacturers whose systems the company works with. Names only: their logos need each manufacturer's permission. */
  materialBrands: ["Dr. Fixit", "Fosroc", "BASF", "Sika", "Kemper System", "Vandex"],
  team: "Our team of engineers, waterproofing specialists and consultants is supported by the equipment, materials and infrastructure needed for site execution.",
  assessment: "We assess each project individually to select a technically suitable and cost-effective treatment.",
};

/** How a larger project runs on site, from the company profile ("From mobilisation to handover"). */
export const projectDelivery: TitledText[] = [
  {
    title: "Plan and mobilise",
    description: "We review the scope and site conditions, agree the work sequence, and arrange materials, tools and manpower.",
  },
  {
    title: "Execute and inspect",
    description: "Site engineers supervise surface preparation and waterproofing, and record progress, safety checks and inspections.",
  },
  {
    title: "Test and hand over",
    description: "We carry out the specified tests, record measurements, close snags, and submit billing and handover documents.",
  },
];

/** How the company works. Confirm each one is accurate before launch. */
export const differentiators: (TitledText & { icon: IconName })[] = [
  {
    icon: "target",
    title: "Diagnosis before quoting",
    description:
      "We find where the water is actually getting in before we price anything, so you pay to fix the cause, not the stain.",
  },
  {
    icon: "receipt",
    title: "Written, itemised quotations",
    description:
      "Scope, system, quantities and schedule in writing. No vague lump sums and no surprise extras halfway through.",
  },
  {
    icon: "gauge",
    title: "The right system for the surface",
    description:
      "PU, acrylic, cementitious, crystalline or membrane — chosen for your surface, exposure and use, not out of habit.",
  },
  {
    icon: "clipboard-check",
    title: "Tested before handover",
    description:
      "Where the area allows it, the finished work is flood- or water-tested so you see it holding before we leave.",
  },
  {
    // Company profile: "Site engineers supervise surface preparation and waterproofing. Record progress, safety checks and inspections."
    icon: "hard-hat",
    title: "Engineer-supervised, on record",
    description:
      "Site engineers supervise the surface preparation and the waterproofing, and record progress, safety checks and inspections.",
  },
  {
    icon: "sparkle-clean",
    title: "Clean, supervised work",
    description:
      "Floors and furniture protected, debris cleared every day, and one supervisor accountable for your job.",
  },
  {
    icon: "map-pin",
    title: "Local to Mumbai",
    description:
      "Based in Santacruz East. We know Mumbai's buildings — old society blocks, sea-facing towers — and what four months of monsoon does to them.",
  },
];

/** Shared five-step process. Timings are placeholders (hidden) until confirmed. */
export const processSteps: ProcessStep[] = [
  {
    title: "Tell us what's happening",
    description: "Call, WhatsApp or send the form. Photos or a short video of the leak help us prepare.",
    short: "Call, WhatsApp or send the form. Photos of the leak help.",
    timing: { value: "Call back within 2 working hours", placeholder: true },
  },
  {
    title: site.inspection.isFree ? "Free inspection & diagnosis" : "Inspection & diagnosis",
    description:
      "We visit and trace the water path with moisture readings and visual checks, plus flood or pressure tests where needed.",
    short: "We trace the water path with moisture readings, and tests where needed.",
    timing: { value: "Usually within 1–3 days", placeholder: true },
  },
  {
    title: "Written quotation",
    description: "You get the cause, the recommended system, an itemised price and the schedule, in writing.",
    short: "The cause, the system, an itemised price and the schedule.",
    timing: { value: "Within 48 hours of inspection", placeholder: true },
  },
  {
    title: "Treatment",
    description:
      "Surface preparation, repairs and the waterproofing system applied in the specified coats, with checks at each stage.",
    short: "Preparation, repairs and the specified system, checked at each stage.",
    timing: { value: "Most homes: 1–5 working days", placeholder: true },
  },
  {
    title: "Water test & handover",
    description:
      "Where the area allows it, the finished work is water-tested. Then we clean up and hand over with simple care instructions.",
    short: "Water-tested where the area allows, then a clean handover.",
  },
];

/** Credentials render only from this list; unconfirmed entries stay hidden. */
export const certifications: Certification[] = [
  {
    id: "trained",
    kind: "certification",
    title: "Manufacturer-trained applicators",
    detail: "Crews trained on the waterproofing systems we install.",
    placeholder: true,
  },
  {
    id: "registered",
    kind: "licence",
    title: "Registered business",
    detail: "Registration details available on request.",
    placeholder: true,
  },
  {
    id: "insured",
    kind: "insurance",
    title: "Insured work",
    detail: "Public liability cover for work on your property.",
    placeholder: true,
  },
  {
    id: "safety",
    kind: "membership",
    title: "Safety-trained crews",
    detail: "Working-at-height and site-safety procedures on every job.",
    placeholder: true,
  },
];

/**
 * Facts still to confirm. `npm run check:content` prints these; remove an
 * entry once the real value is in place. `blocksLaunch` marks facts that affect
 * what visitors see today — everything else is hidden until it's provided.
 */
export const pendingFacts: { field: string; note: string; blocksLaunch: boolean }[] = [
  { field: "contact.whatsappNumber", note: "Confirm WhatsApp is on +91 97020 08187", blocksLaunch: true },
  {
    field: "areas",
    note: "Confirm the areas you serve (src/content/areas.ts): the Mumbai, Thane and Navi Mumbai list, and whether the Delhi areas (sample, hidden) should go live — Delhi would also need its own map, structured data and region copy",
    blocksLaunch: true,
  },
  {
    field: "differentiators / processSteps",
    note: "Confirm every 'how we work' statement is accurate (the company profile supports the engineer supervision, records and testing; the daily clean-up and 'one supervisor accountable for your job' still need confirming)",
    blocksLaunch: true,
  },
  {
    field: "warranty",
    note: "The company profile states a 10-year workmanship warranty, now shown site-wide (hero, stats, FAQ, service pages). Confirm it applies to every job, including small repairs, and send the written terms per service (what's covered and excluded), which stay hidden until then",
    blocksLaunch: true,
  },
  {
    field: "team",
    note: "The About page names the leadership and project managers from the company profile (names and roles only, no phone numbers). Confirm each person is happy to be named",
    blocksLaunch: true,
  },
  { field: "urgentLeak", note: "Confirm you take urgent leak calls (\"Leaking right now? Call us\" in the header)", blocksLaunch: true },
  { field: "legalName", note: "GSTIN, if you want it shown (the company profile gives the name as M/s Royal Waterproofing Co., as used)", blocksLaunch: false },
  { field: "NEXT_PUBLIC_SITE_URL", note: "Production domain (royalwaterproofingco.com, matching the email domain?)", blocksLaunch: true },
  {
    field: "clients",
    note: "Confirm the client list (src/content/clients.ts, now on Our work, with a logo strip on the home page) and the selected projects on Our work (src/content/project-record.ts, from the company profile; contract values and site contacts left out): permission to name each client and project and to show each logo; the four clients added from the profile's \"Some major clients\" (Kalpataru, JP Infra, Lodha Group, Romell Group, shown by name); the 37 logos (16 official files from Commons or the companies' websites, 21 supplied by the owner); that the supplied files match the listed names — Alpine Vistara (logo reads Alpinepeak Developers), IBC Developers (India Builders Corp.), Poonam Highrise (Poonam Group), Runwal (Runwal Realty); that \"Tropicana\" is the Tropicana juice brand (the supplied logo is its wordmark); whether \"Tropicana\" / \"Delhi Tropicana\" and \"IBC Knowledge Park\" / \"IBC Developers\" are different clients; and the spelling \"Shree Gopal Housing Plantations\" (supplied as \"Ghree\")",
    blocksLaunch: true,
  },
  { field: "logo", note: "Original vector logo files, if you have them (public/images/brand/ holds a trace of the supplied PNG)", blocksLaunch: false },
  { field: "contact.geo", note: "Office map-pin coordinates (optional; improves the business structured data)", blocksLaunch: false },
  { field: "hours", note: "Business hours — hidden until provided", blocksLaunch: false },
  { field: "responseTime", note: "Call-back promise, e.g. \"within 2 working hours\" — hidden until provided", blocksLaunch: false },
  { field: "foundedYear", note: "Year the company itself was founded, if you want it shown (the profile's 58 years is combined experience with the sister concerns, so it isn't used as a founding date)", blocksLaunch: false },
  {
    field: "contact.address",
    note: "The company profile writes the office as \"Shop 9, B Wing, Adarsh Apartment, 7th Road, Golibar, Santacruz East\"; the site keeps \"S-9, Adarsh Apartment, 7th Rd, Sen Nagar\". Confirm which matches the Google Business Profile, and whether to add the second number in the profile (98209 39369)",
    blocksLaunch: false,
  },
  { field: "rating", note: "Google rating and review count — hidden until real and verifiable", blocksLaunch: false },
  { field: "certifications", note: "Registrations, insurance, training — hidden until provided", blocksLaunch: false },
  { field: "materialBrands", note: "Brands are named from the company profile, as text. Their logos need each manufacturer's permission", blocksLaunch: false },
  { field: "googleProfileUrl", note: "Google Business Profile and review links", blocksLaunch: false },
  { field: "social", note: "Social profile links (Instagram, Facebook, YouTube)", blocksLaunch: false },
];
