import { Check } from "lucide-react";
import type { ProcessStage } from "@/data/types";
import { getIconElement } from "@/lib/icons";
import { cn } from "@/lib/utils";

export interface ProcessStepProps {
  stage: ProcessStage;
  /** "compact" = card preview (Home/Services); "detailed" = full timeline entry. */
  variant?: "compact" | "detailed";
  className?: string;
}

/**
 * A single workflow stage. Compact renders a numbered preview card;
 * detailed renders activities and deliverables for the full timeline.
 */
export function ProcessStep({
  stage,
  variant = "detailed",
  className,
}: ProcessStepProps) {
  if (variant === "compact") {
    return (
      <div
        className={cn(
          "flex h-full flex-col rounded-xl border bg-card p-5 shadow-sm",
          className
        )}
      >
        <div className="flex items-center justify-between gap-3">
          <span className="flex size-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
            {getIconElement(stage.icon, { className: "size-4" })}
          </span>
          <span
            aria-hidden="true"
            className="font-display text-2xl font-bold text-muted-foreground/35"
          >
            {String(stage.number).padStart(2, "0")}
          </span>
        </div>
        <h3 className="mt-4 font-display text-base font-semibold tracking-tight">
          {stage.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {stage.summary}
        </p>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex-1 rounded-xl border bg-card p-5 shadow-sm sm:p-6",
        className
      )}
    >
      <div className="flex flex-wrap items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
          {getIconElement(stage.icon, { className: "size-4.5" })}
        </span>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-700 dark:text-teal-400">
            Stage {stage.number}
          </p>
          <h3 className="font-display text-lg font-semibold tracking-tight">
            {stage.title}
          </h3>
        </div>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        {stage.summary}
      </p>

      <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
        {stage.activities.map((activity) => (
          <li key={activity} className="flex items-start gap-2.5 text-sm text-foreground/85">
            <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
            <span>{activity}</span>
          </li>
        ))}
      </ul>

      {stage.deliverables.length > 0 ? (
        <div className="mt-5 flex flex-wrap items-center gap-2 border-t pt-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            You receive
          </span>
          {stage.deliverables.map((deliverable) => (
            <span
              key={deliverable}
              className="rounded-full border border-primary/30 bg-accent/50 px-3 py-1 text-xs font-medium text-accent-foreground"
            >
              {deliverable}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}
