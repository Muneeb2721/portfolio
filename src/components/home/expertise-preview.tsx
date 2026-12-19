import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { ActionButton } from "@/components/layout/action-button";
import { TechnologyBadge } from "@/components/shared/technology-badge";
import { getIconElement } from "@/lib/icons";
import { coreCapabilities, technologyGroups } from "@/data/expertise";

/**
 * Core capabilities + selected technologies, linking to About and Services.
 * Heading, toolkit and capability cards reveal once as they enter the
 * viewport (RevealController); toolkit badges stay intentionally static.
 */
export function ExpertisePreview() {
  return (
    <Section spacing="lg">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col items-start">
          <div data-reveal className="w-full">
            <SectionHeading
              eyebrow="What I do"
              title="From first idea to deployed product."
              description="I cover the full journey of a web project: shaping the scope, building the application, connecting your tools, and supporting what ships. No hand-offs into the void — the person you talk to is the person who builds."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <ActionButton href="/about" variant="outline">
                More about me
              </ActionButton>
              <ActionButton href="/services" variant="text" withArrow className="group/cta">
                Explore services
              </ActionButton>
            </div>
          </div>

          <div
            data-reveal
            className="mt-10 w-full rounded-2xl border bg-card p-5 shadow-card [--reveal-delay:120ms] sm:p-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-foreground">
              Everyday toolkit
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {technologyGroups
                .slice(0, 2)
                .flatMap((group) => group.items)
                .map((item) => (
                  <TechnologyBadge key={item} label={item} />
                ))}
            </div>
          </div>
        </div>

        <div data-reveal-group className="grid gap-4 sm:grid-cols-2">
          {coreCapabilities.map((capability) => (
            <div
              key={capability.title}
              className="group flex h-full flex-col rounded-2xl border bg-card p-5 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40"
            >
              <span className="flex size-10 items-center justify-center rounded-lg bg-accent text-accent-foreground transition-colors duration-300 group-hover:text-brand-deep">
                {getIconElement(capability.icon, { className: "size-4.5" })}
              </span>
              <h3 className="mt-4 font-display text-base font-semibold tracking-tight">
                {capability.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {capability.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
