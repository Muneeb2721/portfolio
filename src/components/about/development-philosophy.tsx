import { Code2, MessagesSquare, SearchCheck, Users } from "lucide-react";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/shared/section-heading";

interface Principle {
  title: string;
  description: string;
  icon: React.ReactNode;
}

/**
 * Static working principles — icons are pre-created elements from statically
 * imported Lucide components (no dynamic lookups involved).
 */
const principles: Principle[] = [
  {
    title: "Requirements into features",
    description:
      "A feature starts as a conversation, not a ticket. I clarify requirements, business rules and edge cases with the client first — then turn them into practical, maintainable implementation.",
    icon: <MessagesSquare aria-hidden="true" className="size-5" />,
  },
  {
    title: "Work across the boundaries",
    description:
      "Real products don't split neatly into frontend and backend. I work across both — interfaces, API functionality, data models and the integrations between them.",
    icon: <Code2 aria-hidden="true" className="size-5" />,
  },
  {
    title: "Test before release",
    description:
      "Functionality gets tested before it ships — through staging, not straight to production. A release you have to apologise for costs more than a day of testing.",
    icon: <SearchCheck aria-hidden="true" className="size-5" />,
  },
  {
    title: "Communicate and own",
    description:
      "Direct collaboration with clients and teams, risks flagged early, and full ownership when a project needs one person to carry it from design to delivery.",
    icon: <Users aria-hidden="true" className="size-5" />,
  },
];

/** Four principle cards describing the working philosophy. */
export function DevelopmentPhilosophy() {
  return (
    <Section background="muted">
      <div data-reveal>
        <SectionHeading
          eyebrow="Philosophy"
          title="How I approach building software."
          description="Four principles drawn from real product work — they matter more than any single technology choice."
        />
      </div>

      {/* Principle cards enter as one small group. */}
      <div
        data-reveal-group
        className="mt-10 grid gap-4 sm:grid-cols-2"
      >
        {principles.map((principle) => (
          <article key={principle.title} className="rounded-2xl border bg-card p-6 shadow-card">
            <span
              aria-hidden="true"
              className="flex size-11 items-center justify-center rounded-lg bg-tint text-brand-deep"
            >
              {principle.icon}
            </span>
            <h3 className="mt-4 font-display text-lg font-semibold text-foreground">
              {principle.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {principle.description}
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
}
