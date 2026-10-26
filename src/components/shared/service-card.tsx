import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { ServiceRecord } from "@/data/types";
import { getIconElement } from "@/lib/icons";
import { cn } from "@/lib/utils";

export interface ServiceCardProps {
  service: ServiceRecord;
  className?: string;
}

/** Service category card linking to the service detail page. */
export function ServiceCard({ service, className }: ServiceCardProps) {
  const highlights = service.capabilities.slice(0, 3);

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col rounded-xl border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md focus-within:-translate-y-0.5 focus-within:border-primary/40 focus-within:shadow-md",
        className
      )}
    >
      <div className="flex size-11 items-center justify-center rounded-lg bg-accent text-accent-foreground transition-colors duration-300 group-hover:text-primary group-focus-within:text-primary">
        {getIconElement(service.icon, { className: "size-5" })}
      </div>

      <h3 className="mt-4 font-display text-lg font-semibold tracking-tight transition-colors group-hover:text-primary group-focus-within:text-primary">
        {service.title}
      </h3>
      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
        {service.summary}
      </p>

      <ul className="mt-4 flex flex-col gap-2">
        {highlights.map((capability) => (
          <li
            key={capability.title}
            className="flex items-start gap-2 text-xs text-foreground/80"
          >
            <Check aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-primary" />
            <span>{capability.title}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-primary">
        Explore service
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform group-hover:translate-x-1 group-focus-within:translate-x-1"
        />
      </div>

      <Link
        href={`/services/${service.slug}`}
        className="absolute inset-0 rounded-xl focus-visible:outline-2 focus-visible:outline-ring"
      >
        <span className="sr-only">Learn more about the {service.title} service</span>
      </Link>
    </article>
  );
}
