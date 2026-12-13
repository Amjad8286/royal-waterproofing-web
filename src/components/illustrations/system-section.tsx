import type { ReactNode } from "react";
import { isTestDiagram, type LayerKind, type SystemDiagram, type TestDiagram } from "@/content/systems";
import { cn } from "@/lib/utils";

/**
 * A waterproofing system drawn as a stepped, layered cross-section: each layer
 * starts a little further right than the one under it, so its top face and its
 * thickness both show, and a number on each step matches the list below.
 *
 * Inline SVG in brand tokens only (Tailwind fill/stroke classes): no people, no
 * images, no product names. The drawing has a title and description; the
 * numbered list in the caption carries every layer as text, for screen readers
 * and search engines. The number badges are HTML laid over the drawing, so they
 * stay legible at phone sizes while the drawing scales.
 */

const W = 640;
/** Oblique depth: the back edge of each layer is drawn up and to the left. */
const DX = -64;
const DY = -36;
const MARGIN = 20;
const X0 = MARGIN - DX;
const RIGHT = W - MARGIN;
const TOP_TREAD = 150;

/** Two decimals: keeps floating-point noise (251.60000000000002) out of the markup. */
const round = (value: number) => Math.round(value * 100) / 100;

const thickness: Record<LayerKind, number> = {
  soil: 52,
  concrete: 56,
  masonry: 52,
  brickbat: 30,
  metal: 26,
  screed: 26,
  plaster: 20,
  board: 14,
  tile: 18,
  injection: 22,
  crystalline: 16,
  membrane: 15,
  coating: 11,
  sealant: 10,
  fabric: 9,
  primer: 8,
};

/** Patterned faces; ids are prefixed per drawing so several can share a page. */
const patterned: Partial<Record<LayerKind, string>> = {
  soil: "soil",
  concrete: "concrete",
  injection: "concrete",
  masonry: "brick",
  brickbat: "brickbat",
  metal: "metal",
  screed: "screed",
  plaster: "screed",
  crystalline: "crystal",
  fabric: "mesh",
  tile: "tile",
  board: "board",
};

/** Solid faces, as classes so they stay on brand tokens. */
const solid: Partial<Record<LayerKind, string>> = {
  membrane: "fill-wave-500",
  coating: "fill-wave-300",
  primer: "fill-wave-200",
  sealant: "fill-navy-700",
};

function Patterns({ id }: { id: string }) {
  return (
    <defs>
      <pattern id={`${id}-concrete`} width="14" height="14" patternUnits="userSpaceOnUse">
        <rect width="14" height="14" className="fill-concrete-200" />
        <circle cx="3" cy="4" r="1.1" className="fill-concrete-500" />
        <circle cx="10" cy="9" r="1.4" className="fill-concrete-400" />
        <circle cx="6" cy="12" r="0.8" className="fill-concrete-500" />
      </pattern>
      <pattern id={`${id}-soil`} width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="10" height="10" className="fill-concrete-300" />
        <line x1="0" y1="0" x2="0" y2="10" className="stroke-concrete-500" strokeWidth="1.2" />
      </pattern>
      <pattern id={`${id}-brick`} width="32" height="16" patternUnits="userSpaceOnUse">
        <rect width="32" height="16" className="fill-concrete-100" />
        <rect x="1" y="1" width="30" height="6" className="fill-concrete-300" />
        <rect x="-15" y="9" width="30" height="6" className="fill-concrete-300" />
        <rect x="17" y="9" width="30" height="6" className="fill-concrete-300" />
      </pattern>
      <pattern id={`${id}-brickbat`} width="24" height="14" patternUnits="userSpaceOnUse">
        <rect width="24" height="14" className="fill-concrete-200" />
        <rect x="2" y="3" width="8" height="4" transform="rotate(-12 6 5)" className="fill-concrete-400" />
        <rect x="13" y="7" width="9" height="4" transform="rotate(10 17 9)" className="fill-concrete-400" />
        <rect x="6" y="10" width="6" height="3" className="fill-concrete-300" />
      </pattern>
      <pattern id={`${id}-metal`} width="12" height="12" patternUnits="userSpaceOnUse">
        <rect width="12" height="12" className="fill-concrete-200" />
        <rect width="5" height="12" className="fill-concrete-300" />
      </pattern>
      <pattern id={`${id}-screed`} width="8" height="8" patternUnits="userSpaceOnUse">
        <rect width="8" height="8" className="fill-concrete-100" />
        <circle cx="2" cy="2" r="0.7" className="fill-concrete-500" />
        <circle cx="6" cy="6" r="0.6" className="fill-concrete-400" />
      </pattern>
      <pattern id={`${id}-crystal`} width="12" height="12" patternUnits="userSpaceOnUse">
        <rect width="12" height="12" className="fill-concrete-200" />
        <path d="M3 3 L5 5 L3 7 L1 5 Z" className="fill-wave-300" />
        <path d="M9 7 L10.5 8.5 L9 10 L7.5 8.5 Z" className="fill-wave-400" />
      </pattern>
      <pattern id={`${id}-mesh`} width="6" height="6" patternUnits="userSpaceOnUse">
        <rect width="6" height="6" className="fill-white" />
        <path d="M0 0 L6 6 M6 0 L0 6" className="stroke-royal-600" strokeWidth="0.8" />
      </pattern>
      <pattern id={`${id}-tile`} width="30" height="30" patternUnits="userSpaceOnUse">
        <rect width="30" height="30" className="fill-white" />
        <line x1="29.5" y1="0" x2="29.5" y2="30" className="stroke-concrete-400" strokeWidth="1.5" />
      </pattern>
      <pattern id={`${id}-board`} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
        <rect width="8" height="8" className="fill-concrete-50" />
        <line x1="0" y1="0" x2="0" y2="8" className="stroke-royal-200" strokeWidth="1.5" />
      </pattern>
    </defs>
  );
}

