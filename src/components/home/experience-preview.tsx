import { Briefcase, GraduationCap } from "lucide-react";
import { Section } from "@/components/layout/section";
import { ActionButton } from "@/components/layout/action-button";
import { experienceEntries } from "@/data/experience";

/**
 * Compact background strip for the homepage: one line per verified role or
 * degree. The full experience timeline and education live on the About page.
 */
export function ExperiencePreview() {
  return (
    <Section background="muted" spacing="lg">
      <div
        data-reveal
        className="rounded-2xl border bg-card p-6 shadow-card sm:p-8"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-foreground">
              Background
            </p>
            <ul className="mt-4 flex flex-col gap-3 text-sm sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8 sm:gap-y-3">
              {experienceEntries.map((entry) => (
                <li
                  key={entry.id}
                  className="flex items-center gap-2.5 text-foreground/85"
                >
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-brand-deep"
                  >
                    {entry.kind === "education" ? (
                      <GraduationCap className="size-4" />
                    ) : (
                      <Briefcase className="size-4" />
                    )}
                  </span>
                  <span>
                    <span className="font-medium text-foreground">
                      {entry.title}
                    </span>
                    <span className="text-muted-foreground">
                      {" "}
                      · {entry.organization}
                      {entry.current ? " (current)" : ""}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <ActionButton
            href="/about"
            variant="outline"
            withArrow
            className="group/cta shrink-0"
          >
            Full background
          </ActionButton>
        </div>
      </div>
    </Section>
  );
}
