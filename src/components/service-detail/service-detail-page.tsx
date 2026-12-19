import {
  BadgeCheck,
  PackageCheck,
  Target,
  TriangleAlert,
} from "lucide-react";
import { PageBanner } from "@/components/layout/page-banner";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { TechnologyList } from "@/components/shared/technology-list";
import { FAQAccordion } from "@/components/shared/faq-accordion";
import {
  RelatedContent,
  projectToRelatedItem,
  serviceToRelatedItem,
} from "@/components/shared/related-content";
import { CTASection } from "@/components/shared/cta-section";
import { ActionButton } from "@/components/layout/action-button";
import { getIconElement } from "@/lib/icons";
import { getProjectsBySlugs } from "@/data/projects";
import { getServicesBySlugs } from "@/data/services";
import type { ServiceRecord } from "@/data/types";

/**
 * Reusable, data-driven service detail template. Each section renders only
 * when the service record provides meaningful content for it.
 */
export function ServiceDetailPage({ service }: { service: ServiceRecord }) {
  const relatedProjects = getProjectsBySlugs(service.relatedProjects);
  const relatedServices = getServicesBySlugs(service.relatedServices).filter(
    (candidate) => candidate.slug !== service.slug
  );

  return (
    <>
      {/* ServiceDetailHero */}
      <PageBanner
        accent="emerald"
        eyebrow="Service"
        title={service.title}
        description={service.summary}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
        ]}
        currentPageLabel={service.title}
      >
        <div className="hero-enter flex flex-wrap gap-3 [--reveal-delay:320ms]">
          <ActionButton href="/contact" withArrow className="group/cta">
            Enquire about this service
          </ActionButton>
          {/* Outline pill: .btn-outline auto-adapts (white border/text) inside
              the PageBanner dark band — no manual petrol overrides needed. */}
          <ActionButton href="/projects" variant="outline">
            See related work
          </ActionButton>
        </div>
      </PageBanner>

      {/* ServiceOverview: description + audience + problems */}
      <Section spacing="lg">
        <div
          data-reveal-group
          className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16"
        >
          <div>
            <SectionHeading eyebrow="Overview" title="Who this is for." />
            <div className="mt-6 flex flex-col gap-5 text-base leading-relaxed text-muted-foreground">
              {service.description.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border bg-card p-5 shadow-card">
                <h3 className="flex items-center gap-2 font-display text-base font-semibold tracking-tight">
                  <Target aria-hidden="true" className="size-4.5 text-brand-deep" />
                  A good fit if you&apos;re…
                </h3>
                <ul className="mt-3 flex flex-col gap-2 text-sm text-muted-foreground">
                  {service.audience.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-brand-deep" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border bg-card p-5 shadow-card">
                <h3 className="flex items-center gap-2 font-display text-base font-semibold tracking-tight">
                  <TriangleAlert aria-hidden="true" className="size-4.5 text-brand-deep" />
                  Problems it addresses
                </h3>
                <ul className="mt-3 flex flex-col gap-2 text-sm text-muted-foreground">
                  {service.problems.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-brand-deep" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* ServiceDeliverables */}
          <aside className="h-fit rounded-2xl border bg-card p-6 shadow-card lg:sticky lg:top-24">
            <h3 className="flex items-center gap-2 font-display text-lg font-semibold tracking-tight">
              <PackageCheck aria-hidden="true" className="size-5 text-brand-deep" />
              What you receive
            </h3>
            <ul className="mt-5 flex flex-col gap-3">
              {service.deliverables.map((deliverable) => (
                <li
                  key={deliverable}
                  className="flex items-start gap-2.5 text-sm text-foreground/85"
                >
                  <BadgeCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-deep" />
                  <span>{deliverable}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Section>

      {/* ServiceCapabilities */}
      <Section background="muted" spacing="lg">
        <div data-reveal>
          <SectionHeading
            eyebrow="Capabilities"
            title="What's included."
            description={`Concrete activities covered by the ${service.title.toLowerCase()} service.`}
          />
        </div>
        <div
          data-reveal-group
          className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {service.capabilities.map((capability) => (
            <div
              key={capability.title}
              className="rounded-2xl border bg-card p-5 shadow-card"
            >
              <h3 className="font-display text-base font-semibold tracking-tight">
                {capability.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {capability.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* ServiceTechnologies */}
      <Section spacing="lg">
        <div
          data-reveal-group
          className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16"
        >
          <SectionHeading
            eyebrow="Toolbox"
            title="Technologies & tools."
            description="The tools this service is built on. The specific choice is always agreed during scoping around what you already use."
          />
          <TechnologyList groups={service.technologies} />
        </div>
      </Section>

      {/* ServiceWorkflow */}
      <Section background="card" spacing="lg">
        <div data-reveal>
          <SectionHeading
            eyebrow="Workflow"
            title="How this service runs."
            description="A service-specific view of the same process used across every engagement."
          />
        </div>
        <ol
          data-reveal-group
          className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {service.workflow.map((step, index) => (
            <li
              key={step.title}
              className="relative flex h-full flex-col rounded-2xl border bg-card p-5 shadow-card"
            >
              <span
                aria-hidden="true"
                className="font-display text-2xl font-bold text-muted-foreground/35"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-base font-semibold tracking-tight">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      {/* ServiceFAQs */}
      {service.faqs.length > 0 ? (
        <Section background="muted" spacing="lg">
          <div data-reveal>
            <SectionHeading
              eyebrow="FAQ"
              title={`${service.title} questions.`}
            />
          </div>
          <div data-reveal className="mt-10 max-w-3xl">
            <FAQAccordion items={service.faqs} />
          </div>
        </Section>
      ) : null}

      {/* RelatedProjects — rendered honestly: services without genuine
          project evidence show an explicit note instead of invented work. */}
      <Section spacing="lg">
        <div data-reveal>
          <SectionHeading
            eyebrow="Evidence"
            title="Related projects."
            description="Case studies connected to this service, with honest attribution of my contribution."
          />
        </div>
        <div className="mt-8">
          {relatedProjects.length > 0 ? (
            <RelatedContent
              items={relatedProjects.map(projectToRelatedItem)}
              revealGroup
            />
          ) : (
            <p
              data-reveal
              className="rounded-xl border border-dashed bg-card/50 p-8 text-center text-sm text-muted-foreground"
            >
              No case study is attached to this service yet — I only link work
              that has genuinely been done. The service description above
              reflects what I offer, not claims of past engagements.
            </p>
          )}
        </div>
      </Section>

      {/* RelatedServices */}
      {relatedServices.length > 0 ? (
        <Section background="muted" spacing="md">
          <div data-reveal>
            <SectionHeading eyebrow="Related services" title="Pairs well with." />
          </div>
          <RelatedContent
            items={relatedServices.map(serviceToRelatedItem)}
            className="mt-8"
            revealGroup
          />
        </Section>
      ) : null}

      <div data-reveal>
        <CTASection
          title={`Interested in ${service.title.toLowerCase()}?`}
          description="Send a short description of your situation. You'll get an honest reply about fit, scope and timing — not a sales script."
          primary={{ label: "Start a conversation", href: "/contact" }}
          secondary={{ label: "View all services", href: "/services" }}
        />
      </div>
    </>
  );
}
