import type { Metadata } from "next";
import { PageLayout } from "@/components/layout/page-layout";
import { ProjectsHero } from "@/components/projects/projects-hero";
import { ProjectsDirectory } from "@/components/projects/projects-directory";
import {
  getAllProjects,
  getAllProjectTechnologies,
  getFeaturedProjects,
  getProjectCategories,
} from "@/data/projects";
import { ProjectGrid } from "@/components/shared/project-grid";
import { SectionHeading } from "@/components/shared/section-heading";
import { Section } from "@/components/layout/section";
import { CTASection } from "@/components/shared/cta-section";

export const metadata: Metadata = {
  title: "Projects & Case Studies",
  description:
    "Software engineering case studies with full technical breakdowns: web applications, a CRM prototype, an AI support assistant and more — with honest attribution and verified outcomes.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const projects = getAllProjects();
  const featured = getFeaturedProjects();
  const categories = getProjectCategories();
  const technologies = getAllProjectTechnologies();

  return (
    <PageLayout>
      <ProjectsHero />

      <Section spacing="lg">
        <SectionHeading
          eyebrow="Highlighted"
          title="Featured case studies."
          description="The three builds that best show how I work end-to-end."
        />
        <ProjectGrid projects={featured} columns={3} className="mt-10" />
      </Section>

      <Section background="muted" spacing="lg">
        <SectionHeading
          eyebrow="Directory"
          title="All projects."
          description="Filter by category or technology. Every listing links to a complete case study."
        />
        <div className="mt-10">
          <ProjectsDirectory
            projects={projects}
            categories={categories}
            technologies={technologies}
          />
        </div>
      </Section>

      <CTASection
        title="Something here look relevant?"
        description="If any of these projects resembles what you need, I'd be happy to talk about how the same thinking applies to your situation."
        primary={{ label: "Discuss your project", href: "/contact" }}
        secondary={{ label: "Explore services", href: "/services" }}
      />
    </PageLayout>
  );
}
