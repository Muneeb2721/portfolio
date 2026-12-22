import type { Metadata } from "next";
import { PageLayout } from "@/components/layout/page-layout";
import { HomeHero } from "@/components/home/home-hero";
import { WhoIHelp } from "@/components/home/who-i-help";
import { ExpertisePreview } from "@/components/home/expertise-preview";
import { BusinessChallenges } from "@/components/home/business-challenges";
import { WhyWorkWithMe } from "@/components/home/why-work-with-me";
import { ProcessPreview } from "@/components/home/process-preview";
import { ExperiencePreview } from "@/components/home/experience-preview";
import { CTASection } from "@/components/shared/cta-section";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Solo web developer in Lahore building websites for local businesses — restaurants, car wash services, fashion brands and clinics. Website, hosting, domain and WhatsApp ordering in one package.",
  alternates: { canonical: "/" },
};

/**
 * Homepage sequence (Task 37 spec): Hero → Who I Help → What I Do →
 * Business Challenges → Why Work With Me → My Process → [project content
 * if present — none currently] → Contact CTA → Footer (via PageLayout).
 */
export default function HomePage() {
  return (
    <PageLayout>
      <HomeHero />
      <WhoIHelp />
      <ExpertisePreview />
      <BusinessChallenges />
      <WhyWorkWithMe />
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
