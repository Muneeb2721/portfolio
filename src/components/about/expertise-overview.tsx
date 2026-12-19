import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { TechnologyList } from "@/components/shared/technology-list";
import { coreCapabilities, technologyGroups } from "@/data/expertise";
import { getIconElement } from "@/lib/icons";

/**
 * Data files store icon names in PascalCase ("Code2"), while the lookup map
 * in `@/lib/icons` is keyed camelCase ("code2") — normalize before lookup.
 */
function toIconKey(name: string): string {
  return name.charAt(0).toLowerCase() + name.slice(1);
}

/**
 * Two-column expertise overview: core capabilities with Electric Blue icon accents on
 * the left, the full grouped technology toolkit on the right.
 */
export function ExpertiseOverview() {
  return (
    <Section background="card">
      <div data-reveal>
        <SectionHeading
          eyebrow="Expertise"
          title="What I work with."
          description="The capabilities I offer, and the toolkit they are built on — both rendered straight from the same data that powers the services pages."
        />
      </div>

      {/* Capability column and technology panel enter together as a pair. */}
      <div
        data-reveal-group
        className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-12"
      >
        <ul className="flex flex-col gap-4">
          {coreCapabilities.map((capability) => (
            <li
              key={capability.title}
              className="flex gap-4 rounded-2xl border bg-card p-5 shadow-card"
            >
              <span
                aria-hidden="true"
                className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-tint text-brand-deep"
              >
                {getIconElement(toIconKey(capability.icon), {
                  className: "size-5",
                })}
              </span>
              <div>
                <h3 className="font-display text-base font-semibold text-foreground">
                  {capability.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {capability.description}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className="h-fit rounded-2xl border bg-card p-6 shadow-card">
          <TechnologyList groups={technologyGroups} />
        </div>
      </div>
    </Section>
  );
}
