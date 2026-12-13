import { areas } from "@/content/areas";
import { cn } from "@/lib/utils";

/**
 * Schematic map of the zones and areas served: not to scale and not a real
 * map, but drawn on Mumbai's shape (the west coast, Mahim and Thane creeks,
 * the national park, the harbour, and Navi Mumbai across the creek), so people
 * can find their part of the city at a glance. Decorative: the accessible list
 * of areas always sits next to it, and its caption says it's a schematic.
 */
type RegionId = "western" | "eastern" | "south" | "thane" | "navi";
type Point = readonly [number, number];

const path = (points: readonly Point[]) => points.map(([x, y]) => `${x},${y}`).join(" ");

// Shared edges, so neighbouring zones meet exactly.
const WEST_COAST_NORTH: Point[] = [
  [96, 24], [88, 40], [92, 56], [102, 64], [92, 72], [86, 88], [94, 106], [112, 118], [98, 126], [90, 142],
  [84, 168], [80, 198], [82, 236], [88, 260], [80, 284], [78, 304], [86, 318], [98, 330], [110, 336], [118, 340],
];
const MAHIM_CREEK: Point[] = [[118, 340], [148, 336], [170, 334]];
const CENTRAL_LINE: Point[] = [[170, 334], [172, 262], [170, 178]];
const PARK_WEST: Point[] = [[170, 178], [152, 150], [142, 90], [146, 22]];
const NORTH_WEST: Point[] = [[146, 22], [120, 20], [96, 24]];
const PARK_SOUTH_EAST: Point[] = [[170, 178], [200, 176], [240, 160]];
const THANE_CREEK: Point[] = [
  [290, 56], [296, 84], [292, 112], [284, 144], [280, 160], [276, 176], [270, 206], [266, 236], [264, 262], [262, 300],
  [268, 340], [270, 360], [262, 376], [240, 380], [222, 384],
];
const SION: Point[] = [[222, 384], [214, 372], [196, 360], [170, 334]];
const EAST_COAST_SOUTH: Point[] = [[222, 384], [212, 400], [204, 420], [196, 440], [180, 456], [166, 470], [156, 486], [150, 500], [138, 512]];
const WEST_COAST_SOUTH: Point[] = [
  [138, 512], [130, 500], [124, 484], [130, 470], [134, 458], [122, 452], [110, 452], [104, 440], [108, 424], [114, 410],
  [104, 398], [96, 380], [98, 366], [104, 352], [118, 340],
];

const PARK: Point[] = [[146, 22], [200, 20], [238, 27], [242, 100], [240, 160], [200, 176], [170, 178], [152, 150], [142, 90]];

const regions: { id: RegionId; points: Point[]; label: string[]; lx: number; ly: number }[] = [
  {
    id: "western",
    points: [...WEST_COAST_NORTH, ...MAHIM_CREEK.slice(1), ...CENTRAL_LINE.slice(1), ...PARK_WEST.slice(1), ...NORTH_WEST.slice(1, -1)],
    label: ["Western", "Suburbs"],
    lx: 124,
    ly: 218,
  },
  {
    id: "eastern",
    points: [...PARK_SOUTH_EAST, ...THANE_CREEK.slice(4), ...SION.slice(1), ...CENTRAL_LINE.slice(1, -1)],
    label: ["Eastern", "Suburbs"],
    lx: 218,
    ly: 268,
  },
  {
    id: "south",
    points: [...MAHIM_CREEK, ...SION.slice(0, -1).reverse(), ...EAST_COAST_SOUTH.slice(1), ...WEST_COAST_SOUTH.slice(1, -1)],
    label: ["Central &", "South Mumbai"],
    lx: 156,
    ly: 366,
  },
  {
    id: "thane",
    points: [[238, 27], [270, 36], ...THANE_CREEK.slice(0, 5), [240, 160], [242, 100]],
    label: ["Thane"],
    lx: 266,
    ly: 96,
  },
  {
    id: "navi",
    points: [
      [318, 96], [398, 96], [398, 516], [288, 516], [284, 486], [300, 462], [296, 430], [300, 400], [296, 366], [300, 334],
      [304, 300], [306, 262], [308, 226], [310, 190], [314, 150], [316, 120],
    ],
    label: ["Navi", "Mumbai"],
    lx: 352,
    ly: 286,
  },
];

