import { ActionButton } from "@/components/layout/action-button";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { processStages } from "@/data/process";

interface Strength {
  title: string;
  /** Evidence that is observable in this portfolio — no invented claims. */
  evidence: string;
  href: string;
  /** Extra context for screen readers, since each link reads "See the evidence". */
  linkContext: string;
}

const strengths: Strength[] = [
  {
    title: "End-to-end ownership",
    evidence:
      "The case studies show full-stack delivery from data model to deployment — scoped, built, documented and shipped.",
    href: "/projects",
    linkContext: "browse all case studies",
  },
  {
    title: "Honest, documented work",
    evidence:
      "Every project records its challenges, decisions and limitations openly — including what would be done differently next time.",
    href: "/projects/nova-commerce",
    linkContext: "read the Nova Commerce case study",
  },
  {
    title: "Structured process",
    evidence: `A published ${processStages.length}-stage workflow is used across every engagement, from discovery through to handover.`,
    href: "/process",
    linkContext: "view the working process",
  },
];

/**
 * Strengths backed only by evidence that exists in this portfolio, each with
 * a link to where that evidence can be verified.
 */
export function ProfessionalStrengths() {
  return (
    <Section>
      <div data-reveal>
        <SectionHeading
          eyebrow="Strengths"
          title="Strengths with evidence."
          description="No unverifiable claims here — each strength links to something in this portfolio where you can check it yourself."
        />
      </div>

      {/* Strength cards enter as one small group. */}
      <div
        data-reveal-group
        className="mt-10 grid gap-4 md:grid-cols-3"
      >
        {strengths.map((strength) => (
          <article
            key={strength.title}
            className="flex flex-col rounded-xl border bg-card p-6 transition-colors duration-300 focus-within:border-primary/40"
          >
            <h3 className="font-display text-lg font-semibold text-foreground">
              {strength.title}
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
              {strength.evidence}
            </p>
            <ActionButton
              href={strength.href}
              variant="text"
              size="sm"
              withArrow
              className="group/cta mt-4 self-start"
            >
              See the evidence
              <span className="sr-only"> — {strength.linkContext}</span>
            </ActionButton>
          </article>
        ))}
      </div>
    </Section>
  );
}
