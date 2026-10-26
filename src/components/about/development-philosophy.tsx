import { Code2, MessagesSquare, Scale, Users } from "lucide-react";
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
    title: "Scope honestly",
    description:
      "Clear agreements beat optimistic promises. What is in and out of scope is written down before work starts, and if reality disagrees with the plan, that conversation happens early — with options, not excuses.",
    icon: <Scale aria-hidden="true" className="size-5" />,
  },
  {
    title: "Ship maintainable code",
    description:
      "Typed, tested where it matters and readable always. Code is read far more often than it is written, so every codebase is organised for the next developer as much as for the machine.",
    icon: <Code2 aria-hidden="true" className="size-5" />,
  },
  {
    title: "Users before cleverness",
    description:
      "Accessible, fast and obvious interfaces win. If a feature needs a manual to understand, the interface — not the user — needs another pass.",
    icon: <Users aria-hidden="true" className="size-5" />,
  },
  {
    title: "Communicate early",
    description:
      "Risks get flagged as soon as they appear, and progress is shared continuously rather than saved up for a big reveal. No surprises is a feature in itself.",
    icon: <MessagesSquare aria-hidden="true" className="size-5" />,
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
          description="Four principles that shape every estimate, commit and conversation — they matter more than any single technology choice."
        />
      </div>

      {/* Principle cards enter as one small group. */}
      <div
        data-reveal-group
        className="mt-10 grid gap-4 sm:grid-cols-2"
      >
        {principles.map((principle) => (
          <article key={principle.title} className="rounded-xl border bg-card p-6">
            <span
              aria-hidden="true"
              className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary"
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
