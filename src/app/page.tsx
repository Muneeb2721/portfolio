import type { Metadata } from "next";
import { PageLayout } from "@/components/layout/page-layout";
import { HomeHero } from "@/components/home/home-hero";
import { ServicesSection } from "@/components/home/services-section";
import { WhyWorkWithMe } from "@/components/home/why-work-with-me";
import { ExpertisePreview } from "@/components/home/expertise-preview";
import { FeaturedProjectsSection } from "@/components/home/featured-projects-section";
import { ProcessPreview } from "@/components/home/process-preview";
import { ExperiencePreview } from "@/components/home/experience-preview";
import { CTASection } from "@/components/shared/cta-section";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Solo web developer in Lahore building websites for local businesses — restaurants, car wash services, fashion brands and clinics. Website, hosting, domain and WhatsApp ordering in one package.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <PageLayout>
      <HomeHero />
      <ServicesSection />
      <WhyWorkWithMe />
      <FeaturedProjectsSection />
      <ExpertisePreview />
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
