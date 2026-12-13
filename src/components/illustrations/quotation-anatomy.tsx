import { DiagramBadge } from "@/components/illustrations/system-section";
import { quotationAnatomy } from "@/content/quotation";
import { cn } from "@/lib/utils";

/**
 * The written quotation as a labelled document: grey bars stand in for the
 * text and figures (there are no sample numbers), and numbered zones match the
 * list beside it. Inline SVG in brand tokens; no people, no images.
 */

const W = 360;
const H = 470;

/** Where each numbered zone sits on the page (viewBox units), in the order of the list. */
const zones = [
  { y: 92, height: 50 },
  { y: 152, height: 50 },
  { y: 212, height: 92 },
  { y: 212, height: 92, priceColumn: true },
  { y: 314, height: 46 },
  { y: 370, height: 46 },
];

function Bar({ x, y, width, className = "fill-concrete-300" }: { x: number; y: number; width: number; className?: string }) {
  return <rect x={x} y={y} width={width} height="7" rx="3.5" className={className} />;
}

function Page() {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-labelledby="quotation-svg-title quotation-svg-desc">
      <title id="quotation-svg-title">A written quotation</title>
      <desc id="quotation-svg-desc">
        A quotation page with six numbered parts, listed beside the drawing. Grey bars stand in for the text.
      </desc>
      {/* A second sheet behind, for depth. */}
      <rect x="16" y="14" width={W - 24} height={H - 20} rx="4" className="fill-white/35" />
      <rect x="6" y="4" width={W - 24} height={H - 20} rx="4" className="fill-white" />
      {/* Letterhead: the logo's two waves, then the title bars. */}
      <path d="M30 40 q8 -7 16 0 t16 0" className="stroke-wave-300" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M34 47 q8 -7 16 0 t16 0" className="stroke-wave-500" strokeWidth="3" fill="none" strokeLinecap="round" />
      <Bar x={80} y={34} width={110} className="fill-navy-900" />
      <Bar x={80} y={48} width={70} />
      <Bar x={250} y={34} width={76} />
      <Bar x={270} y={48} width={56} />
      <line x1="30" y1="74" x2={W - 34} y2="74" className="stroke-concrete-300" strokeWidth="1.5" />

      {/* 1 The cause */}
      <Bar x={30} y={100} width={80} className="fill-navy-700" />
      <Bar x={30} y={116} width={260} />
      <Bar x={30} y={130} width={210} />
      {/* 2 The recommended system: a small layer stack and its description. */}
      <Bar x={30} y={160} width={120} className="fill-navy-700" />
      <rect x="30" y="176" width="44" height="6" className="fill-concrete-400" />
      <rect x="30" y="182" width="44" height="3" className="fill-wave-500" />
      <rect x="30" y="185" width="44" height="2.5" className="fill-wave-300" />
      <Bar x={86} y={176} width={200} />
      <Bar x={86} y={190} width={150} />
      {/* 3 Scope and quantities, 4 the itemised price: a table. */}
      <rect x="30" y="216" width={W - 64} height="18" rx="2" className="fill-concrete-100" />
      <Bar x={38} y={221.5} width={70} className="fill-navy-700" />
      <Bar x={250} y={221.5} width={40} className="fill-navy-700" />
      {[0, 1, 2, 3].map((row) => (
        <g key={row}>
          <Bar x={38} y={244 + row * 15} width={[150, 120, 170, 100][row]} />
          <Bar x={196} y={244 + row * 15} width={28} className="fill-concrete-200" />
          <Bar x={[256, 264, 248, 268][row]} y={244 + row * 15} width={[38, 30, 46, 26][row]} />
        </g>
      ))}
      <line x1="236" y1="216" x2="236" y2="302" className="stroke-concrete-300" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="30" y1="302" x2={W - 34} y2="302" className="stroke-concrete-400" strokeWidth="1.5" />
      {/* 5 The schedule: a short timeline. */}
      <Bar x={30} y={322} width={70} className="fill-navy-700" />
      <line x1="30" y1="344" x2="290" y2="344" className="stroke-concrete-300" strokeWidth="2" />
      {[30, 100, 180, 290].map((cx) => (
        <circle key={cx} cx={cx} cy="344" r="4.5" className="fill-white stroke-navy-700" strokeWidth="2" />
      ))}
      <rect x="100" y="341" width="80" height="6" rx="3" className="fill-wave-300" />
      {/* 6 Payment terms */}
      <Bar x={30} y={378} width={90} className="fill-navy-700" />
      <Bar x={30} y={394} width={230} />
      <Bar x={30} y={408} width={180} />
      {/* Sign-off */}
      <line x1="230" y1="440" x2={W - 34} y2="440" className="stroke-concrete-400" strokeWidth="1.5" />
    </svg>
  );
}

export function QuotationAnatomy({
  className,
  tone = "navy",
  wideList = false,
}: {
  className?: string;
  tone?: "navy" | "light";
  /** Gives the list more of the width (and the drawing less) and spaces it a little tighter, for the home band. */
  wideList?: boolean;
}) {
  const dark = tone === "navy";
  return (
    <div
      className={cn(
        "grid gap-8 sm:items-center lg:gap-10",
        wideList ? "sm:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)]" : "sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)]",
        className,
      )}
    >
      <div className={cn("relative mx-auto w-full max-w-[17rem]", wideList ? "sm:max-w-[19rem]" : "sm:max-w-[22rem]")}>
        <Page />
        {zones.map((zone, i) => (
          <DiagramBadge
            key={i}
            n={i + 1}
            x={zone.priceColumn ? (W - 18) / W * 100 : 0.8}
            y={((zone.y + (zone.priceColumn ? zone.height / 2 + 18 : 10)) / H) * 100}
            className={dark ? "border-navy-900 bg-wave-300 text-navy-900" : undefined}
          />
        ))}
      </div>
      <div>
        <h3 className={cn("text-h4", dark ? "text-white" : "text-navy-900")}>{quotationAnatomy.title}</h3>
        <ol className={cn("mt-5", wideList ? "space-y-3" : "space-y-4", dark ? "text-white" : "text-ink")}>
          {quotationAnatomy.items.map((item, i) => (
            <li key={item.label} className="flex gap-4">
              <span
                aria-hidden="true"
                className={cn(
                  "tabular mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-[0.75rem] font-bold",
                  dark ? "bg-wave-300 text-navy-900" : "bg-navy-900 text-white",
                )}
              >
                {i + 1}
              </span>
              <span>
                <span className="font-semibold">{item.label}.</span>{" "}
                <span className={dark ? "text-white/80" : "text-ink-muted"}>{item.text}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
