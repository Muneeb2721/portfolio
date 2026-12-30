import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProjectRecord, ServiceRecord } from "@/data/types";
import { getIconElement } from "@/lib/icons";
import { cn } from "@/lib/utils";

export interface RelatedItem {
  title: string;
  description: string;
  href: string;
  badge?: string;
  image?: { src: string; alt: string; objectPosition?: string };
  icon?: string;
}

export interface RelatedContentProps {
  items: RelatedItem[];
  columns?: 2 | 3;
  className?: string;
  emptyMessage?: string;
  /** Opt-in: reveal cards as a staggered group on viewport entry. */
  revealGroup?: boolean;
}

/** Generic related-content grid used for related projects and services. */
export function RelatedContent({
  items,
  columns = 2,
  className,
  emptyMessage,
  revealGroup = false,
}: RelatedContentProps) {
  if (items.length === 0) {
    return emptyMessage ? (
      <p className="rounded-xl border border-dashed bg-card/50 p-8 text-center text-sm text-muted-foreground">
        {emptyMessage}
      </p>
    ) : null;
  }

  return (
    <div
      data-reveal-group={revealGroup || undefined}
      className={cn(
        "grid gap-6 sm:grid-cols-2",
        columns === 3 && "lg:grid-cols-3",
        className
      )}
    >
      {items.map((item) => {
        return (
          <article
            key={item.href}
            className="group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-deep/40"
          >
            {item.image ? (
              <div className="relative aspect-[16/9] overflow-hidden bg-muted">
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  style={
                    item.image.objectPosition
                      ? { objectPosition: item.image.objectPosition }
                      : undefined
                  }
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
            ) : null}
            <div className="flex flex-1 flex-col gap-2 p-5 sm:p-6">
              {item.badge ? (
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-foreground">
                  {item.badge}
                </span>
              ) : null}
              <h3 className="flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight transition-colors group-hover:text-brand-deep">
                {item.icon ? (
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                    {getIconElement(item.icon, { className: "size-4.5" })}
                  </span>
                ) : null}
                {item.title}
              </h3>
              <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-sm font-semibold text-link">
                View
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:translate-x-1"
                />
              </span>
            </div>
            <Link
              href={item.href}
              className="absolute inset-0 rounded-2xl focus-visible:outline-2 focus-visible:outline-ring"
            >
              <span className="sr-only">Go to {item.title}</span>
            </Link>
          </article>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Mappers                                                             */
/* ------------------------------------------------------------------ */

export function projectToRelatedItem(project: ProjectRecord): RelatedItem {
  return {
    title: project.title,
    description: project.description,
    href: `/projects/${project.slug}`,
    badge: project.category,
    image: project.images[0],
  };
}

export function serviceToRelatedItem(service: ServiceRecord): RelatedItem {
  return {
    title: service.title,
    description: service.summary,
    href: `/services/${service.slug}`,
    badge: "Service",
    icon: service.icon,
  };
}
