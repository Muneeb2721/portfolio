import { Briefcase, MapPin, MessageCircle, UserRound } from "lucide-react";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/shared/section-heading";

const reasons = [
  {
    icon: UserRound,
    title: "One person, first call to launch",
    description:
      "From the first conversation to launch day you deal with me — nothing gets lost between people.",
  },
  {
    icon: MessageCircle,
    title: "Direct WhatsApp access",
    description:
      "Quick questions get quick answers — message me on WhatsApp and you reach the person building your site.",
  },
  {
    icon: MapPin,
    title: "Based in Lahore",
    description:
      "I'm local and happy to meet in person before we start — at your shop or over a cup of chai.",
  },
  {
    icon: Briefcase,
    title: "Real production experience",
    description:
      "Day job: Associate Web Developer building full-stack products used by US companies — the same standards come to your website.",
  },
];

/**
 * Homepage trust section: why a local business should work with me.
 * Four short, verifiable reasons — no invented claims.
 */
export function WhyWorkWithMe() {
  return (
    <Section background="card" spacing="lg">
      <div data-reveal>
        <SectionHeading
          eyebrow="Why work with me"
          title="One person from first call to launch."
          description="No agency and no middlemen — a developer you can reach directly, in your city."
        />
      </div>
      <div
        data-reveal-group
        className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {reasons.map((reason) => (
          <div
            key={reason.title}
            className="rounded-xl border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
          >
            <span
              aria-hidden="true"
              className="flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary"
            >
              <reason.icon className="size-5" />
            </span>
            <h3 className="mt-4 font-display text-base font-semibold tracking-tight">
              {reason.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {reason.description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
