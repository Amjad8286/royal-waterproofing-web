import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * The home page's building cutaway, simplified: a society block with the
 * section on the left (floors, a bathroom stack, a concealed pipe) and the
 * facade on the right, the terrace on top and the basement below ground.
 * Used small: the services index hero (with numbered links) and the services
 * menu (on its own).
 *
 * Inline SVG in brand tokens only: no people, no images, no text in the drawing.
 */
const W = 360;
const H = 300;
const GROUND = 228;
const LEFT = 70;
const RIGHT = 290;
const CUT = 180;
const TERRACE = 60;
/** Floor levels (top of each slab) of the four typical floors, top to bottom. */
const FLOORS = [102, 144, 186];

function Window({ x, top }: { x: number; top: number }) {
  return (
    <g>
      <rect x={x - 4} y={top - 5} width="38" height="3" className="fill-concrete-400" />
      <rect x={x} y={top} width="30" height="18" rx="1" className="fill-navy-700" />
      <line x1={x + 15} y1={top} x2={x + 15} y2={top + 18} className="stroke-concrete-100" strokeWidth="1.5" />
      <rect x={x} y={top} width="30" height="18" rx="1" fill="none" className="stroke-concrete-100" strokeWidth="1.5" />
    </g>
  );
}

function Shapes() {
  return (
    <>
      {/* Rain on the terrace. */}
      <g className="stroke-wave-300" strokeWidth="1.6" strokeLinecap="round">
        {[
          [92, 6],
          [118, 18],
          [146, 4],
          [172, 16],
          [200, 2],
          [104, 30],
          [160, 32],
          [214, 22],
        ].map(([x, y]) => (
          <line key={`${x}-${y}`} x1={x} y1={y} x2={x - 6} y2={y + 11} />
        ))}
      </g>

      {/* Soil, with the basement dug into it. */}
      <rect x="0" y={GROUND} width={W} height={H - GROUND} className="fill-concrete-200" />
      <g className="stroke-concrete-400" strokeWidth="1.2">
        {Array.from({ length: 16 }, (_, k) => (
          <line key={k} x1={k * 24 - 10} y1={H} x2={k * 24 + 30} y2={GROUND + 4} />
        ))}
      </g>
      <rect x={LEFT} y={GROUND} width={RIGHT - LEFT} height="56" className="fill-concrete-50" />
      <path d={`M${LEFT + 2} 271 q13.5 -3 27 0 t27 0 t27 0 t27 0 t27 0 t27 0 t27 0 t27 0 V282 H${LEFT + 2} Z`} className="fill-wave-300" />
      <rect x="236" y="284" width="34" height="12" className="fill-concrete-50 stroke-navy-800" strokeWidth="2" />
      <path d={`M${LEFT} ${GROUND} V284 H${RIGHT} V${GROUND}`} fill="none" className="stroke-navy-800" strokeWidth="3" />
      <line x1="0" y1={GROUND} x2={W} y2={GROUND} className="stroke-navy-800" strokeWidth="2.5" />

      {/* The facade (elevation), right half. */}
      <rect x={CUT} y={TERRACE} width={RIGHT - CUT} height={GROUND - TERRACE} className="fill-concrete-200" />
      {[TERRACE, ...FLOORS].map((top) => (
        <g key={top}>
          <Window x={194} top={top + 14} />
          <Window x={242} top={top + 14} />
        </g>
      ))}
      {/* A damp patch and a crack on the outside wall. */}
      <path d="M186 118 q6 -8 16 -4 q9 4 12 -2 q5 8 -2 14 q-8 6 -16 2 q-8 -2 -10 -10 Z" className="fill-wave-300/60" />
      <path d="M268 160 l-4 9 l5 7 l-5 9 l4 8" fill="none" className="stroke-navy-800" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      {/* The section, left half: rooms, slabs, a bathroom stack and a concealed pipe. */}
      <rect x={LEFT} y={TERRACE} width={CUT - LEFT} height={GROUND - TERRACE} className="fill-white" />
      {FLOORS.map((top) => (
        <g key={top}>
          <rect x="108" y={top - 6} width="40" height="6" className="fill-white stroke-concrete-400" strokeWidth="1" />
          <rect x={LEFT} y={top} width={CUT - LEFT} height="6" className="fill-concrete-300" />
        </g>
      ))}
      <rect x="108" y={GROUND - 6} width="40" height="6" className="fill-white stroke-concrete-400" strokeWidth="1" />
      {/* A stain on the ceiling under a bathroom. */}
      <path d="M112 150 q5 7 12 5 q6 -2 9 3 q5 -3 4 -8 Z" className="fill-wave-300/70" />
      <path d="M156 64 V222" className="stroke-navy-600" strokeWidth="2.5" strokeDasharray="5 4" />
      <rect x={LEFT} y={TERRACE} width="6" height={GROUND - TERRACE} className="fill-concrete-300" />
      <line x1={CUT} y1={TERRACE - 12} x2={CUT} y2="284" className="stroke-navy-800/40" strokeWidth="1.2" strokeDasharray="4 4" />

      {/* Terrace slab, parapets, ponding and the overhead tank. */}
      <rect x={LEFT} y={TERRACE} width={RIGHT - LEFT} height="8" className="fill-concrete-400" />
      <rect x={CUT} y={TERRACE - 12} width={RIGHT - CUT} height="12" className="fill-concrete-300" />
      <rect x={LEFT} y={TERRACE - 12} width="6" height="12" className="fill-concrete-300" />
      <path d={`M88 ${TERRACE} q40 -6 80 0 Z`} className="fill-wave-300" />
      <rect x="226" y="24" width="44" height="22" rx="1.5" className="fill-concrete-100 stroke-navy-800" strokeWidth="2" />
      <line x1="232" y1="46" x2="232" y2={TERRACE - 12} className="stroke-navy-800" strokeWidth="2" />
      <line x1="264" y1="46" x2="264" y2={TERRACE - 12} className="stroke-navy-800" strokeWidth="2" />

      {/* Outline of the block above ground. */}
      <path
        d={`M${LEFT} ${GROUND} V${TERRACE - 12} H${LEFT + 6} V${TERRACE} H${CUT} V${TERRACE - 12} H${RIGHT} V${GROUND}`}
        fill="none"
        className="stroke-navy-800"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </>
  );
}

