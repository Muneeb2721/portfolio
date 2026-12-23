import type { Metadata } from "next";
import { PageLayout } from "@/components/layout/page-layout";
import { Section } from "@/components/layout/section";
import { PageBanner } from "@/components/layout/page-banner";
import { SectionHeading } from "@/components/shared/section-heading";
import { OurServices } from "@/components/shared/our-services";
import { ProcessTimeline } from "@/components/shared/process-timeline";
import { FAQAccordion } from "@/components/shared/faq-accordion";
import { ActionButton } from "@/components/layout/action-button";
import { CTASection } from "@/components/shared/cta-section";
import { processStages } from "@/data/process";
import { generalFaqs } from "@/data/faqs";
import { whatsapp } from "@/data/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Five services for businesses: web development, custom software development, CRM development, digital marketing and AI automation — delivered by one developer you deal with directly.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <PageLayout>
      {/* ServicesHero */}
      <PageBanner
        accent="emerald"
        image={{
          src: "/images/banners/banner-services.png",
          variant: "background",
        }}
        eyebrow="Services"
        title="What I can do for you."
        description="Five services delivered by one developer you deal with directly — from your first website to custom software, CRM, digital marketing and practical AI automation."
        breadcrumb={[{ label: "Home", href: "/" }]}
        currentPageLabel="Services"
        className="py-3"
      />

      {/* OurServices — five service cards, reference-style grid */}
      <OurServices />

      {/* ServiceProcessPreview — same process data as /process */}
      <Section background="card" spacing="lg">
        <div
          data-reveal
          className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
        >
          <SectionHeading
            eyebrow="Process"
            title="How every project is delivered."
            description="The same seven stages apply to every engagement — from a first website to a custom platform or an automation."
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
          title="Not sure what you need?"
          description="Message me on WhatsApp or send the form — I'll tell you honestly what fits, what it takes and when it could start."
          primary={{ label: "WhatsApp Me", href: whatsapp.href }}
          secondary={{ label: "Use the contact form", href: "/contact" }}
        />
      </div>
    </PageLayout>
  );
}
