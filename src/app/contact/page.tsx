import type { Metadata } from "next";
import { PageBanner } from "@/components/layout/page-banner";
import { PageLayout } from "@/components/layout/page-layout";
import { Section } from "@/components/layout/section";
import { ContactInformation } from "@/components/contact/contact-information";
import { NextStepsSection } from "@/components/contact/next-steps-section";
import { CTASection } from "@/components/shared/cta-section";
import { FAQAccordion } from "@/components/shared/faq-accordion";
import { SectionHeading } from "@/components/shared/section-heading";
import { generalFaqs } from "@/data/faqs";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Alex Carter about your web development, CRM, digital marketing or AI automation project. Send a short description of what you need and receive a straight answer about fit, scope and timing.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <PageLayout>
      {/* 1. Page banner */}
      <PageBanner
        accent="rose"
        image={{ src: "/images/banners/banner-contact.png" }}
        eyebrow="Contact"
        title="Let's Talk About Your Project."
        description="Tell me a little about what you need and I'll come back with a straight answer about fit, scope and timing — no guarantees, no sales pitch."
        breadcrumb={[{ label: "Home", href: "/" }]}
        currentPageLabel="Contact"
      />

      {/* 2 + 3. Contact details and the form */}
      <ContactInformation />

      {/* 4. What happens next */}
      <NextStepsSection />

      {/* 5. FAQ */}
      <Section spacing="lg" id="faq">
        <div data-reveal>
          <SectionHeading
            eyebrow="FAQ"
            title="Common questions."
            description="Quick answers about working together. If your question isn't covered here, just send me a message."
          />
        </div>
        <div data-reveal className="mt-8">
          <FAQAccordion items={generalFaqs} />
        </div>
      </Section>

      {/* 6. Direct email CTA */}
      <div data-reveal>
        <CTASection
          title="Prefer email?"
          description="Skip the form and write to me directly — I read every message myself."
          primary={{
            label: `Email ${siteConfig.email}`,
            href: `mailto:${siteConfig.email}`,
          }}
        />
      </div>
    </PageLayout>
  );
}
