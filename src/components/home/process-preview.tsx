import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProcessTimeline } from "@/components/shared/process-timeline";
import { ActionButton } from "@/components/layout/action-button";
import { processStages } from "@/data/process";

/**
 * Summarises the seven-stage workflow using the SAME process data as
 * the /process page (single source of truth in src/data/process.ts).
 */
export function ProcessPreview() {
  return (
    <Section background="card" spacing="lg">
      <div data-reveal>
        <SectionHeading
          align="center"
          eyebrow="How I work"
          title="A clear, repeatable process."
          description="Seven stages from first conversation to ongoing support — so you always know what's happening and what comes next."
        />
      </div>

      {/* The seven step cards reveal in a restrained sequence on viewport entry. */}
      <ProcessTimeline
        stages={processStages}
        variant="compact"
        revealGroup
        className="mt-12"
      />

      <div data-reveal className="mt-10 text-center [--reveal-delay:200ms]">
        <ActionButton href="/process" variant="outline" withArrow className="group/cta">
          Read the full process
        </ActionButton>
      </div>
    </Section>
  );
}
