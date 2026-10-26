import type { Metadata } from "next";
import { PageLayout } from "@/components/layout/page-layout";
import { HomeHero } from "@/components/home/home-hero";
import { ExpertisePreview } from "@/components/home/expertise-preview";
import { FeaturedProjectsSection } from "@/components/home/featured-projects-section";
import { ServicesPreview } from "@/components/home/services-preview";
import { ProcessPreview } from "@/components/home/process-preview";
import { ExperiencePreview } from "@/components/home/experience-preview";
import { CTASection } from "@/components/shared/cta-section";
import { RevealController } from "@/components/motion/reveal-controller";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Software engineer and web developer building modern web applications, CRM solutions and AI automation. Explore case studies, services and a transparent 7-stage process.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <PageLayout>
      {/* One-shot scroll reveal driver for the homepage entrance system. */}
      <RevealController />
      <HomeHero />
      <ExpertisePreview />
      <FeaturedProjectsSection />
      <ServicesPreview />
      <ProcessPreview />
      <ExperiencePreview />
      <div data-reveal>
        <CTASection
          eyebrow="Let's work together"
          title="Have a project in mind?"
          description="Tell me what you're trying to achieve — I'll reply with an honest assessment of how I can help, what it would take and when it could start."
          primary={{ label: "Start a Project", href: "/contact" }}
          secondary={{ label: "Browse services", href: "/services" }}
        />
      </div>
    </PageLayout>
  );
}
