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
    "Software engineering case studies: HL Central (internal task-management platform with Amazon Exclusives monitoring), Vantage (internal real-estate acquisitions platform for a US real-estate company) and SSGMindForge (agency website) — each with an accurate summary of my contribution.",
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
        <div data-reveal>
          <SectionHeading
            eyebrow="Highlighted"
            title="Featured case studies."
            description="The three builds that best show how I work end-to-end."
          />
        </div>
        <ProjectGrid projects={featured} columns={3} className="mt-10" revealGroup />
      </Section>

      <Section background="muted" spacing="lg">
        <div data-reveal>
          <SectionHeading
            eyebrow="Directory"
            title="All projects."
            description="Filter by category or technology. Every listing links to a complete case study."
          />
        </div>
        <div className="mt-10" data-reveal>
          <ProjectsDirectory
            projects={projects}
            categories={categories}
            technologies={technologies}
          />
        </div>
      </Section>

      <div data-reveal>
        <CTASection
          title="Something here look relevant?"
          description="If any of these projects resembles what you need, I'd be happy to talk about how the same thinking applies to your situation."
          primary={{ label: "Discuss your project", href: "/contact" }}
          secondary={{ label: "Explore services", href: "/services" }}
        />
      </div>
    </PageLayout>
  );
}
