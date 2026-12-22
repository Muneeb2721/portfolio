import {
  ArrowLeftRight,
  Lightbulb,
  RefreshCw,
  Smile,
  Workflow,
} from "lucide-react";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/shared/section-heading";

const challenges = [
  {
    icon: Lightbulb,
    title: "Turning ideas into working web applications",
    description:
      "An idea in a document is hard to evaluate — and harder to commit to. I help you shape a realistic first scope and build the working version of it, so you can put a real product in front of users and learn from how they respond.",
    revealDelay: "[--reveal-delay:0ms]",
  },
  {
    icon: RefreshCw,
    title: "Improving outdated or inefficient websites and applications",
    description:
      "Slow pages, dated interfaces and workflows that fight your team cost time every day. I take stock of what exists, keep the parts that serve you and rebuild the parts that don't — so the same system starts working for you instead of against you.",
    revealDelay: "[--reveal-delay:60ms]",
  },
  {
    icon: Workflow,
    title: "Streamlining manual business workflows through software",
    description:
      "Re-entering the same data, copy-pasting between tools and chasing follow-ups quietly eats hours each week. I turn repetitive steps into simple, reliable software flows so your team's time goes to the work that actually needs a human.",
    revealDelay: "[--reveal-delay:120ms]",
  },
  {
    icon: ArrowLeftRight,
    title: "Connecting different systems through API integrations",
    description:
      "When your website, store, CRM and internal tools don't talk to each other, information gets stuck in silos and things fall through the cracks. I connect your systems so data moves automatically to wherever it's actually used.",
    revealDelay: "[--reveal-delay:180ms]",
  },
  {
    icon: Smile,
    title: "Improving customer experience through better digital solutions",
    description:
      "Confusing navigation, slow load times and dead ends make interested customers give up. I improve the digital touchpoints your customers rely on — clearer journeys, faster pages and fewer obstacles between interest and action.",
    revealDelay: "[--reveal-delay:240ms]",
  },
];

/**
 * Homepage "Business Challenges I Help Solve" section: the five recurring
 * business problems the work addresses, each phrased as need → approach →
 * outcome without promised results. Sits between "What I Do" and "Why
 * Work With Me" on the muted band, presented as stacked full-width rows
 * so the page doesn't repeat the same card-grid rhythm three times.
 */
export function BusinessChallenges() {
  return (
    <Section background="muted" spacing="lg">
      <div data-reveal>
        <SectionHeading
          align="center"
          eyebrow="Challenges"
          title="Business challenges I help solve."
          description="The situations local businesses and teams run into most often — what the problem costs you, how the right software addresses it and what changes as a result."
        />
      </div>

      <div
        data-reveal-group
        className="mt-10 flex flex-col gap-4 lg:gap-5"
      >
        {challenges.map((challenge) => (
          <div
            key={challenge.title}
            className={`flex gap-4 rounded-2xl border bg-card p-5 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 sm:gap-5 sm:p-6 ${challenge.revealDelay}`}
          >
            <span
              aria-hidden="true"
              className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-tint text-accent-foreground"
            >
              <challenge.icon className="size-5" />
            </span>
            <div className="min-w-0">
              <h3 className="font-display text-base font-semibold tracking-tight text-balance sm:text-lg">
                {challenge.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {challenge.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
