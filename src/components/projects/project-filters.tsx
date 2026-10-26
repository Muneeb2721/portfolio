"use client";

import * as React from "react";
import { RotateCcw } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

export interface ProjectFiltersState {
  category: string; // "all" or category label
  technology: string; // "all" or technology name
}

export interface ProjectFiltersProps {
  categories: string[];
  technologies: string[];
  value: ProjectFiltersState;
  onChange: (next: ProjectFiltersState) => void;
  resultCount: number;
  totalCount: number;
  className?: string;
}

/**
 * Functional category + technology filters with an explicit reset.
 * Chips are keyboard-accessible buttons; the technology filter is a Select.
 */
export function ProjectFilters({
  categories,
  technologies,
  value,
  onChange,
  resultCount,
  totalCount,
  className,
}: ProjectFiltersProps) {
  const isFiltered =
    value.category !== "all" || value.technology !== "all";

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by category">
        <FilterChip
          label="All"
          active={value.category === "all"}
          onClick={() => onChange({ ...value, category: "all" })}
        />
        {categories.map((category) => (
          <FilterChip
            key={category}
            label={category}
            active={value.category === category}
            onClick={() => onChange({ ...value, category })}
          />
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Select
          value={value.technology}
          onValueChange={(technology) => onChange({ ...value, technology })}
        >
          <SelectTrigger
            className="w-[220px] bg-card"
            aria-label="Filter projects by technology"
          >
            <SelectValue placeholder="All technologies" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All technologies</SelectItem>
            {technologies.map((tech) => (
              <SelectItem key={tech} value={tech}>
                {tech}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {isFiltered ? (
          <button
            type="button"
            onClick={() => onChange({ category: "all", technology: "all" })}
            className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
          >
            <RotateCcw aria-hidden="true" className="size-3.5" />
            Reset filters
          </button>
        ) : null}

        <p
          className="ml-auto text-sm text-muted-foreground"
          aria-live="polite"
        >
          Showing{" "}
          <span className="font-semibold text-foreground">
            {resultCount}
          </span>{" "}
          of {totalCount} {totalCount === 1 ? "project" : "projects"}
        </p>
      </div>
    </div>
  );
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
        active
          ? "border-primary bg-primary text-primary-foreground shadow-sm"
          : "bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
      )}
    >
      {label}
    </button>
  );
}
