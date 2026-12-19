import { FlaskConical } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Visible badge marking clearly-identified sample content. Sample records
 * stay honest: they are never presented as genuine professional history.
 */
export function SampleBadge({
  className,
  onDark,
}: {
  className?: string;
  /** Retune for the always-dark petrol panels (page banners). */
  onDark?: boolean;
}) {
  return (
    <span
      title="Sample content — replace with real details before publishing"
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-warning/40 bg-warning/10 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-warning",
        onDark &&
          "border-warning/50 bg-warning/15 text-[#fbbf24]",
        className
      )}
    >
      <FlaskConical aria-hidden="true" className="size-3" />
      Sample
    </span>
  );
}
