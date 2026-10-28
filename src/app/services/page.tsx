import type { Metadata } from "next";
import { PageLayout } from "@/components/layout/page-layout";
import { Section } from "@/components/layout/section";
import { PageBanner } from "@/components/layout/page-banner";
import { SectionHeading } from "@/components/shared/section-heading";
import { ServiceGrid } from "@/components/shared/service-grid";
import { ProcessTimeline } from "@/components/shared/process-timeline";
import { FAQAccordion } from "@/components/shared/faq-accordion";
import { ActionButton } from "@/components/layout/action-button";
import { CTASection } from "@/components/shared/cta-section";
import { getAllServices } from "@/data/services";
import { processStages } from "@/data/process";
import { generalFaqs } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Four service areas: web development, digital marketing, CRM solutions and AI automation — described honestly, scoped precisely and delivered with a transparent 7-stage process.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  const services = getAllServices();

  return (
    <PageLayout>
      {/* ServicesHero */}
      <PageBanner
        accent="emerald"
        image={{
          src: "/images/banners/banner-services.png",
          lightSrc: "/images/banners/banner-services-light.png",
          variant: "background",
        }}
        eyebrow="Services"
        title="What I can do for you."
        description="Four focused service areas. Each one is described the same way: who it's for, what you actually receive, and what I don't claim. Projects show what I've done; this page shows what I offer."
        breadcrumb={[{ label: "Home", href: "/" }]}
        currentPageLabel="Services"
      />

      {/* ServicesOverview */}
      <Section spacing="lg">
        <div
          data-reveal-group
          className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16"
        >
          <SectionHeading
            eyebrow="Overview"
            title="Four areas, one standard."
            description="Whatever the engagement, the standard is identical: precise scoping, iterative delivery, honest communication and a handover you fully own."
          />
          <div className="flex flex-col gap-5 text-base leading-relaxed text-muted-foreground">
            <p>
              Services and projects aren&apos;t the same thing. My{" "}
              <span className="font-medium text-foreground">projects</span>{" "}
              section documents work I have genuinely completed; these{" "}
              <span className="font-medium text-foreground">services</span>{" "}
              describe what I offer. Where a service doesn&apos;t yet have a
              matching case study, I say so plainly rather than inventing
              evidence.
            </p>
            <p>
              Every engagement runs through the same seven-stage process —
              discovery, scope, planning, implementation, review, delivery and
              support — which you can read in full on the{" "}
              <a href="/process" className="font-medium text-primary underline-offset-4 hover:underline">
                process page
              </a>
              .
            </p>
          </div>
        </div>

        <ServiceGrid services={services} columns={3} className="mt-14" revealGroup />
      </Section>

      {/* ServiceProofSection: intentionally omitted — no genuine client
          evidence is available yet, and none is invented for this design. */}

      {/* ServiceProcessPreview — same process data as /process */}
      <Section background="card" spacing="lg">
        <div
          data-reveal
          className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
        >
          <SectionHeading
            eyebrow="Process"
            title="How every service is delivered."
            description="The same seven stages apply whether I'm building an application, configuring a CRM or running an automation pilot."
          />
          <ActionButton
            href="/process"
            variant="text"
            withArrow
            className="group/cta shrink-0"
          >
            Read the full process
          </ActionButton>
        </div>
        <ProcessTimeline
          stages={processStages}
          variant="compact"
          className="mt-10"
          revealGroup
        />
      </Section>

      {/* ServicesFAQ */}
      <Section background="muted" spacing="lg">
        <div data-reveal>
          <SectionHeading
            eyebrow="FAQ"
            title="Common questions about working together."
            description="The questions most people ask before the first call."
          />
        </div>
        <div data-reveal className="mt-10 max-w-3xl">
          <FAQAccordion items={generalFaqs} />
        </div>
      </Section>

      <div data-reveal>
        <CTASection
          title="Not sure which service fits?"
          description="Describe your situation in plain language — I'll tell you honestly which area (if any) matches, and what I'd suggest as a first step."
          primary={{ label: "Ask a question", href: "/contact" }}
          secondary={{ label: "See my projects", href: "/projects" }}
        />
      </div>
    </PageLayout>
  );
}
