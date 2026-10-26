import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { experienceEntries } from "@/data/experience";

/** First four-digit year found in a period string, e.g. "2022 — Present" → "2022". */
function startYear(period: string): string {
  return period.match(/\d{4}/)?.[0] ?? period;
}

/**
 * Compact chronological strip derived from the experience data — one
 * lightweight milestone card per entry. The full detail lives in the
 * experience timeline section below.
 */
export function CareerJourney() {
  return (
    <Section background="muted">
      <div data-reveal>
        <SectionHeading
          eyebrow="Career journey"
          title="A path built project by project."
          description="The short version of the story — recent roles, the degree behind them and the ongoing self-directed work. Full detail in the timeline below."
        />
      </div>

      {/* Milestone cards enter in one short, restrained sequence. */}
      <ol
        data-reveal-group
        className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {experienceEntries.map((entry) => (
          <li
            key={entry.id}
            className="rounded-xl border border-t-2 border-t-primary/50 bg-card p-5"
          >
            <p
              aria-hidden="true"
              className="font-display text-3xl font-bold text-primary"
            >
              {startYear(entry.period)}
            </p>
            <p className="mt-1 text-xs uppercase tracking-wide text-muted-foreground">
              {entry.period}
            </p>
            <p className="mt-3 text-sm font-semibold leading-snug text-foreground">
              {entry.title}
            </p>
            <p className="mt-0.5 text-sm text-muted-foreground">
              @ {entry.organization}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
