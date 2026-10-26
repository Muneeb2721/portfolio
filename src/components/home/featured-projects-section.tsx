import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProjectGrid } from "@/components/shared/project-grid";
import { ActionButton } from "@/components/layout/action-button";
import { getFeaturedProjects } from "@/data/projects";

/** Selected genuine projects pulled from the shared project data. */
export function FeaturedProjectsSection() {
  const featured = getFeaturedProjects();

  return (
    <Section background="muted" spacing="lg">
      <div data-reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="Featured work"
          title="Projects with the full story."
          description="Each case study covers the context, decisions, challenges and honest outcomes — no vanity metrics."
        />
        <ActionButton
          href="/projects"
          variant="text"
          withArrow
          className="group/cta shrink-0"
        >
          View all projects
        </ActionButton>
      </div>

      <ProjectGrid projects={featured} columns={3} revealGroup className="mt-10" />
    </Section>
  );
}