/** Without `titleId` the drawing is decorative (e.g. in the services menu, beside its own text). */
export function MiniCutawayDrawing({ titleId, className }: { titleId?: string; className?: string }) {
  const classes = cn("block h-auto w-full", className);
  if (!titleId) {
    return (
      <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" focusable="false" className={classes}>
        <Shapes />
      </svg>
    );
  }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby={titleId} className={classes}>
      <title id={titleId}>A simplified cutaway of a housing society block, from the terrace to the basement</title>
      <Shapes />
    </svg>
  );
}

export interface MiniCutawayPoint {
  label: string;
  href: string;
  /** Marker position as a percentage of the drawing's width and height. */
  x: number;
  y: number;
}

/** The parts of the building each service starts from, placed on the drawing. */
export const miniCutawayPoints = {
  terrace: { x: 36, y: 17 },
  walls: { x: 58, y: 40 },
  bathrooms: { x: 35, y: 47 },
  cracks: { x: 75, y: 58 },
  hidden: { x: 43.5, y: 66 },
  basement: { x: 52, y: 88 },
} as const;

/**
 * The drawing with numbered markers and the same places as a list of links
 * under it. The markers are pointer shortcuts only; the list carries the links
 * for keyboards and screen readers.
 */
export function MiniCutaway({ points, className }: { points: MiniCutawayPoint[]; className?: string }) {
  return (
    <figure className={className}>
      <div className="relative">
        <MiniCutawayDrawing titleId="mini-cutaway-title" />
        {points.map((point, i) => (
          <Link
            key={point.href}
            href={point.href}
            aria-hidden="true"
            tabIndex={-1}
            className="tabular absolute flex size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-navy-900 font-heading text-[0.9375rem] font-bold text-white shadow-float transition-[background-color,scale] duration-150 hover:scale-110 hover:bg-royal-700"
            style={{ left: `${point.x}%`, top: `${point.y}%` }}
          >
            {i + 1}
          </Link>
        ))}
      </div>
      <figcaption className="mt-5">
        <ol className="grid gap-x-6 gap-y-1 sm:grid-cols-2">
          {points.map((point, i) => (
            <li key={point.href}>
              <Link href={point.href} className="group flex min-h-11 items-center gap-3 font-semibold text-navy-900 hover:text-royal-700">
                <span
                  aria-hidden="true"
                  className="tabular flex size-6 shrink-0 items-center justify-center rounded-full bg-navy-900 text-[0.75rem] font-bold text-white group-hover:bg-royal-700"
                >
                  {i + 1}
                </span>
                <span className="underline-offset-4 group-hover:underline">{point.label}</span>
              </Link>
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