/** Which zone each area sits in. */
const areaRegion: Record<string, RegionId> = {
  santacruz: "western",
  "bandra-khar": "western",
  "vile-parle-juhu": "western",
  andheri: "western",
  "goregaon-to-borivali": "western",
  "bandra-kurla-complex": "western",
  "dahisar-mira-road": "western",
  powai: "eastern",
  "kurla-ghatkopar-chembur": "eastern",
  "mulund-bhandup": "eastern",
  "dadar-worli": "south",
  "colaba-cuffe-parade": "south",
  "fort-nariman-point": "south",
  "malabar-hill-peddar-road": "south",
  "girgaon-grant-road": "south",
  "byculla-mazgaon": "south",
  "parel-sewri": "south",
  "sion-wadala": "south",
  thane: "thane",
  "navi-mumbai": "navi",
};

/** Approximate position of each area on the schematic. */
const areaPoints: Record<string, Point> = {
  "dahisar-mira-road": [114, 40],
  "goregaon-to-borivali": [114, 98],
  andheri: [112, 186],
  "vile-parle-juhu": [98, 252],
  santacruz: [130, 268],
  "bandra-kurla-complex": [156, 318],
  "bandra-khar": [102, 304],
  "mulund-bhandup": [256, 184],
  powai: [226, 222],
  "kurla-ghatkopar-chembur": [232, 318],
  "sion-wadala": [206, 384],
  "dadar-worli": [122, 394],
  "parel-sewri": [186, 410],
  "byculla-mazgaon": [176, 438],
  "malabar-hill-peddar-road": [120, 438],
  "girgaon-grant-road": [146, 446],
  "fort-nariman-point": [150, 474],
  "colaba-cuffe-parade": [140, 498],
  thane: [266, 120],
  "navi-mumbai": [346, 334],
};

const OFFICE = areaPoints.santacruz;
/** Halo behind labels, so they stay legible over lines and dots. */
const halo = { stroke: "var(--color-white)", strokeWidth: 3.5, paintOrder: "stroke" as const, strokeLinejoin: "round" as const };

/** Rough width of a 12px bold label, for sizing its callout (errs on the wide side). */
const labelWidth = (text: string) => Math.round(text.length * 6.9 + 18);

