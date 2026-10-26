import type { ProjectRecord } from "@/data/types";
import { ProjectCard } from "./project-card";
import { cn } from "@/lib/utils";

export interface ProjectGridProps {
  projects: ProjectRecord[];
  columns?: 2 | 3;
  className?: string;
  emptyMessage?: string;
}

/** Responsive grid of project cards with a graceful empty state. */
export function ProjectGrid({
  projects,
  columns = 3,
  className,
  emptyMessage = "No projects to show yet.",
}: ProjectGridProps) {
  if (projects.length === 0) {
    return (
      <p className="rounded-xl border border-dashed bg-card/50 p-8 text-center text-sm text-muted-foreground">
        {emptyMessage}
      </p>
    );
  }

  return (
    <div
      className={cn(
        "grid gap-6 sm:grid-cols-2",
        columns === 3 && "lg:grid-cols-3",
        className
      )}
    >
      {projects.map((project, index) => (
        <ProjectCard
          key={project.slug}
          project={project}
          priority={index < 3}
        />
      ))}
    </div>
  );
}
