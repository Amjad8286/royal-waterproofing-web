import type { LayerKind } from "@/content/systems";
import { cn } from "@/lib/utils";

/**
 * A service's system section as a thumbnail: its layers as stepped bands, from
 * the substrate at the bottom to the finish at the top (the same order as the
 * full drawing on the service page). Leak detection has tests, not layers, so
 * it shows a small moisture map instead. Decorative: it always sits beside the
 * service's name.
 *
 * Takes plain layer kinds rather than the content module, so client components
 * (the navigation) can use it without bundling src/content.
 */
const fills: Record<LayerKind, string> = {
  soil: "fill-concrete-400",
  concrete: "fill-concrete-300",
  masonry: "fill-concrete-300",
  brickbat: "fill-concrete-400",
  metal: "fill-concrete-400",
  screed: "fill-concrete-200",
  plaster: "fill-concrete-200",
  primer: "fill-wave-200",
  fabric: "fill-royal-200",
  membrane: "fill-wave-500",
  coating: "fill-wave-300",
  crystalline: "fill-wave-200",
  sealant: "fill-navy-700",
  injection: "fill-concrete-300",
  tile: "fill-white",
  board: "fill-royal-100",
};

/** Relative thickness, as in the full drawing but compressed so thin coats still show. */
const weight: Record<LayerKind, number> = {
  soil: 4,
  concrete: 4,
  masonry: 4,
  brickbat: 3,
  metal: 2.5,
  screed: 2.5,
  plaster: 2,
  board: 2,
  tile: 2,
  injection: 2.5,
  crystalline: 2,
  membrane: 2,
  coating: 1.7,
  sealant: 1.7,
  fabric: 1.5,
  primer: 1.5,
};

const round = (value: number) => Math.round(value * 100) / 100;

export function SystemThumb({ layers, className }: { layers: LayerKind[] | null; className?: string }) {
  const frame = cn("block shrink-0 rounded-sm bg-concrete-50 ring-1 ring-concrete-300", className);
  if (!layers || layers.length === 0) {
    return (
      <svg viewBox="0 0 40 40" aria-hidden="true" focusable="false" className={frame}>
        {Array.from({ length: 9 }, (_, k) => {
          const col = k % 3;
          const row = Math.floor(k / 3);
          const wet = col + row;
          return (
            <rect
              key={k}
              x={7 + col * 9}
              y={7 + row * 9}
              width="8"
              height="8"
              rx="1"
              className={wet >= 4 ? "fill-wave-500" : wet >= 3 ? "fill-wave-300" : wet >= 2 ? "fill-wave-200" : "fill-concrete-300"}
            />
          );
        })}
      </svg>
    );
  }

  const shown = layers.slice(-7);
  const total = shown.reduce((sum, kind) => sum + weight[kind], 0);
  const height = 26;
  const step = shown.length > 1 ? Math.min(4, 20 / (shown.length - 1)) : 0;
  const heights = shown.map((kind) => (weight[kind] / total) * height);
  // Bands stack up from the base line (y 33), each stepped in from the left like the full diagram.
  const bands = shown.map((kind, i) => ({
    kind,
    h: heights[i],
    y: 33 - heights.slice(0, i + 1).reduce((sum, h) => sum + h, 0),
    x: 6 + i * step,
  }));
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" focusable="false" className={frame}>
      {bands.map((band, i) => (
        <rect
          key={i}
          x={round(band.x)}
          y={round(band.y)}
          width={round(34 - band.x)}
          height={round(band.h)}
          className={cn(fills[band.kind], "stroke-navy-900/40")}
          strokeWidth="0.5"
        />
      ))}
    </svg>
  );
}
