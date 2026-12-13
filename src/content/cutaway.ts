/**
 * "Where is the water getting in?" — the hotspots on the home page's building
 * cutaway. Each one goes symptom → usual cause → how it's fixed → service, in
 * words taken from the problems and services content (and, for tanks, the
 * company profile's scope of work). The same text renders as a plain list in
 * the HTML, so it works without JavaScript and can be crawled.
 *
 * `marker` places the numbered marker on the drawing, as a percentage of its
 * width and height (src/components/illustrations/building-cutaway.tsx).
 */
export interface CutawayHotspot {
  id: string;
  /** The part of the building. */
  label: string;
  symptom: string;
  cause: string;
  fix: string;
  /** Service page for the fix; without one, the link goes to the enquiry form. */
  service?: string;
  /** Problems (src/content/problems.ts) this hotspot covers. */
  problems: string[];
  marker: { x: number; y: number };
}

export const cutawayHotspots: CutawayHotspot[] = [
  {
    id: "terrace",
    label: "Terrace and parapet",
    symptom: "Ceiling leaks on the top floor in the monsoon, or water still ponding on the terrace a day after rain.",
    cause: "Poor slope to the outlets, weak junctions at the parapet and around pipes, and brickbat coba or old coatings that have failed.",
    fix: "Slope corrected where needed, cracks filled and coving built at the parapet, then a seamless membrane: PU, acrylic, sheet or cementitious.",
    service: "terrace-roof-waterproofing",
    problems: ["ceiling-leaks", "terrace-ponding"],
    marker: { x: 25, y: 15.3 },
  },
  {
    id: "tanks",
    label: "Overhead and underground tanks",
    symptom: "Damp or seepage around the overhead tank on the terrace, or the underground tank by the building.",
    cause: "Tanks crack and leak under the constant pressure of the water they hold.",
    fix: "We waterproof underground and overhead water tanks, with the system chosen after we've inspected the tank.",
    problems: [],
    marker: { x: 72.3, y: 5.7 },
  },
  {
    id: "walls",
    label: "External walls and windows",
    symptom: "Damp or peeling walls inside, often worse after every monsoon.",
    cause: "Rain getting in through cracked external plaster, porous masonry, worn paint and gaps around windows.",
    fix: "Cracks opened and filled, then a flexible, breathable waterproof coating on the outside face.",
    service: "wall-dampness-treatment",
    problems: ["damp-walls"],
    marker: { x: 88.3, y: 48.3 },
  },
  {
    id: "cracks",
    label: "Cracks in walls and slabs",
    symptom: "Cracks in external walls, ceilings or terraces that let water in.",
    cause: "Shrinkage, daily heating and cooling, and concrete frames and brick infill moving differently.",
    fix: "Each crack classified, then sealed with flexible sealant in a routed groove, injected, or bridged with fibre mesh and an elastomeric coating.",
    service: "crack-repair-sealing",
    problems: ["cracks"],
    marker: { x: 70.8, y: 50 },
  },
  {
    id: "bathrooms",
    label: "Bathrooms and the flat below",
    symptom: "Damp beside the bathroom, or a stain on the ceiling of the flat below.",
    cause: "Porous or cracked grout, water trapped in the sunken slab, and gaps around floor traps and pipes.",
    fix: "Epoxy grouting and joint sealing where the membrane is sound; full re-waterproofing where it has failed.",
    service: "bathroom-waterproofing",
    problems: ["bathroom-seepage"],
    marker: { x: 26.8, y: 48 },
  },
  {
    id: "hidden",
    label: "Concealed pipes",
    symptom: "A leak you can't trace, or one that survived earlier repairs.",
    cause: "Concealed plumbing, or waterproofing failing somewhere above where the stain appears.",
    fix: "Moisture mapping, thermal imaging, and pressure and flood tests to confirm the source, then a targeted repair.",
    service: "leakage-detection-repair",
    problems: ["unknown-leak"],
    marker: { x: 49, y: 37 },
  },
  {
    id: "ground",
    label: "Ground-floor walls",
    symptom: "Mould in the corners, or white salt marks on the lower walls.",
    cause: "Rising damp from the ground where there's no working damp-proof course, and condensation where ventilation is poor.",
    fix: "A chemical damp-proof course and salt-resistant replastering. Condensation needs ventilation instead, and we'll say so.",
    service: "wall-dampness-treatment",
    problems: ["mould-salts"],
    marker: { x: 18.5, y: 71.7 },
  },
  {
    id: "basement",
    label: "Basement, podium and lift pit",
    symptom: "Water seeping into the basement, the parking or the lift pit.",
    cause: "Groundwater pressure, no outside waterproofing, and leaking construction joints, tie holes and cracks.",
    fix: "Injection grouting to stop the active leaks, then crystalline and negative-side cementitious waterproofing from the inside.",
    service: "basement-waterproofing",
    problems: ["basement-water"],
    marker: { x: 82.5, y: 86.7 },
  },
];
