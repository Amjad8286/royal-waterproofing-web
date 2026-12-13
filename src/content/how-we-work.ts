import type { IconName } from "@/types/content";

/**
 * /how-we-work: the one home of the process, in four stages, plus the way a
 * job runs inside a housing society. Every statement restates something the
 * site already says (src/config/site.ts `processSteps`, `differentiators`,
 * `capabilities`, `projectDelivery`; the FAQs and area pages) or the company
 * profile. All of it sits under the "how we work" launch blocker in
 * `pendingFacts` until the owner confirms it.
 */
export interface HowWeWorkStage {
  id: string;
  title: string;
  lead: string;
  points: { title: string; text: string }[];
}

export const howWeWorkIntro =
  "Most leaks that keep coming back were repaired at the stain, not where the water was getting in. So every job runs the same way, from the first visit to the water test.";

export const howWeWorkStages: HowWeWorkStage[] = [
  {
    id: "inspection",
    title: "Inspection and diagnosis",
    lead: "We find where the water is actually getting in before we price anything, so you pay to fix the cause, not the stain.",
    points: [
      {
        title: "Everything around the stain",
        text: "We look at the problem area and everything around it: the surface above, junctions, outlets, plumbing and the room below.",
      },
      {
        title: "Readings and tests",
        text: "We take moisture readings and, where needed, run flood or pressure tests to confirm the water path.",
      },
      {
        title: "The cause, in plain language",
        text: "Then we explain the cause in plain language. We assess each project individually to select a technically suitable and cost-effective treatment.",
      },
    ],
  },
  {
    id: "quotation",
    title: "The written quotation",
    lead: "Scope, system, quantities and schedule in writing. No vague lump sums and no surprise extras halfway through.",
    points: [],
  },
  {
    id: "treatment",
    title: "Treatment and site conduct",
    lead: "Surface preparation, repairs and the waterproofing system applied in the specified coats, with checks at each stage.",
    points: [
      {
        title: "The right system for the surface",
        text: "PU, acrylic, cementitious, crystalline or membrane — chosen for your surface, exposure and use, not out of habit.",
      },
      {
        title: "Engineer-supervised, on record",
        text: "Site engineers supervise the surface preparation and the waterproofing, and record progress, safety checks and inspections.",
      },
      {
        title: "Clean, supervised work",
        text: "Floors and furniture protected, debris cleared every day, and one supervisor accountable for your job.",
      },
    ],
  },
  {
    id: "handover",
    title: "Water test and handover",
    lead: "Where the area allows it, the finished work is flood- or water-tested so you see it holding before we leave.",
    points: [
      {
        title: "Tested, then handed over",
        text: "We carry out the specified tests, close any snags, clean up and hand over with simple care instructions.",
      },
      {
        title: "On record",
        text: "On larger jobs we record measurements and submit the billing and handover documents.",
      },
    ],
  },
];

/** Working in an occupied society building: from the FAQs, the area pages and the ways of working. */
export const societyConduct: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "file-text",
    title: "The committee sees the findings",
    text: "We walk the committee through the findings and options, and give a written proposal for approval at your meeting.",
  },
  {
    icon: "layers-down",
    title: "Phased work",
    text: "The work is phased by area, so residents aren't disrupted and the building stays in use.",
  },
  {
    icon: "shield-check",
    title: "Floors and furniture protected",
    text: "We protect floors and furniture, and contain dust where we can.",
  },
  {
    icon: "sparkle-clean",
    title: "Cleaned up every day",
    text: "Debris is cleared every day, not left for the end of the job.",
  },
  {
    icon: "hard-hat",
    title: "One accountable supervisor",
    text: "One supervisor is accountable for the job, and site engineers keep a record of progress, safety checks and inspections.",
  },
];

/** Questions the page answers in full, from src/content/faqs.ts. */
export const howWeWorkFaqIds = [
  "inspection-what-happens",
  "cost-free-inspection",
  "cost-comparing-quotes",
  "duration-noise-dust",
  "booking-societies",
  "warranty-do-you",
];
