import type { StatItem } from "@/data/types";
import { CountUpValue } from "@/components/motion/count-up-value";
import { cn } from "@/lib/utils";

export interface StatsGridProps {
  stats: StatItem[];
  className?: string;
  /** Opt-in (home page): one-shot count-up for numeric values on viewport entry. */
  animate?: boolean;
  /** Opt-in (home page): reveal stat cards as a staggered group on viewport entry. */
  revealGroup?: boolean;
}

/**
 * Grid of verified statistics. Values should only ever be supplied from
 * countable facts (e.g. items in local data) — never invented metrics.
 * The count-up (opt-in) animates the digits only; values themselves are
 * never changed to suit the animation.
 */
export function StatsGrid({
  stats,
  className,
  animate = false,
  revealGroup = false,
}: StatsGridProps) {
  return (
    <dl
      data-reveal-group={revealGroup || undefined}
      className={cn(
        "grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4",
        className
      )}
    >
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-2xl border bg-card p-5 shadow-card"
        >
          <dd className="font-display text-3xl font-bold tracking-tight text-brand-deep sm:text-4xl">
            {animate ? <CountUpValue value={stat.value} /> : stat.value}
          </dd>
          <dt className="mt-2 text-sm font-semibold text-foreground">{stat.label}</dt>
          {stat.description ? (
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              {stat.description}
            </p>
          ) : null}
        </div>
      ))}
    </dl>
  );
}
