import { cn } from "@/lib/utils";

export interface TechnologyBadgeProps {
  label: string;
  className?: string;
}

/** Small pill used for technology tags wherever they appear. */
export function TechnologyBadge({ label, className }: TechnologyBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border bg-muted/70 px-2.5 py-1 text-xs font-medium text-foreground/85",
        className
      )}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
      {label}
    </span>
  );
}
