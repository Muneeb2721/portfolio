import type { StatItem } from "@/data/types";
import { cn } from "@/lib/utils";

export interface StatsGridProps {
  stats: StatItem[];
  className?: string;
}

/**
 * Grid of verified statistics. Values should only ever be supplied from
 * countable facts (e.g. items in local data) — never invented metrics.
 */
export function StatsGrid({ stats, className }: StatsGridProps) {
  return (
    <dl
      className={cn(
        "grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4",
        className
      )}
    >
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-xl border bg-card p-5 shadow-sm"
        >
          <dd className="font-display text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            {stat.value}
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
