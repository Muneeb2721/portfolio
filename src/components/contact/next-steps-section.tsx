import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/shared/section-heading";

const nextSteps = [
  {
    title: "Discovery call",
    description:
      "We start with a free 30-minute conversation about your goals and constraints — a straightforward chat, no slide decks or sales pitch required.",
  },
  {
    title: "Scope & proposal",
    description:
      "You receive a written scope with clear deliverables and a fixed quote. Take the time you need to decide — there's no pressure.",
  },
  {
    title: "Kickoff",
    description:
      "Once the plan is agreed, work starts on that agreed plan with regular updates, so you always know where things stand.",
  },
];

/**
 * "What happens next" — sets honest expectations for the three steps from
 * first message to project kickoff.
 */
export function NextStepsSection() {
  return (
    <Section background="muted" spacing="lg">
      <div data-reveal>
        <SectionHeading
          eyebrow="What happens next"
          title="From message to kickoff in three clear steps."
          description="No long onboarding funnels — just a simple, predictable path from your first message to an agreed plan of work."
        />
      </div>

      <ol
        data-reveal-group
        className="mt-10 grid gap-6 sm:grid-cols-3"
      >
        {nextSteps.map((step, index) => (
          <li
            key={step.title}
            className="flex flex-col rounded-2xl border bg-card p-6 shadow-card"
          >
            <span
              aria-hidden="true"
              className="font-display text-4xl font-bold text-brand-deep"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-4 font-display text-lg font-semibold tracking-tight">
              {step.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {step.description}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
