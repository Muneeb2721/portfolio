import { ActionButton } from "@/components/layout/action-button";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/shared/section-heading";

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
    title: "End-to-end feature delivery",
    evidence:
      "At CodeToKloud I take HL Central client requests from planning and requirements clarification through building, testing and release.",
    href: "/projects/hl-central",
    linkContext: "read the HL Central case study",
  },
  {
    title: "Independent delivery",
    evidence:
      "The SSGMindForge agency website was delivered from design interpretation to finished code in 10 working days — handled alone, without relying on automation.",
    href: "/projects/ssgmindforge",
    linkContext: "read the SSGMindForge case study",
  },
  {
    title: "Practical API integration",
    evidence:
      "HL Central's Amazon Exclusives module monitors Amazon listings across 17 alert types and turns relevant changes into automatically assigned tasks.",
    href: "/projects/hl-central",
    linkContext: "read the HL Central case study",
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
            className="flex flex-col rounded-2xl border bg-card p-6 shadow-card transition-colors duration-300 focus-within:border-brand-deep/40"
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