export function ZoneMap({ highlight, className }: { highlight?: string; className?: string }) {
  const active = areas.find((area) => area.slug === highlight);
  const activePoint = active ? areaPoints[active.slug] : undefined;
  const activeRegion = active ? areaRegion[active.slug] : undefined;
  const activeIsOffice = activePoint === OFFICE;

  // The current area is named in a callout above its marker (below, near the top edge), kept
  // inside the frame. The highlighted zone's own name is left out: the callout would cover it,
  // and the page's eyebrow already names the zone.
  const callout =
    active && activePoint
      ? (() => {
          const text = activeIsOffice ? `${active.name}, our office` : active.name;
          const width = labelWidth(text);
          const height = 22;
          const [x, y] = activePoint;
          const markerTop = activeIsOffice ? y - 28 : y - 12;
          const above = markerTop - height - 8 > 8;
          const top = above ? markerTop - height - 8 : y + 14;
          const left = Math.min(Math.max(x - width / 2, 6), 400 - width - 6);
          return { text, width, height, top, left, x, above };
        })()
      : undefined;

  return (
    <svg viewBox="0 0 400 520" aria-hidden="true" className={cn("h-auto w-full", className)} style={{ fontFamily: "var(--font-sans)" }}>
      <rect width="400" height="520" rx="6" fill="var(--color-royal-100)" />
      {/* Swell lines in the sea. */}
      <g fill="none" stroke="var(--color-royal-200)" strokeWidth="1.5" strokeLinecap="round">
        <path d="M18 120 q8 -5 16 0 t16 0" />
        <path d="M28 330 q8 -5 16 0 t16 0" />
        <path d="M44 470 q8 -5 16 0 t16 0" />
        <path d="M236 470 q8 -5 16 0 t16 0" />
      </g>
      <text
        x="34"
        y="250"
        fontSize="11.5"
        fontWeight="700"
        letterSpacing="3"
        fill="var(--color-royal-700)"
        transform="rotate(-90 34 250)"
        textAnchor="middle"
      >
        ARABIAN SEA
      </text>
      <text x="258" y="440" fontSize="10.5" fontWeight="600" fill="var(--color-royal-700)" textAnchor="middle">
        Harbour
      </text>

      {regions.map((zone) => {
        const isActive = activeRegion === zone.id;
        return (
          <polygon
            key={zone.id}
            points={path(zone.points)}
            fill={isActive ? "var(--color-wave-200)" : "var(--color-white)"}
            stroke={isActive ? "var(--color-royal-700)" : "var(--color-concrete-400)"}
            strokeWidth={isActive ? 2.5 : 1.25}
            strokeLinejoin="round"
          />
        );
      })}

      {/* Sanjay Gandhi National Park, its lakes, Powai lake and the Mithi river. */}
      <polygon points={path(PARK)} fill="var(--color-success-100)" stroke="var(--color-concrete-400)" strokeWidth="1.25" strokeLinejoin="round" />
      <ellipse cx="178" cy="78" rx="9" ry="6" fill="var(--color-royal-100)" />
      <ellipse cx="196" cy="128" rx="11" ry="6" fill="var(--color-royal-100)" />
      <ellipse cx="212" cy="208" rx="9" ry="6" fill="var(--color-royal-100)" />
      <path d="M206 212 C 196 236 182 252 180 276 S 166 318 150 334" fill="none" stroke="var(--color-royal-200)" strokeWidth="2.5" strokeLinecap="round" />
      <text x="194" y="100" fontSize="10" fontWeight="600" textAnchor="middle" fill="var(--color-success-700)">
        <tspan x="194">National</tspan>
        <tspan x="194" dy="12">Park</tspan>
      </text>

      {/* Zone names (except the highlighted zone's: see the callout). */}
      {regions.map((zone) => {
        if (activeRegion === zone.id) return null;
        return (
          <text
            key={zone.id}
            x={zone.lx}
            y={zone.ly}
            textAnchor="middle"
            fontSize="13"
            fontWeight={700}
            fill="var(--color-ink-muted)"
            {...halo}
          >
            {zone.label.map((line, i) => (
              <tspan key={line} x={zone.lx} dy={i === 0 ? 0 : 15}>
                {line}
              </tspan>
            ))}
          </text>
        );
      })}

      {/* Every area, with the current one emphasised. */}
      {areas.map((area) => {
        const point = areaPoints[area.slug];
        if (!point || area.slug === active?.slug) return null;
        return <circle key={area.slug} cx={point[0]} cy={point[1]} r="3.5" fill="var(--color-navy-600)" opacity="0.6" />;
      })}

      {/* The current area's marker (the office pin stands in for it in Santacruz). */}
      {activePoint && !activeIsOffice ? (
        <g>
          <circle cx={activePoint[0]} cy={activePoint[1]} r="12" fill="var(--color-wave-500)" opacity="0.25" />
          <circle cx={activePoint[0]} cy={activePoint[1]} r="7" fill="var(--color-wave-500)" stroke="var(--color-navy-950)" strokeWidth="2" />
        </g>
      ) : null}

      {/* Office */}
      <g transform={`translate(${OFFICE[0]} ${OFFICE[1]})`}>
        <path d="M0 0c-6-8-10-12.5-10-17.5a10 10 0 0 1 20 0C10-12.5 6-8 0 0Z" fill="var(--color-navy-900)" />
        <circle cx="0" cy="-17.5" r="4" fill="var(--color-wave-300)" />
        {activeIsOffice ? null : (
          <text x="14" y="-12" fontSize="11" fontWeight="700" fill="var(--color-navy-900)" {...halo}>
            Our office
          </text>
        )}
      </g>

      {callout ? (
        <g>
          <rect x={callout.left} y={callout.top} width={callout.width} height={callout.height} rx="4" fill="var(--color-navy-950)" />
          {/* The pointer, towards the marker. */}
          <path
            d={
              callout.above
                ? `M${callout.x - 5} ${callout.top + callout.height} h10 l-5 5 Z`
                : `M${callout.x - 5} ${callout.top} h10 l-5 -5 Z`
            }
            fill="var(--color-navy-950)"
          />
          <text
            x={callout.left + callout.width / 2}
            y={callout.top + 15}
            textAnchor="middle"
            fontSize="12"
            fontWeight="700"
            fill="var(--color-white)"
          >
            {callout.text}
          </text>
        </g>
      ) : null}
    </svg>
  );
}
