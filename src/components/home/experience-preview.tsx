import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { StatsGrid } from "@/components/shared/stats-grid";
import { SampleBadge } from "@/components/shared/sample-badge";
import { ActionButton } from "@/components/layout/action-button";
import { experienceEntries, experienceKindLabels } from "@/data/experience";
import { getPortfolioStats } from "@/data/expertise";

/**
 * Verified career milestones with explicit attribution: employment,
 * internships, education and personal projects are always distinguishable.
 * Only countable facts appear in the stats (no invented metrics).
 *
 * Reveal behavior (RevealController): heading first, then the stat cards
 * (digits count up once), the experience cards and the timeline link.
 */
export function ExperiencePreview() {
  const stats = getPortfolioStats();

  return (
    <Section background="muted" spacing="lg">
      <div data-reveal>
        <SectionHeading
          eyebrow="Background"
          title="Experience you can inspect."
          description="Employment, internships, education and personal projects are always clearly distinguished — and every case study shows exactly what I contributed."
        />
      </div>

      <StatsGrid stats={stats} animate revealGroup className="mt-10" />

      <ul data-reveal-group className="mt-10 grid gap-4 sm:grid-cols-2">
        {experienceEntries.map((entry) => (
          <li
            key={entry.id}
            className="rounded-xl border bg-card p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-primary/30 bg-accent/50 px-3 py-1 text-xs font-medium text-accent-foreground">
                {experienceKindLabels[entry.kind]}
              </span>
              {entry.current ? (
                <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-teal-700 dark:text-teal-400">
                  Current
                </span>
              ) : null}
              {entry.isSample ? <SampleBadge /> : null}
            </div>
            <h3 className="mt-3 font-display text-base font-semibold tracking-tight">
              {entry.title}
            </h3>
            <p className="mt-0.5 text-sm text-primary">
              {entry.organization} · {entry.period}
            </p>
          </li>
        ))}
      </ul>

      <div data-reveal className="mt-8 [--reveal-delay:200ms]">
        <ActionButton href="/about" variant="text" withArrow className="group/cta">
          See the full timeline
        </ActionButton>
      </div>
    </Section>
  );
}
