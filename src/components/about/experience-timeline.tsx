import { Check } from "lucide-react";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { SampleBadge } from "@/components/shared/sample-badge";
import {
  experienceEntries,
  experienceKindLabels,
} from "@/data/experience";
import { cn } from "@/lib/utils";

/**
 * Vertical experience timeline following the site's rail pattern: a thin
 * vertical line behind a column of nodes, one entry card per record.
 * Every sample entry carries a visible Sample badge.
 */
export function ExperienceTimeline() {
  return (
    <Section>
      <div data-reveal>
        <SectionHeading
          eyebrow="Experience"
          title="Where I've worked and studied."
          description="Entries clearly distinguish employment, internships, education and personal projects — so nothing reads as more than it is."
        />
      </div>

      <ol className="relative mt-10 flex flex-col gap-8">
        {/* Connecting rail */}
        <div
          aria-hidden="true"
          className="absolute bottom-4 left-[7px] top-8 w-px bg-border"
        />

        {/* Each entry reveals individually on viewport entry, so scrolling
            produces small natural groups instead of one long sequence. */}
        {experienceEntries.map((entry) => (
          <li
            key={entry.id}
            data-reveal
            className="relative flex gap-4 sm:gap-6"
          >
            <span
              aria-hidden="true"
              className="z-10 mt-7 flex size-4 shrink-0 items-center justify-center rounded-full border-2 border-primary/60 bg-card"
            >
              <span
                className={cn(
                  "size-1.5 rounded-full",
                  entry.current ? "bg-primary" : "bg-muted-foreground/40"
                )}
              />
            </span>

            <article className="flex-1 rounded-xl border bg-card p-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border bg-accent/50 px-3 py-1 text-xs font-medium text-accent-foreground">
                  {experienceKindLabels[entry.kind]}
                </span>
                {entry.isSample ? <SampleBadge /> : null}
                {entry.current ? (
                  <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-primary">
                    Current
                  </span>
                ) : null}
                <span className="ml-auto text-sm text-muted-foreground">
                  {entry.period}
                </span>
              </div>

              <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-foreground">
                {entry.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-primary">
                {entry.organization}
                {entry.location ? (
                  <span className="font-normal text-muted-foreground">
                    {" "}
                    · {entry.location}
                  </span>
                ) : null}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {entry.summary}
              </p>

              <ul className="mt-4 flex flex-col gap-2">
                {entry.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex gap-2.5 text-sm text-foreground"
                  >
                    <Check
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-primary"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>

      <p className="mt-10 text-sm text-muted-foreground">
        This timeline currently shows clearly-marked sample entries — replace
        them in <code className="font-mono">src/data/experience.ts</code> with
        verified history before publishing.
      </p>
    </Section>
  );
}
