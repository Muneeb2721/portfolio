import type { Metadata } from "next";
import { PageBanner } from "@/components/layout/page-banner";
import { PageLayout } from "@/components/layout/page-layout";
import { CTASection } from "@/components/shared/cta-section";
import { RevealController } from "@/components/motion/reveal-controller";
import { AboutIntroduction } from "@/components/about/about-introduction";
import { CareerJourney } from "@/components/about/career-journey";
import { ExperienceTimeline } from "@/components/about/experience-timeline";
import { ExpertiseOverview } from "@/components/about/expertise-overview";
import { DevelopmentPhilosophy } from "@/components/about/development-philosophy";
import { ProfessionalStrengths } from "@/components/about/professional-strengths";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Alex Carter — software engineer and full-stack web developer working with Next.js, TypeScript and modern web tooling. Read about the career journey, experience timeline, technical expertise and the working principles behind every project.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <PageLayout>
      {/* One-shot scroll reveal driver for the About page entrance system. */}
      <RevealController />
      <PageBanner
        eyebrow="About me"
        title="Engineer behind the code."
        description="A software engineer and web developer building modern web applications — with a working style built on honest scoping, maintainable code and clear communication."
        breadcrumb={[{ label: "Home", href: "/" }]}
        currentPageLabel="About"
        variant="tinted"
      />

      <AboutIntroduction />
      <CareerJourney />
      <ExperienceTimeline />
      <ExpertiseOverview />
      <DevelopmentPhilosophy />
      <ProfessionalStrengths />

      <div data-reveal>
        <CTASection
          title="Want the full story?"
          description="Explore my projects and services, or get in touch to discuss what you need."
          primary={{ label: "View my work", href: "/projects" }}
          secondary={{ label: "Get in touch", href: "/contact" }}
        />
      </div>
    </PageLayout>
  );
}
