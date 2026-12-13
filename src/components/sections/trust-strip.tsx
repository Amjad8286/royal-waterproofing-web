import { Icon } from "@/components/ui/icon";
import { trustPoints } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * Compact trust signals for heroes and CTA bands, strongest first. Only
 * confirmed facts — see `trustPoints` in config. Heroes show three in a row.
 */
export function TrustStrip({
  tone = "dark",
  limit,
  layout = "grid",
  className,
}: {
  tone?: "dark" | "light";
  limit?: number;
  layout?: "grid" | "row";
  className?: string;
}) {
  const points = limit ? trustPoints.slice(0, limit) : trustPoints;
  return (
    <ul
      className={cn(
        "gap-x-6 gap-y-3 text-small",
        layout === "row" ? "flex flex-col sm:flex-row sm:flex-wrap" : "grid sm:grid-cols-2",
        tone === "dark" ? "text-white/90" : "text-ink",
        className,
      )}
    >
      {points.map((point) => (
        <li key={point.text} className="flex items-center gap-2.5">
          <Icon name={point.icon} className={cn("size-[1.125rem] shrink-0", tone === "dark" ? "text-wave-300" : "text-royal-700")} />
          <span>{point.text}</span>
        </li>
      ))}
    </ul>
  );
}
