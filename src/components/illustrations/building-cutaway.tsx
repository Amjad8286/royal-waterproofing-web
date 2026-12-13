/**
 * A typical Mumbai housing society block, drawn half in section and half in
 * elevation: the left half is cut open to show the floors, a bathroom stack and
 * concealed pipes; the right half shows the outside walls, windows and chajjas;
 * the basement and lift pit are cut open below ground. Rain falls on the
 * terrace and is driven sideways into the facade.
 *
 * The numbered markers are HTML links laid over this drawing at the positions
 * in src/content/cutaway.ts (percentages of VIEW_W × VIEW_H), so keep the two
 * in step when moving anything here.
 *
 * Inline SVG in brand tokens only (Tailwind fill/stroke classes): no people,
 * no images, no text in the drawing.
 */
export const VIEW_W = 800;
export const VIEW_H = 600;

const L = 90; // building, left face
const R = 730; // building, right face
const MID = 410; // section | elevation
const GROUND = 470;
/** Slab tops: the terrace, then each floor of the four typical floors. */
const SLABS = [120, 190, 260, 330, 400];
const SLAB = 10;
/** Typical floors: ceiling (underside of the slab above) and floor level. */
const FLOORS = SLABS.slice(0, 4).map((top, i) => ({ ceiling: top + SLAB, floor: SLABS[i + 1] }));
/** The bathroom stack and the duct beside it, in the section half. */
const BATH = { x1: 232, x2: 300 };
const PIPE = 309;

function Rain({ x, y, count, spread }: { x: number; y: number; count: number; spread: [number, number] }) {
  return (
    <g className="stroke-wave-300" strokeWidth="1.6" strokeLinecap="round">
      {Array.from({ length: count }, (_, i) => {
        // A fixed, irregular scatter so the drawing is identical on every render.
        const dx = ((i * 37) % spread[0]) + (i % 3) * 5;
        const dy = ((i * 53) % spread[1]) + (i % 2) * 7;
        return <line key={i} x1={x + dx} y1={y + dy} x2={x + dx - 9} y2={y + dy + 16} />;
      })}
    </g>
  );
}

function Window({ x, ceiling }: { x: number; ceiling: number }) {
  const top = ceiling + 16;
  return (
    <g>
      {/* chajja and its shadow */}
      <rect x={x - 6} y={ceiling + 9} width="68" height="4.5" className="fill-concrete-400" />
      <rect x={x - 6} y={ceiling + 13.5} width="68" height="4" className="fill-navy-950/10" />
      <rect x={x} y={top} width="56" height="32" rx="1" className="fill-navy-700" />
      <path d={`M${x + 6} ${top + 32} L${x + 24} ${top} H${x + 34} L${x + 16} ${top + 32} Z`} className="fill-wave-200/30" />
      <line x1={x + 28} y1={top} x2={x + 28} y2={top + 32} className="stroke-concrete-100" strokeWidth="2" />
      <rect x={x} y={top} width="56" height="32" rx="1" fill="none" className="stroke-concrete-100" strokeWidth="2" />
      <rect x={x - 3} y={top + 32} width="62" height="3" className="fill-concrete-400" />
    </g>
  );
}

/** A damp stain: an irregular blob with a darker tide line. */
function Stain({ d }: { d: string }) {
  return <path d={d} className="fill-wave-300/45 stroke-wave-500/60" strokeWidth="1" />;
}

function Drip({ x, y }: { x: number; y: number }) {
  return <path d={`M${x} ${y} q3 5 0 7 q-3 -2 0 -7 Z`} className="fill-wave-500" />;
}

