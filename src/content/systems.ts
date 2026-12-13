/**
 * System sections: one layered cross-section per service, drawn by
 * src/components/illustrations/system-section.tsx beside "How we fix it".
 *
 * Every layer and detail restates the service's own systems and process text
 * (src/content/services.ts) or the company profile — no new method, product or
 * manufacturer. Layers run from the substrate (or the outside) up to the finish
 * (or the inside); the drawing numbers them in that order.
 */
export type LayerKind =
  | "soil"
  | "concrete"
  | "masonry"
  | "brickbat"
  | "metal"
  | "screed"
  | "plaster"
  | "primer"
  | "fabric"
  | "membrane"
  | "coating"
  | "crystalline"
  | "sealant"
  | "injection"
  | "tile"
  | "board";

export interface SystemLayer {
  label: string;
  kind: LayerKind;
  /** Drawn as a wedge (thicker at one end), e.g. a screed laid to falls. */
  wedge?: boolean;
}

export interface SystemDiagram {
  title: string;
  /** What the two ends of the stack face, e.g. soil side and basement side. Floors and roofs leave it out. */
  ends?: { start: string; end: string };
  layers: SystemLayer[];
  /** Details that aren't layers: junctions, collars, joints, tests. */
  details: string[];
}

export interface TestDiagram {
  title: string;
  tests: { label: string; kind: "moisture" | "thermal" | "pressure" | "flood" }[];
  details: string[];
}

