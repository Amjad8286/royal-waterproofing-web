import type { IconName } from "@/types/content";

/**
 * General facts about Mumbai's climate and buildings — no claims about the
 * company. Shown as the "Built for Mumbai" strip on the home page and, one at a
 * time, beside "Why it happens" on the service pages it explains.
 */
export interface ClimateFact {
  id: "rain" | "wind" | "sun" | "salt";
  icon: IconName;
  title: string;
  /** One line, for the home page strip. */
  short: string;
  text: string;
}

export const climateFacts: ClimateFact[] = [
  {
    id: "rain",
    icon: "cloud-rain",
    title: "Four months of heavy rain",
    short: "More than 2,000 mm of rain from June to September",
    text: "Mumbai typically gets more than 2,000 mm of rain between June and September, often in short, heavy bursts. Every weak joint on a terrace or wall gets tested.",
  },
  {
    id: "wind",
    icon: "wind",
    title: "Wind-driven rain",
    short: "Rain pushed sideways into tall and sea-facing walls",
    text: "On high-rises and sea-facing walls, rain is pushed sideways into hairline cracks and window joints. Paint alone can't keep it out.",
  },
  {
    id: "sun",
    icon: "sun",
    title: "Sun, then rain",
    short: "Months of heat before the monsoon arrives",
    text: "Months of heat before the monsoon make terraces expand and contract. That movement is what cracks screeds and old brickbat coba.",
  },
  {
    id: "salt",
    icon: "waves",
    title: "Salt air near the sea",
    short: "Salt air that breaks down paint and sealants",
    text: "Along the coast, salty air breaks down paint, sealants and exposed steel faster, so materials have to be chosen for it.",
  },
];

/** The climate fact beside "Why it happens" on each service page (none where the climate isn't the cause). */
export const climateForService: Record<string, ClimateFact["id"]> = {
  "terrace-roof-waterproofing": "rain",
  "basement-waterproofing": "rain",
  "wall-dampness-treatment": "wind",
  "crack-repair-sealing": "sun",
  "commercial-waterproofing": "salt",
  "industrial-waterproofing": "sun",
  "new-construction-waterproofing": "rain",
};

/** When to waterproof, from the existing "Best time to waterproof" note. */
export const bestTime = {
  title: "Best time to waterproof",
  text: "October to May, while surfaces are dry — before the next monsoon arrives.",
};
