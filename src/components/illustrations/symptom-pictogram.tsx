import { cn } from "@/lib/utils";

/**
 * Line pictograms for the eight symptoms in src/content/problems.ts: what a
 * visitor actually sees, drawn as building parts and water only (no people, no
 * hands). They always sit beside the symptom's name, so they're decorative to
 * screen readers.
 *
 * Inline SVG in brand tokens only: navy lines for the structure, concrete for
 * materials, the logo's waves for water.
 */
export type SymptomId =
  | "ceiling-leaks"
  | "damp-walls"
  | "terrace-ponding"
  | "bathroom-seepage"
  | "basement-water"
  | "cracks"
  | "mould-salts"
  | "unknown-leak";

const line = "stroke-navy-800";
const water = "fill-wave-500";

/** A falling drop, its tip at (x, y). Sizes are rounded so the markup holds no float noise (2.5600000000000005). */
function Drop({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  const s = (value: number) => Math.round(value * scale * 100) / 100;
  return (
    <path
      d={`M${x} ${y} q${s(3.2)} ${s(4.6)} ${s(3.2)} ${s(6.4)} a${s(3.2)} ${s(3.2)} 0 0 1 ${s(-6.4)} 0 q0 ${s(-1.8)} ${s(3.2)} ${s(-6.4)} Z`}
      className={water}
    />
  );
}

/** A wall panel with a floor line, shared by the wall symptoms. */
function Wall() {
  return (
    <>
      <rect x="10" y="7" width="44" height="47" rx="1.5" className="fill-concrete-100 stroke-navy-800" strokeWidth="2" />
      <line x1="5" y1="54" x2="59" y2="54" className={line} strokeWidth="2.5" strokeLinecap="round" />
    </>
  );
}

function Drawing({ symptom }: { symptom: SymptomId }) {
  switch (symptom) {
    case "ceiling-leaks":
      return (
        <>
          <rect x="5" y="9" width="54" height="10" rx="1.5" className="fill-concrete-300 stroke-navy-800" strokeWidth="2" />
          <path
            d="M17 19 c1 5 6 7 10 6 c4 -1 6 3 11 2 c4 -1 6 -4 5 -8 Z"
            className="fill-wave-300/70 stroke-wave-500"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <Drop x={29} y={30} />
          <Drop x={38} y={38} scale={0.8} />
          <ellipse cx="33" cy="54" rx="13" ry="2.6" className="fill-wave-300" />
        </>
      );
    case "terrace-ponding":
      return (
        <>
          <g className="stroke-wave-500" strokeWidth="2" strokeLinecap="round">
            <line x1="18" y1="6" x2="15" y2="13" />
            <line x1="31" y1="9" x2="28" y2="16" />
            <line x1="44" y1="5" x2="41" y2="12" />
            <line x1="25" y1="19" x2="22" y2="26" />
            <line x1="50" y1="17" x2="47" y2="24" />
          </g>
          <rect x="5" y="44" width="54" height="9" rx="1" className="fill-concrete-300 stroke-navy-800" strokeWidth="2" />
          <rect x="5" y="31" width="5" height="13" className="fill-concrete-300 stroke-navy-800" strokeWidth="2" />
          <rect x="54" y="31" width="5" height="13" className="fill-concrete-300 stroke-navy-800" strokeWidth="2" />
          <path d="M14 44 q18 -7 36 0 Z" className="fill-wave-300 stroke-wave-500" strokeWidth="1.5" strokeLinejoin="round" />
        </>
      );
    case "damp-walls":
      return (
        <>
          <Wall />
          <path
            d="M10 54 V34 q5 -5 10 -1 q6 4 10 -1 q5 -5 9 0 q4 4 8 1 q4 -3 7 0 V54 Z"
            className="fill-wave-300/55"
          />
          {/* A flake of paint curling away from the wall, the bare plaster behind it. */}
          <path d="M28 18 L41 16 L40 29 L29 30 Z" className="fill-concrete-300" />
          <path d="M28 18 L41 16 q-1 9 -6 13 q-6 -3 -7 -11 Z" className="fill-white stroke-navy-800" strokeWidth="1.8" strokeLinejoin="round" />
        </>
      );
    case "cracks":
      return (
        <>
          <Wall />
          <path
            d="M31 7 L28 17 L34 25 L28 35 L35 45 L32 54 M34 25 L42 29 M28 35 L21 38"
            fill="none"
            className={line}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Drop x={41} y={36} scale={0.85} />
        </>
      );
    case "bathroom-seepage":
      return (
        <>
          {/* The bathroom floor above: tiles over the slab, water falling on it. */}
          <g className="fill-wave-500">
            <circle cx="40" cy="8" r="1.6" />
            <circle cx="45" cy="12" r="1.6" />
            <circle cx="50" cy="8" r="1.6" />
            <circle cx="44" cy="5" r="1.4" />
          </g>
          <rect x="5" y="19" width="54" height="8" className="fill-white stroke-navy-800" strokeWidth="2" />
          <g className="stroke-concrete-400" strokeWidth="1.5">
            <line x1="16" y1="19" x2="16" y2="27" />
            <line x1="27" y1="19" x2="27" y2="27" />
            <line x1="38" y1="19" x2="38" y2="27" />
            <line x1="49" y1="19" x2="49" y2="27" />
          </g>
          <rect x="5" y="27" width="54" height="8" className="fill-concrete-300 stroke-navy-800" strokeWidth="2" />
          {/* The ceiling of the flat below, stained. */}
          <path
            d="M13 35 c1 5 6 6 9 5 c3 -1 5 3 9 1 c3 -2 4 -4 3 -6 Z"
            className="fill-wave-300/70 stroke-wave-500"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <Drop x={24} y={46} scale={0.85} />
        </>
      );
    case "basement-water":
      return (
        <>
          <g className="stroke-concrete-500" strokeWidth="1.4">
            <line x1="3" y1="24" x2="9" y2="18" />
            <line x1="3" y1="34" x2="11" y2="26" />
            <line x1="3" y1="44" x2="11" y2="36" />
            <line x1="55" y1="24" x2="61" y2="18" />
            <line x1="53" y1="34" x2="61" y2="26" />
            <line x1="53" y1="44" x2="61" y2="36" />
          </g>
          <line x1="3" y1="15" x2="61" y2="15" className={line} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M13 15 V53 H51 V15" className="fill-concrete-100 stroke-navy-800" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M15 43 q4 -2.5 8.5 0 t8.5 0 t8.5 0 t8.5 0 V51 H15 Z" className="fill-wave-300" />
          <path d="M15 43 q4 -2.5 8.5 0 t8.5 0 t8.5 0 t8.5 0" fill="none" className="stroke-wave-500" strokeWidth="1.5" />
          <Drop x={20} y={24} scale={0.75} />
          <Drop x={44} y={29} scale={0.75} />
        </>
      );
    case "mould-salts":
      return (
        <>
          <Wall />
          <path d="M10 54 V40 q5.5 -4 11 0 t11 0 t11 0 t11 0 V54 Z" className="fill-wave-300/55" />
          <path d="M10 40 q5.5 -4 11 0 t11 0 t11 0 t11 0" fill="none" className="stroke-wave-500" strokeWidth="1.6" />
          {/* Salt crystals left on the surface above the tide line. */}
          <g className="fill-white stroke-navy-800" strokeWidth="1.4" strokeLinejoin="round">
            <path d="M17 30 l3 -3 l3 3 l-3 3 Z" />
            <path d="M29 33 l2.4 -2.4 l2.4 2.4 l-2.4 2.4 Z" />
            <path d="M40 28 l3 -3 l3 3 l-3 3 Z" />
            <path d="M23 22 l2 -2 l2 2 l-2 2 Z" />
            <path d="M46 35 l2 -2 l2 2 l-2 2 Z" />
          </g>
        </>
      );
    case "unknown-leak":
      return (
        <>
          <rect x="6" y="7" width="52" height="47" rx="1.5" className="fill-concrete-100 stroke-navy-800" strokeWidth="2" />
          {/* A pipe concealed in the wall, and a drop at its joint. */}
          <path d="M15 7 V31 H44" fill="none" className="stroke-navy-600" strokeWidth="3" strokeDasharray="4 3" />
          <Drop x={15} y={35} scale={0.8} />
          {/* A magnifying glass over the wall: the source being traced. */}
          <circle cx="37" cy="37" r="9.5" className="fill-wave-200/50 stroke-navy-800" strokeWidth="2.4" />
          <line x1="44" y1="44" x2="53" y2="53" className={line} strokeWidth="4" strokeLinecap="round" />
        </>
      );
  }
}

export function SymptomPictogram({
  symptom,
  framed = true,
  className,
}: {
  symptom: SymptomId;
  /** Draw it on a light tile (for white backgrounds). */
  framed?: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
      className={cn("block shrink-0", framed && "rounded-sm bg-concrete-50 ring-1 ring-concrete-300", className)}
    >
      <Drawing symptom={symptom} />
    </svg>
  );
}

/** True for the problem slugs that have a pictogram. */
export function isSymptomId(value: string): value is SymptomId {
  return (
    value === "ceiling-leaks" ||
    value === "damp-walls" ||
    value === "terrace-ponding" ||
    value === "bathroom-seepage" ||
    value === "basement-water" ||
    value === "cracks" ||
    value === "mould-salts" ||
    value === "unknown-leak"
  );
}