export function BuildingCutaway({ titleId, descId }: { titleId: string; descId: string }) {
  return (
    <svg
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      className="block h-auto w-full"
      role="img"
      aria-labelledby={`${titleId} ${descId}`}
    >
      <title id={titleId}>A cutaway of a typical Mumbai housing society block</title>
      <desc id={descId}>
        The left half is cut open to show the floors, a bathroom stack and concealed pipes; the right half shows the outside walls
        and windows; the basement and lift pit are below ground. Numbered markers show the places water usually gets in, listed
        beside the drawing.
      </desc>
      <defs>
        <pattern id="cutaway-soil" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="12" height="12" className="fill-concrete-200" />
          <line x1="0" y1="0" x2="0" y2="12" className="stroke-concrete-400" strokeWidth="1.4" />
        </pattern>
        <pattern id="cutaway-fill" width="10" height="8" patternUnits="userSpaceOnUse">
          <rect width="10" height="8" className="fill-concrete-300" />
          <rect x="1" y="2" width="4" height="2.5" className="fill-concrete-500" />
          <rect x="6" y="5" width="3" height="2" className="fill-concrete-400" />
        </pattern>
        <pattern id="cutaway-tiles" width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width="8" height="8" className="fill-wave-50" />
          <path d="M8 0 V8 M0 8 H8" className="stroke-wave-200" strokeWidth="1" />
        </pattern>
      </defs>

      {/* Sky and ground */}
      <rect width={VIEW_W} height={GROUND} className="fill-royal-50" />
      <rect y={GROUND} width={VIEW_W} height={VIEW_H - GROUND} fill="url(#cutaway-soil)" />

      {/* Rain on the terrace, and wind-driven rain on the facade */}
      <Rain x={120} y={8} count={22} spread={[300, 64]} />
      <Rain x={745} y={130} count={16} spread={[48, 250]} />

      {/* ——— Stair-head room and overhead tank (behind the parapet) ——— */}
      <rect x="440" y="54" width="120" height="66" className="fill-concrete-200 stroke-navy-900/40" />
      <rect x="434" y="48" width="132" height="7" className="fill-concrete-400" />
      <rect x="470" y="72" width="26" height="48" className="fill-navy-700" />
      <rect x="452" y="20" width="96" height="28" rx="2" className="fill-concrete-100 stroke-navy-900/50" />
      <rect x="490" y="15" width="20" height="5" className="fill-concrete-400" />
      <line x1="452" y1="30" x2="548" y2="30" className="stroke-concrete-300" />
      <Stain d="M522 55 q10 -2 22 2 q6 8 2 18 q-4 10 -12 6 q-8 6 -12 -4 q-6 -10 0 -22 Z" />
      <Drip x={532} y={84} />

      {/* ——— Section half: cut walls and slabs in navy, rooms in white ——— */}
      {FLOORS.map((f) => (
        <rect key={f.ceiling} x={L} y={f.ceiling} width={MID - L} height={f.floor - f.ceiling} className="fill-white" />
      ))}
      {/* Stilt floor (parking and the society office) */}
      <rect x={L} y={SLABS[4] + SLAB} width={MID - L} height={GROUND - SLABS[4] - SLAB} className="fill-concrete-50" />

      {/* Bathroom wall tiles and floor tiles, each floor */}
      {FLOORS.map((f) => (
        <g key={f.ceiling}>
          <rect x={BATH.x1} y={f.floor - 38} width={BATH.x2 - BATH.x1} height="36" fill="url(#cutaway-tiles)" />
          {/* shower */}
          <path d={`M${BATH.x2 - 8} ${f.floor - 44} V${f.ceiling + 12} H${BATH.x2 - 20}`} className="stroke-concrete-500" strokeWidth="2" fill="none" />
          <rect x={BATH.x2 - 26} y={f.ceiling + 12} width="10" height="4" rx="1" className="fill-concrete-500" />
        </g>
      ))}

      {/* Rooms: the far wall's skirting line */}
      {FLOORS.map((f) => (
        <line key={f.ceiling} x1={L} y1={f.floor - 2} x2={MID} y2={f.floor - 2} className="stroke-concrete-300" />
      ))}

      {/* Left external wall, cut, with window openings and chajjas */}
      <rect x={L} y={SLABS[0]} width="10" height={GROUND - SLABS[0]} className="fill-navy-900" />
      {FLOORS.map((f) => (
        <g key={f.ceiling}>
          <rect x={L} y={f.ceiling + 16} width="10" height="32" className="fill-wave-100" />
          <line x1={L + 3} y1={f.ceiling + 16} x2={L + 3} y2={f.ceiling + 48} className="stroke-navy-700" strokeWidth="1.2" />
          <line x1={L + 7} y1={f.ceiling + 16} x2={L + 7} y2={f.ceiling + 48} className="stroke-navy-700" strokeWidth="1.2" />
          <rect x={L - 22} y={f.ceiling + 10} width="22" height="5" className="fill-navy-900" />
        </g>
      ))}

      {/* Partition walls either side of the bathroom, and the duct wall */}
      {FLOORS.map((f) => (
        <g key={f.ceiling} className="fill-navy-900">
          <rect x={BATH.x1 - 6} y={f.ceiling} width="6" height={f.floor - f.ceiling} />
          <rect x={BATH.x2} y={f.ceiling} width="6" height={f.floor - f.ceiling} />
          <rect x="318" y={f.ceiling} width="6" height={f.floor - f.ceiling} />
        </g>
      ))}

      {/* Slabs, with the bathroom's sunken slab and its filling */}
      {SLABS.map((top, i) => (
        <g key={top}>
          {i === 0 ? (
            <rect x={L} y={top} width={MID - L} height={SLAB} className="fill-navy-900" />
          ) : (
            <>
              <rect x={L} y={top} width={BATH.x1 - L} height={SLAB} className="fill-navy-900" />
              <rect x={BATH.x2} y={top} width={MID - BATH.x2} height={SLAB} className="fill-navy-900" />
              <rect x={BATH.x1} y={top} width={BATH.x2 - BATH.x1} height="8" fill="url(#cutaway-fill)" />
              <rect x={BATH.x1} y={top - 2} width={BATH.x2 - BATH.x1} height="2" className="fill-white stroke-navy-900/40" strokeWidth="0.6" />
              <rect x={BATH.x1 - 6} y={top + 8} width={BATH.x2 - BATH.x1 + 12} height={SLAB} className="fill-navy-900" />
              {/* floor trap, piped to the stack */}
              <rect x="262" y={top - 2} width="8" height="7" className="fill-navy-700" />
              <path d={`M270 ${top + 4} H${PIPE}`} className="stroke-concrete-500" strokeWidth="2" />
            </>
          )}
        </g>
      ))}

      {/* The soil and waste stack in the duct */}
      <rect x={PIPE} y={SLABS[0] + SLAB} width="6" height={GROUND - SLABS[0] - SLAB} className="fill-concrete-300 stroke-navy-900/50" strokeWidth="0.8" />

      {/* Terrace: the far parapet, the cut parapet, and water ponding on the slab */}
      <rect x={L + 10} y="96" width={MID - L - 10} height="24" className="fill-concrete-200 stroke-navy-900/30" />
      <rect x={L} y="96" width="10" height="24" className="fill-navy-900" />
      <rect x={L - 4} y="91" width="18" height="6" className="fill-navy-900" />
      <path d="M138 120 q20 -5 46 -5 q30 0 56 2 q12 1 18 3 Z" className="fill-wave-300" />
      <path d="M150 117 q20 -2 40 -1" className="stroke-white/70" strokeWidth="1.2" fill="none" />

      {/* 1 Terrace leak on the top-floor ceiling */}
      <Stain d="M150 130 h64 q2 6 -6 8 q-10 4 -20 1 q-12 4 -24 0 q-14 -2 -14 -9 Z" />
      <Drip x={176} y={142} />
      <Drip x={200} y={146} />

      {/* 5 The bathroom above leaking into the flat below (under the floor-two bathroom) */}
      <Stain d={`M${BATH.x1 + 4} ${SLABS[2] + 18} h60 q0 7 -10 9 q-12 3 -22 0 q-12 3 -22 -1 q-8 -2 -6 -8 Z`} />
      <Drip x={256} y={SLABS[2] + 31} />
      <Drip x={276} y={SLABS[2] + 35} />

      {/* 6 A concealed pipe (hidden line) leaking inside the wall */}
      <path
        d={`M360 ${FLOORS[1].ceiling} V${FLOORS[1].ceiling + 40} H404`}
        className="stroke-navy-700"
        strokeWidth="2"
        strokeDasharray="5 4"
        fill="none"
      />
      <Stain d={`M344 ${FLOORS[1].ceiling + 26} q10 -10 28 -4 q12 6 8 18 q-6 10 -20 8 q-16 0 -18 -10 q-2 -6 2 -12 Z`} />

      {/* Stilt floor: society office with rising damp, and a column */}
      <rect x={L} y={SLABS[4]} width="10" height={GROUND - SLABS[4]} className="fill-navy-900" />
      <rect x="196" y={SLABS[4] + SLAB} width="6" height="16" className="fill-navy-900" />
      <rect x={L + 10} y={SLABS[4] + SLAB} width="96" height={GROUND - SLABS[4] - SLAB} className="fill-white" />
      <path
        d={`M${L + 10} ${GROUND} V446 q10 -5 20 -1 q12 4 22 -2 q12 -6 24 0 q10 5 20 -1 q6 -3 10 -1 V${GROUND} Z`}
        className="fill-wave-100 stroke-wave-300"
        strokeWidth="1"
      />
      {[110, 124, 141, 157, 171, 186].map((cx, i) => (
        <circle key={cx} cx={cx} cy={451 + (i % 2) * 6} r="1.8" className="fill-white stroke-concrete-500" strokeWidth="0.6" />
      ))}
      <rect x="340" y={SLABS[4] + SLAB} width="12" height={GROUND - SLABS[4] - SLAB} className="fill-navy-900" />

      {/* ——— Elevation half ——— */}
      <rect x={MID} y="96" width={R - MID} height="24" className="fill-concrete-200 stroke-navy-900/30" />
      <rect x={MID} y="91" width={R - MID + 4} height="6" className="fill-concrete-400" />
      <rect x={MID} y={SLABS[0]} width={R - MID} height={SLABS[4] + SLAB - SLABS[0]} className="fill-concrete-100" />
      {SLABS.map((top) => (
        <rect key={top} x={MID} y={top} width={R - MID} height={SLAB} className="fill-concrete-200" />
      ))}
      {FLOORS.map((f) => (
        <g key={f.ceiling}>
          <Window x={452} ceiling={f.ceiling} />
          <Window x={604} ceiling={f.ceiling} />
        </g>
      ))}
      <line x1={R} y1="91" x2={R} y2={SLABS[4] + SLAB} className="stroke-navy-900/40" />

      {/* 3 Rain soaking the outside wall around a window */}
      <Stain d={`M650 ${FLOORS[1].ceiling + 50} q20 -6 40 2 q18 10 10 32 q-4 14 -18 10 q-16 2 -22 -12 q-12 -4 -16 -16 q0 -12 6 -16 Z`} />
      <Drip x={672} y={FLOORS[1].ceiling + 96} />

      {/* 4 A crack running from a window corner */}
      <path
        d={`M510 ${FLOORS[2].ceiling + 51} l7 -6 l1 -8 l8 -4 l2 -9 l7 -4 l3 -9 l6 -4`}
        className="stroke-navy-900"
        strokeWidth="1.8"
        fill="none"
        strokeLinejoin="round"
      />

      {/* Rainwater downpipe */}
      <rect x="716" y="100" width="6" height={GROUND - 100} className="fill-concrete-300 stroke-navy-900/40" strokeWidth="0.8" />

      {/* Stilt parking, seen from outside */}
      <rect x={MID} y={SLABS[4] + SLAB} width={R - MID} height={GROUND - SLABS[4] - SLAB} className="fill-navy-800" />
      {[MID, 562, R - 12].map((x) => (
        <rect key={x} x={x} y={SLABS[4] + SLAB} width="12" height={GROUND - SLABS[4] - SLAB} className="fill-concrete-200 stroke-navy-900/40" />
      ))}

      {/* Section line: where the cut half meets the outside view */}
      <line x1={MID} y1="84" x2={MID} y2={GROUND} className="stroke-navy-900/60" strokeWidth="1.2" strokeDasharray="12 4 2 4" />

      {/* ——— Below ground: basement and lift pit, cut ——— */}
      <rect x={L + 12} y={GROUND + 10} width={R - L - 24} height="76" className="fill-concrete-50" />
      <g className="fill-navy-900">
        <rect x={L} y={GROUND} width={R - L} height="10" />
        <rect x={L} y={GROUND} width="12" height="100" />
        <rect x={R - 12} y={GROUND} width="12" height="100" />
        <rect x={L} y="556" width={470 - L} height="14" />
        <rect x="530" y="556" width={R - 530} height="14" />
        <rect x="464" y="556" width="6" height="38" />
        <rect x="530" y="556" width="6" height="38" />
        <rect x="464" y="588" width="72" height="6" />
        <rect x="300" y={GROUND + 10} width="12" height="76" />
        <rect x="562" y={GROUND + 10} width="12" height="76" />
      </g>
      <rect x="470" y="556" width="60" height="32" className="fill-concrete-50" />
      <rect x="470" y="574" width="60" height="14" className="fill-wave-300" />

      {/* 8 Groundwater seeping in at the wall and floor joint */}
      <Stain d={`M${R - 12} 500 q-10 8 -8 22 q-2 14 4 30 h4 Z`} />
      <path d={`M606 556 q30 -5 66 -5 q30 0 46 2 V556 Z`} className="fill-wave-300" />
      <Drip x={R - 20} y={520} />
      <Drip x={R - 18} y={538} />

      {/* Water table and the pressure it puts on the walls and floor */}
      <g className="stroke-wave-500" strokeWidth="1.5" fill="none" strokeLinecap="round">
        <path d={`M8 500 H${L - 10}`} strokeDasharray="6 5" />
        <path d={`M${R + 10} 500 H792`} strokeDasharray="6 5" />
        {[516, 540].map((y) => (
          <g key={y}>
            <path d={`M40 ${y} H${L - 10} m-6 -4 l6 4 l-6 4`} />
            <path d={`M760 ${y} H${R + 10} m6 -4 l-6 4 l6 4`} />
          </g>
        ))}
        {[200, 380, 640].map((x) => (
          <path key={x} d={`M${x} 598 V578 m-4 6 l4 -6 l4 6`} />
        ))}
      </g>

      {/* Ground line */}
      <line x1="0" y1={GROUND} x2={VIEW_W} y2={GROUND} className="stroke-navy-900" strokeWidth="2" />
    </svg>
  );
}