export const systemDiagrams: Record<string, SystemDiagram | TestDiagram> = {
  "terrace-roof-waterproofing": {
    title: "A terrace waterproofed with a liquid-applied PU membrane",
    layers: [
      { label: "RCC slab", kind: "concrete" },
      { label: "Existing brickbat coba, repaired or removed", kind: "brickbat" },
      { label: "Slope screed to the outlets, where needed", kind: "screed", wedge: true },
      { label: "Primer", kind: "primer" },
      { label: "Reinforcing fabric at cracks, joints and outlets", kind: "fabric" },
      { label: "PU membrane, in the specified number of coats", kind: "membrane" },
      { label: "UV-stable topcoat", kind: "coating" },
    ],
    details: [
      "Coving built at the junction with the parapet",
      "Rainwater outlets and pipes collared",
      "Flood test before handover, where the terrace allows it",
    ],
  },
  "bathroom-waterproofing": {
    title: "A bathroom floor, fully re-waterproofed",
    layers: [
      { label: "Sunken RCC slab", kind: "concrete" },
      { label: "Filling and screed, sloped to the drain", kind: "screed", wedge: true },
      // The tape goes into the membrane, not on top of it (the terrace's fabric sits the same way).
      { label: "Reinforcing tape at the corners", kind: "fabric" },
      { label: "Liquid or cementitious membrane, across the floor and up the walls", kind: "membrane" },
      { label: "Tiles, laid after the flood test", kind: "tile" },
      { label: "Epoxy grout in the joints, junctions sealed", kind: "sealant" },
    ],
    details: ["Waterproof collar at the floor trap", "Pipe entries sealed", "Floor flooded and checked before the tiles go back"],
  },
  "basement-waterproofing": {
    title: "A basement wall waterproofed from the inside (negative side)",
    ends: { start: "Soil side", end: "Basement side" },
    layers: [
      { label: "Saturated soil pushing groundwater against the wall", kind: "soil" },
      { label: "RCC wall or floor", kind: "concrete" },
      { label: "Leaking cracks and joints injected through packers", kind: "injection" },
      { label: "Crystalline treatment", kind: "crystalline" },
      { label: "Negative-side cementitious coating, rated for water pressure from behind", kind: "membrane" },
      { label: "Coving at the wall–floor joint and a protective finish", kind: "coating" },
    ],
    details: [
      "Running water stopped first with packers and fast-setting plugs",
      "Joints and pipe entries detailed",
      "Drainage channels to a sump, on very wet sites",
    ],
  },
  "wall-dampness-treatment": {
    title: "An external wall sealed outside and replastered inside",
    ends: { start: "Outside", end: "Inside" },
    layers: [
      { label: "Flexible, breathable elastomeric coating", kind: "membrane" },
      { label: "External plaster, cracks opened and filled", kind: "plaster" },
      { label: "Masonry wall", kind: "masonry" },
      { label: "Breathable, salt-resistant replaster", kind: "plaster" },
      { label: "Breathable primer and paint", kind: "coating" },
    ],
    details: [
      "Chemical damp-proof course injected into a mortar course, for rising damp",
      "Window and frame joints resealed",
      "Plumbing leaks fixed first, where they're the cause",
    ],
  },
  "crack-repair-sealing": {
    title: "A moving crack sealed so it can keep moving",
    layers: [
      { label: "Wall or slab with an active crack", kind: "concrete" },
      { label: "Crack opened into a clean V-groove and filled with flexible PU or polysulphide sealant", kind: "sealant" },
      { label: "Fibre mesh bedded over the cracks", kind: "fabric" },
      { label: "Flexible elastomeric coating", kind: "membrane" },
    ],
    details: [
      "Leaking cracks in concrete injected with water-reactive PU",
      "Rust treated and concrete rebuilt with repair mortar where steel is exposed",
      "Structural cracks referred to an engineer",
    ],
  },
  "leakage-detection-repair": {
    title: "Four tests that find the source before anything is broken",
    tests: [
      { label: "Moisture mapping: which way the water is travelling", kind: "moisture" },
      { label: "Thermal imaging: hidden water paths in ceilings, walls and floors", kind: "thermal" },
      { label: "Pressure test: pipes isolated to rule plumbing in or out", kind: "pressure" },
      { label: "Flood test: does the terrace or bathroom hold water?", kind: "flood" },
    ],
    details: ["Findings, photos and readings given in writing", "The confirmed source repaired, then tested again"],
  },
  "commercial-waterproofing": {
    title: "A podium deck with a crack-bridging traffic coating",
    layers: [
      { label: "RCC podium or parking deck", kind: "concrete" },
      { label: "Crack-bridging waterproof coating", kind: "membrane" },
      { label: "Hard-wearing traffic coat with an anti-slip finish", kind: "coating" },
      { label: "New line marking", kind: "primer" },
    ],
    details: [
      "Expansion joints rebuilt with backer rod and flexible sealant",
      "Work phased in zones and hours agreed with your facilities team",
      "Inspection records for your files",
    ],
  },
  "industrial-waterproofing": {
    title: "A metal roof restored with a coating system",
    layers: [
      { label: "Structurally sound metal roof sheets", kind: "metal" },
      { label: "Rust treated", kind: "primer" },
      { label: "Fasteners and laps sealed", kind: "sealant" },
      { label: "Elastomeric or PU coating across the sheets", kind: "membrane" },
    ],
    details: [
      "Gutters lined and skylight perimeters resealed",
      "Coating thickness checked as the work goes",
      "Test results and inspection records at handover",
    ],
  },
  "new-construction-waterproofing": {
    title: "A new basement wall waterproofed from the outside",
    ends: { start: "Soil side", end: "Inside" },
    layers: [
      { label: "Backfill", kind: "soil" },
      { label: "Protection over the membrane before backfilling", kind: "board" },
      { label: "External membrane (HDPE or bituminous) or tanking", kind: "membrane" },
      { label: "RCC wall with a crystalline admixture", kind: "concrete" },
    ],
    details: [
      "Waterstops or swellable strips in the construction joints",
      "Puddle flanges and collars at pipe entries",
      "Inspected and tested before the next trade covers it",
    ],
  },
};

export function isTestDiagram(diagram: SystemDiagram | TestDiagram): diagram is TestDiagram {
  return "tests" in diagram;
}
