"use client";

import * as React from "react";
import { SearchX } from "lucide-react";
import { ProjectGrid } from "@/components/shared/project-grid";
import { ProjectFilters, type ProjectFiltersState } from "./project-filters";
import type { ProjectRecord } from "@/data/types";

export interface ProjectsDirectoryProps {
  projects: ProjectRecord[];
  categories: string[];
  technologies: string[];
}

/**
 * Filterable project directory. Filtering happens client-side over the
 * full local dataset (small enough that no API round-trip is warranted).
 */
export function ProjectsDirectory({
  projects,
  categories,
  technologies,
}: ProjectsDirectoryProps) {
  const [filters, setFilters] = React.useState<ProjectFiltersState>({
    category: "all",
    technology: "all",
  });

  const filtered = React.useMemo(() => {
    return projects.filter((project) => {
      const categoryMatch =
        filters.category === "all" || project.category === filters.category;
      const technologyMatch =
        filters.technology === "all" ||
        project.technologies.includes(filters.technology);
      return categoryMatch && technologyMatch;
    });
  }, [projects, filters]);

  return (
    <div className="flex flex-col gap-8">
      <ProjectFilters
        categories={categories}
        technologies={technologies}
        value={filters}
        onChange={setFilters}
        resultCount={filtered.length}
        totalCount={projects.length}
      />

      {/* Re-mounting on every filter change replays a brief entrance, so the
          list visibly responds to filtering (results themselves swap
          instantly — no re-animation of individual cards). */}
      <div
        key={`${filters.category}|${filters.technology}`}
        className="animate-in fade-in slide-in-from-bottom-2 duration-300"
      >
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center gap-4 rounded-xl border border-dashed bg-card/50 p-12 text-center">
            <SearchX aria-hidden="true" className="size-8 text-muted-foreground/60" />
            <div>
              <p className="font-medium text-foreground">No projects match those filters.</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Try a different combination, or reset to see everything.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setFilters({ category: "all", technology: "all" })}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-teal-600 dark:hover:bg-teal-500"
            >
              Show all projects
            </button>
          </div>
        ) : (
          <ProjectGrid projects={filtered} columns={2} />
        )}
      </div>
    </div>
  );
}
