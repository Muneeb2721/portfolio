import type { ProcessStage } from "@/data/types";
import { ProcessStep } from "./process-step";
import { cn } from "@/lib/utils";

export interface ProcessTimelineProps {
  stages: ProcessStage[];
  variant?: "compact" | "detailed";
  className?: string;
  /** Opt-in (home page, compact grid): reveal steps as a staggered group. */
  revealGroup?: boolean;
}

/**
 * Vertical timeline of workflow stages with a connecting rail.
 * `compact` renders a card grid; `detailed` renders the full timeline.
 */
export function ProcessTimeline({
  stages,
  variant = "detailed",
  className,
  revealGroup = false,
}: ProcessTimelineProps) {
  if (variant === "compact") {
    return (
      <div
        data-reveal-group={revealGroup || undefined}
        className={cn(
          "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
          className
        )}
      >
        {stages.map((stage) => (
          <ProcessStep key={stage.id} stage={stage} variant="compact" />
        ))}
      </div>
    );
  }

  return (
    <ol className={cn("relative flex flex-col gap-8", className)}>
      {/* Connecting rail */}
      <div
        aria-hidden="true"
        className="absolute bottom-4 left-5 top-4 w-px bg-border sm:left-6"
      />
      {stages.map((stage) => (
        <li
          key={stage.id}
          data-reveal
          className="relative flex gap-4 sm:gap-6"
        >
          <span
            aria-hidden="true"
            className="z-10 flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-brand-deep/50 bg-card font-display text-sm font-bold text-brand-deep sm:size-12"
          >
            {stage.number}
          </span>
          <ProcessStep stage={stage} variant="detailed" />
        </li>
      ))}
    </ol>
  );
}