/** A number badge laid over a drawing, positioned in % of its box. */
export function DiagramBadge({ x, y, n, className }: { x: number; y: number; n: number | string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "tabular absolute flex size-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-navy-900 text-[0.75rem] leading-none font-bold text-white",
        className,
      )}
      style={{ left: `${round(x)}%`, top: `${round(y)}%` }}
    >
      {n}
    </span>
  );
}

function LayerStack({ diagram, id, decorative = false }: { diagram: SystemDiagram; id: string; decorative?: boolean }) {
  const { layers } = diagram;
  const n = layers.length;
  const step = n > 1 ? (RIGHT - X0 - TOP_TREAD) / (n - 1) : 0;
  const stack = layers.reduce((sum, layer) => sum + thickness[layer.kind], 0);
  const height = MARGIN - DY + stack + MARGIN;

  let y = height - MARGIN;
  const shapes: ReactNode[] = [];
  const badges: { x: number; y: number }[] = [];
  layers.forEach((layer, i) => {
    const h = thickness[layer.kind];
    const top = y - h;
    const x = Math.round(X0 + i * step);
    const pattern = patterned[layer.kind];
    const face = pattern ? { fill: `url(#${id}-${pattern})` } : { className: solid[layer.kind] };
    const front = `M${x} ${top} H${RIGHT} V${y} H${x} Z`;
    const tread = `M${x} ${top} H${RIGHT} L${RIGHT + DX} ${top + DY} H${x + DX} Z`;
    const riser = `M${x} ${top} L${x + DX} ${top + DY} V${y + DY} L${x} ${y} Z`;
    shapes.push(
      <g key={i}>
        <path d={front} {...face} />
        <path d={tread} {...face} />
        <path d={tread} className="fill-white/45" />
        <path d={riser} {...face} />
        <path d={riser} className="fill-navy-950/15" />
        <path d={`${front} ${tread} ${riser}`} fill="none" className="stroke-navy-900/45" strokeWidth="0.75" strokeLinejoin="round" />
        {layer.kind === "concrete"
          ? // Reinforcement bars, cut through, along the front face.
            Array.from({ length: Math.floor((RIGHT - x - 24) / 34) }, (_, k) => (
              <circle key={k} cx={x + 22 + k * 34} cy={round(top + h * 0.62)} r="3" className="fill-concrete-50 stroke-navy-800" strokeWidth="1.2" />
            ))
          : null}
        {layer.kind === "injection"
          ? // Injection packers in the crack line.
            Array.from({ length: Math.floor((RIGHT - x - 30) / 52) }, (_, k) => (
              <g key={k}>
                <rect x={x + 26 + k * 52} y={top - 3} width="5" height={h - 4} rx="1" className="fill-navy-800" />
                <path d={`M${x + 28.5 + k * 52} ${top + h - 6} l-6 6 m6 -6 l6 6`} className="stroke-wave-500" strokeWidth="1.4" fill="none" />
              </g>
            ))
          : null}
        {layer.wedge ? (
          // Laid to falls: an arrow along the face, pointing downhill.
          <path
            d={`M${RIGHT - 84} ${top + h / 2} H${RIGHT - 18} m-7 -4.5 l7 4.5 l-7 4.5`}
            className="stroke-navy-800"
            strokeWidth="1.4"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : null}
      </g>,
    );
    const treadLength = i === n - 1 ? Math.min(step || TOP_TREAD, TOP_TREAD) : step;
    badges.push({ x: ((x + treadLength / 2 + DX / 2) / W) * 100, y: ((top + DY / 2) / height) * 100 });
    y = top;
  });

  const ends = diagram.ends;
  return (
    <div>
      {ends ? (
        <p className="label mb-2 text-right text-ink-muted">
          {ends.end} <span aria-hidden="true">↑</span>
        </p>
      ) : null}
      <div className="relative">
        <svg
          viewBox={`0 0 ${W} ${height}`}
          className="block h-auto w-full"
          {...(decorative
            ? { "aria-hidden": true, focusable: false }
            : { role: "img", "aria-labelledby": `${id}-svg-title`, "aria-describedby": `${id}-svg-desc` })}
        >
          {decorative ? null : (
            <>
              <title id={`${id}-svg-title`}>{diagram.title}</title>
              <desc id={`${id}-svg-desc`}>
                {`A cross-section of ${n} layers, numbered from the ${ends ? ends.start.toLowerCase() : "structure"} to the ${ends ? ends.end.toLowerCase() : "finish"}. Each layer is listed below the drawing.`}
              </desc>
            </>
          )}
          <Patterns id={id} />
          {shapes}
        </svg>
        {badges.map((badge, i) => (
          <DiagramBadge key={i} x={badge.x} y={badge.y} n={i + 1} />
        ))}
      </div>
      {ends ? (
        <p className="label mt-2 text-ink-muted">
          <span aria-hidden="true">↓</span> {ends.start}
        </p>
      ) : null}
    </div>
  );
}

/** The four leak-detection tests as small drawings (decorative: always beside the test's name). */
export function TestPictogram({ kind }: { kind: TestDiagram["tests"][number]["kind"] }) {
  return (
    <svg viewBox="0 0 120 120" className="block h-auto w-full" aria-hidden="true" focusable="false">
      <rect width="120" height="120" rx="6" className="fill-white stroke-concrete-300" />
      {kind === "moisture"
        ? Array.from({ length: 16 }, (_, k) => {
            const col = k % 4;
            const row = Math.floor(k / 4);
            const wet = col + row;
            return (
              <rect
                key={k}
                x={14 + col * 24}
                y={14 + row * 24}
                width="20"
                height="20"
                rx="2"
                className={wet >= 5 ? "fill-wave-500" : wet >= 3 ? "fill-wave-300" : wet >= 2 ? "fill-wave-200" : "fill-concrete-200"}
              />
            );
          })
        : null}
      {kind === "thermal" ? (
        <g>
          <rect x="14" y="14" width="92" height="92" rx="4" className="fill-concrete-200" />
          <ellipse cx="66" cy="62" rx="40" ry="30" className="fill-wave-200" />
          <ellipse cx="70" cy="66" rx="26" ry="18" className="fill-wave-300" />
          <ellipse cx="72" cy="70" rx="12" ry="8" className="fill-wave-500" />
          <path d="M14 30 H34 M14 30 V50 M106 90 H86 M106 90 V70" className="stroke-navy-900" strokeWidth="2" fill="none" />
        </g>
      ) : null}
      {kind === "pressure" ? (
        <g>
          <rect x="10" y="80" width="100" height="14" rx="3" className="fill-concrete-300 stroke-navy-900/50" />
          <rect x="54" y="66" width="12" height="16" className="fill-concrete-400" />
          <circle cx="60" cy="44" r="28" className="fill-white stroke-navy-900" strokeWidth="2" />
          {Array.from({ length: 7 }, (_, k) => {
            const a = (Math.PI * (210 - k * 40)) / 180;
            return (
              <line
                key={k}
                x1={round(60 + Math.cos(a) * 21)}
                y1={round(44 - Math.sin(a) * 21)}
                x2={round(60 + Math.cos(a) * 25)}
                y2={round(44 - Math.sin(a) * 25)}
                className="stroke-navy-900"
                strokeWidth="1.5"
              />
            );
          })}
          <line x1="60" y1="44" x2="75" y2="31" className="stroke-wave-500" strokeWidth="3" strokeLinecap="round" />
          <circle cx="60" cy="44" r="3.5" className="fill-navy-900" />
        </g>
      ) : null}
      {kind === "flood" ? (
        <g>
          <rect x="10" y="88" width="100" height="18" className="fill-concrete-300 stroke-navy-900/50" />
          <rect x="10" y="62" width="8" height="27" className="fill-concrete-300 stroke-navy-900/50" />
          <rect x="102" y="62" width="8" height="27" className="fill-concrete-300 stroke-navy-900/50" />
          <rect x="18" y="73" width="84" height="15" className="fill-wave-300" />
          <path d="M18 73 q10.5 -3 21 0 t21 0 t21 0 t21 0" className="stroke-wave-500" strokeWidth="1.5" fill="none" />
          <path d="M60 20 V64 m-5 -6 l5 6 l5 -6" className="stroke-navy-900" strokeWidth="1.6" fill="none" />
        </g>
      ) : null}
    </svg>
  );
}

function Details({ details }: { details: string[] }) {
  if (details.length === 0) return null;
  return (
    <ul className="mt-5 grid gap-x-8 gap-y-2 border-t border-dashed border-concrete-400 pt-4 text-ink sm:grid-cols-2">
      {details.map((detail) => (
        <li key={detail} className="flex gap-3">
          <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rotate-45 bg-wave-500" />
          {detail}
        </li>
      ))}
    </ul>
  );
}

/**
 * The system drawn large for a service hero, where no photo of the finished work
 * exists yet. Decorative: the same diagram, with its title and every layer named,
 * is the figure in the page's "How we fix it" section.
 */
export function SystemHeroVisual({ diagram, id }: { diagram: SystemDiagram | TestDiagram; id: string }) {
  return (
    <div aria-hidden="true" className="w-full">
      <p className="label text-royal-700">{isTestDiagram(diagram) ? "How we trace it" : "System section"}</p>
      <p className="mt-2 max-w-md font-heading text-h4 font-bold text-navy-900">{diagram.title}</p>
      {isTestDiagram(diagram) ? (
        // Phones and tablets: one row of four, so the hero stays short. Large screens: two by two, sized to fit the panel.
        <ol className="mt-6 grid grid-cols-4 gap-2 sm:gap-4 lg:max-w-sm lg:grid-cols-2 lg:gap-5">
          {diagram.tests.map((test, i) => (
            <li key={test.kind} className="relative">
              <TestPictogram kind={test.kind} />
              <DiagramBadge x={0} y={0} n={i + 1} className="translate-x-0 translate-y-0 max-sm:hidden" />
              <p className="mt-2 text-[0.8125rem] leading-snug font-semibold text-navy-900 sm:text-small">{test.label.split(":")[0]}</p>
            </li>
          ))}
        </ol>
      ) : (
        <div className="mt-6">
          <LayerStack diagram={diagram} id={id} decorative />
          {/* Large screens have room beside the text for the numbered layers; smaller ones get them in the system section further down. */}
          <ol className="mt-6 hidden space-y-3 lg:block">
            {diagram.layers.map((layer, i) => (
              <li key={layer.label} className="flex gap-3 text-small text-ink">
                <span className="tabular flex size-6 shrink-0 items-center justify-center rounded-full bg-navy-900 text-[0.75rem] font-bold text-white">
                  {i + 1}
                </span>
                <span className="pt-0.5">{layer.label}</span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}

/** The figure: drawing, title, numbered list and the details that aren't layers. */
export function SystemSection({ diagram, id, className }: { diagram: SystemDiagram | TestDiagram; id: string; className?: string }) {
  if (isTestDiagram(diagram)) {
    return (
      <figure className={cn("rounded-md border border-concrete-300 bg-concrete-50 px-5 py-6 sm:px-8 sm:py-8", className)}>
        <figcaption>
          <p className="label text-royal-700">How we trace it</p>
          <p className="mt-2 font-heading text-h4 font-bold text-navy-900">{diagram.title}</p>
        </figcaption>
        <ol className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4">
          {diagram.tests.map((test, i) => (
            <li key={test.kind}>
              <div className="relative">
                <TestPictogram kind={test.kind} />
                <DiagramBadge x={0} y={0} n={i + 1} className="translate-x-0 translate-y-0" />
              </div>
              <p className="mt-3 text-small text-ink">{test.label}</p>
            </li>
          ))}
        </ol>
        <Details details={diagram.details} />
      </figure>
    );
  }

  return (
    <figure className={cn("rounded-md border border-concrete-300 bg-concrete-50", className)}>
      <div className="px-4 pt-6 sm:px-8 sm:pt-8">
        <LayerStack diagram={diagram} id={id} />
      </div>
      <figcaption className="mt-6 border-t border-concrete-300 px-5 py-6 sm:px-8">
        <p className="label text-royal-700">System section</p>
        <p className="mt-2 font-heading text-h4 font-bold text-navy-900">{diagram.title}</p>
        <ol className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
          {diagram.layers.map((layer, i) => (
            <li key={layer.label} className="flex gap-3">
              <span
                aria-hidden="true"
                className="tabular mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-navy-900 text-[0.75rem] font-bold text-white"
              >
                {i + 1}
              </span>
              <span className="text-ink">{layer.label}</span>
            </li>
          ))}
        </ol>
        <Details details={diagram.details} />
      </figcaption>
    </figure>
  );
}
