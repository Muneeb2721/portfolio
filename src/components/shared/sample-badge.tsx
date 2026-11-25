import { FlaskConical } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Visible badge marking clearly-identified sample content. Sample records
 * stay honest: they are never presented as genuine professional history.
 */
export function SampleBadge({ className }: { className?: string }) {
  return (
    <span
      title="Sample content — replace with real details before publishing"
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-warning/40 bg-warning/10 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-warning",
        className
      )}
    >
      <FlaskConical aria-hidden="true" className="size-3" />
      Sample
    </span>
  );
}
