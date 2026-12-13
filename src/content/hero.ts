import type { HeroSlide } from "@/types/content";

/**
 * Photos for the home hero. The hero shows the first one only (the slideshow
 * was retired in the redesign: one focal point, and a faster first screen);
 * the others are kept as alternatives to swap in.
 *
 * Labels describe what each photo shows and appear as the hero's caption with
 * "(stock photo)". They're licensed stock photos, never presented as the
 * company's own work — swap in your own (docs/PHOTO_SHOT_LIST.md).
 */
export const heroSlides: HeroSlide[] = [
  { label: "Mumbai, monsoon", image: "home-hero", portraitImage: "home-hero-portrait" },
  { label: "Terraces & roofs", image: "hero-terrace", portraitImage: "hero-terrace-portrait" },
  { label: "Wall cracks", image: "hero-wall-crack", portraitImage: "hero-wall-crack-portrait" },
  { label: "Basements", image: "hero-basement", portraitImage: "hero-basement-portrait" },
  { label: "Coating systems", image: "hero-coatings", portraitImage: "hero-coatings-portrait" },
];
