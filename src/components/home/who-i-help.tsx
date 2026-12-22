import { Rocket, Store, TrendingUp, Wrench } from "lucide-react";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/shared/section-heading";

const audiences = [
  {
    icon: Rocket,
    title: "Startups & Founders",
    description:
      "You have an idea and need a first working version — something real to put in front of users, partners or investors, without over-building before you know what works.",
  },
  {
    icon: TrendingUp,
    title: "Small & Growing Businesses",
    description:
      "Your operations are outgrowing spreadsheets, group chats and manual follow-ups, and you need software that keeps up with how your business actually runs day to day.",
  },
  {
    icon: Store,
    title: "Local Businesses",
    description:
      "Your customers look you up online before they visit or call — you need a professional presence that turns that search into orders, bookings and enquiries.",
  },
  {
    icon: Wrench,
    title: "Businesses Improving Existing Applications",
    description:
      "You already have a website or application, but it's outdated, slow or hard to work with — and you want it improved without throwing away everything that works.",
  },
];

/**
 * Homepage "Who I Help" section: the four audience groups the site speaks
 * to, framed around their needs (not technical services). Sits directly
 * after the hero, on the same card band the trust section uses, with a
 * 2×2 horizontal-card layout so it reads differently from the Why Work
 * With Me grid further down the page.
 */
export function WhoIHelp() {
  return (
    <Section background="card" spacing="lg">
      <div data-reveal>
        <SectionHeading
          eyebrow="Who I help"
          title="Built for businesses like yours."
          description="Whether you're starting something new, growing an existing operation or fixing what you already have — these are the situations I work with every day."
        />
      </div>

      <div
        data-reveal-group
        className="mt-10 grid gap-4 sm:grid-cols-2 lg:gap-6"
      >
        {audiences.map((audience) => (
          <div
            key={audience.title}
            className="flex h-full gap-4 rounded-2xl border bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 sm:gap-5"
          >
            <span
              aria-hidden="true"
              className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-tint text-accent-foreground"
            >
              <audience.icon className="size-5" />
            </span>
            <div className="min-w-0">
              <h3 className="font-display text-base font-semibold tracking-tight text-balance">
                {audience.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {audience.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
