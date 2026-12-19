import type { Metadata } from "next";
import { Bot } from "lucide-react";
import { PageLayout } from "@/components/layout/page-layout";
import { Section } from "@/components/layout/section";
import { PageBanner } from "@/components/layout/page-banner";
import { SectionHeading } from "@/components/shared/section-heading";
import { WebsitePackagePanel } from "@/components/shared/website-package-panel";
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
    "A complete Website Package for local businesses in Lahore — the website, 1 year of hosting, domain setup, WhatsApp ordering or booking and 3 months of free changes. Restaurants, car wash services, fashion brands and clinics, plus an optional AI automation add-on.",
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
          lightSrc: "/images/banners/banner-services-light.png",
          variant: "background",
        }}
        eyebrow="Services"
        title="What I can do for you."
        description="One Website Package for local businesses in Lahore — everything included, nothing hidden. Plus a small optional AI add-on for businesses that answer the same questions all day."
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
            title="One package. One person."
            description="A complete website for your business, delivered by one developer you deal with directly — no agency layers, no middlemen."
          />
          <div className="flex flex-col gap-5 text-base leading-relaxed text-muted-foreground">
            <p>
              The Website Package covers everything a local business needs to
              be online and taking orders or bookings: the website itself, a
              year of hosting, your domain setup, WhatsApp ordering or booking
              built in, and 3 months of free changes after launch.
            </p>
            <p>
              You won&apos;t find prices on this page — they depend on what
              your business actually needs. After a short free chat you get
              one clear, fixed quote in writing, and that&apos;s what you pay.
            </p>
          </div>
        </div>
      </Section>

      {/* The Website Package — the lead offer */}
      <Section background="muted" spacing="lg">
        <div data-reveal>
          <SectionHeading
            eyebrow="The offer"
            title="The Website Package."
            description="Built for restaurants, car wash services, fashion brands and clinics — and any local business that needs to be online properly."
          />
        </div>
        <div data-reveal-group className="mt-10">
          <WebsitePackagePanel />
        </div>
      </Section>

      {/* AI Automation — small optional add-on */}
      <Section spacing="lg">
        <div data-reveal>
          <SectionHeading
            eyebrow="Add-on"
            title="Optional: a small AI automation."
            description="For businesses that answer the same questions all day — not a standalone service."
          />
        </div>
        <div
          data-reveal
          className="mt-8 rounded-xl border bg-card p-6 shadow-sm sm:p-8"
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
            <span
              aria-hidden="true"
              className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground"
            >
              <Bot className="size-5" />
            </span>
            <div className="flex-1">
              <h3 className="font-display text-lg font-semibold tracking-tight">
                AI Automation add-on
              </h3>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                A small add-on to the Website Package: a chatbot that answers
                your customers&apos; common questions — hours, location,
                prices, availability — automatically, using only the
                information you give it. When it&apos;s unsure, it says so and
                hands the conversation over to you.
              </p>
              <ActionButton
                href="/services/ai-automation"
                variant="text"
                withArrow
                className="group/cta mt-4"
              >
                View the add-on details
              </ActionButton>
            </div>
          </div>
        </div>
      </Section>

      {/* ServiceProcessPreview — same process data as /process */}
      <Section background="card" spacing="lg">
        <div
          data-reveal
          className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
        >
          <SectionHeading
            eyebrow="Process"
            title="How every project is delivered."
            description="The same seven stages apply whether I'm building your website, adding the WhatsApp flow or setting up the automation add-on."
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
