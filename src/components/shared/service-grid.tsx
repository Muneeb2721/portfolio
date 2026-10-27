import type { ServiceRecord } from "@/data/types";
import { ServiceCard } from "./service-card";
import { cn } from "@/lib/utils";

export interface ServiceGridProps {
  services: ServiceRecord[];
  columns?: 2 | 3 | 4;
  className?: string;
  emptyMessage?: string;
  /** Opt-in (home page): reveal cards as a staggered group on viewport entry. */
  revealGroup?: boolean;
}

/** Responsive grid of service cards. */
export function ServiceGrid({
  services,
  columns = 2,
  className,
  emptyMessage = "No services to show yet.",
  revealGroup = false,
}: ServiceGridProps) {
  if (services.length === 0) {
    return (
      <p className="rounded-xl border border-dashed bg-card/50 p-8 text-center text-sm text-muted-foreground">
        {emptyMessage}
      </p>
    );
  }

  return (
    <div
      data-reveal-group={revealGroup || undefined}
      className={cn(
        "grid gap-6 sm:grid-cols-2",
        columns === 3 && "lg:grid-cols-3",
        columns === 4 && "lg:grid-cols-4",
        className
      )}
    >
      {services.map((service) => (
        <ServiceCard key={service.slug} service={service} />
      ))}
    </div>
  );
}
