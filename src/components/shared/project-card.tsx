import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ProjectRecord } from "@/data/types";
import { projectKindLabels } from "@/data/projects";
import { SampleBadge } from "./sample-badge";
import { TechnologyBadge } from "./technology-badge";
import { cn } from "@/lib/utils";

export interface ProjectCardProps {
  project: ProjectRecord;
  /** Set for above-the-fold images to prioritise loading. */
  priority?: boolean;
  className?: string;
}

/**
 * Project preview card linking to the full case study via a stretched link.
 */
export function ProjectCard({ project, priority = false, className }: ProjectCardProps) {
  const visibleTech = project.technologies.slice(0, 3);
  const extraTech = project.technologies.length - visibleTech.length;
  const image = project.images[0];

  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-xl border bg-card shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md focus-within:-translate-y-0.5 focus-within:border-primary/40 focus-within:shadow-md",
        className
      )}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        {image ? (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            style={image.objectPosition ? { objectPosition: image.objectPosition } : undefined}
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04] group-focus-within:scale-[1.04]"
          />
        ) : null}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-deep/50 via-transparent to-transparent"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          <span className="rounded-full bg-deep/80 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-deep-foreground backdrop-blur dark:bg-deep/90">
            {projectKindLabels[project.kind]}
          </span>
          {project.isSample ? <SampleBadge /> : null}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
        <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
          <span className="text-primary">{project.category}</span>
          <span aria-hidden="true">·</span>
          <span>{project.projectType}</span>
        </div>
        <h3 className="font-display text-lg font-semibold tracking-tight transition-colors group-hover:text-primary group-focus-within:text-primary">
          {project.title}
        </h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
          {visibleTech.map((tech) => (
            <TechnologyBadge key={tech} label={tech} />
          ))}
          {extraTech > 0 ? (
            <span className="inline-flex items-center rounded-md border px-2 py-1 text-xs text-muted-foreground">
              +{extraTech}
            </span>
          ) : null}
        </div>

        <div className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
          View case study
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform group-hover:translate-x-1 group-focus-within:translate-x-1"
          />
        </div>
      </div>

      <Link
        href={`/projects/${project.slug}`}
        className="absolute inset-0 rounded-xl focus-visible:outline-2 focus-visible:outline-ring"
      >
        <span className="sr-only">View the {project.title} case study</span>
      </Link>
    </article>
  );
}
