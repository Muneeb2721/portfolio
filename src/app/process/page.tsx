import type { Metadata } from "next";
import {
  CalendarCheck,
  Handshake,
  Mail,
  MessagesSquare,
  RefreshCw,
  Rocket,
  Wallet,
} from "lucide-react";
import { PageLayout } from "@/components/layout/page-layout";
import { Section } from "@/components/layout/section";
import { PageBanner } from "@/components/layout/page-banner";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProcessTimeline } from "@/components/shared/process-timeline";
import { ActionButton } from "@/components/layout/action-button";
import { CTASection } from "@/components/shared/cta-section";
import { processStages } from "@/data/process";

export const metadata: Metadata = {
  title: "Working Process",
  description:
    "My seven-stage working process: discovery, requirements, planning, implementation, review, delivery and support — plus how collaboration, communication and handover actually work.",
  alternates: { canonical: "/process" },
};

const collaborationPoints = [
  {
    icon: MessagesSquare,
    title: "A communication rhythm we agree on",
    description:
      "Together we pick the cadence and channel that suit you — a short weekly update, a standing call, or asynchronous notes in a shared doc. You'll never wonder what's happening.",
  },
  {
    icon: RefreshCw,
    title: "Feedback is part of the plan",
    description:
      "Reviews are scheduled, not squeezed in. Feedback is consolidated into a prioritised list so revisions are deliberate rather than endless.",
  },
  {
    icon: Handshake,
    title: "One point of contact",
    description:
      "You talk to the person doing the work. Questions get answered by someone who actually knows the codebase and the decisions behind it.",
  },
  {
    icon: CalendarCheck,
    title: "Progress you can see",
    description:
      "For builds, you get working previews at each milestone — real software to react to, not status reports to decode.",
  },
];

const deliveryPoints = [
  {
    icon: Rocket,
    title: "Deployment on your accounts",
    description:
      "Where applicable, work is deployed to hosting you own (e.g. Vercel), with domains, repositories and data in your name from day one. No lock-in, no hostage situations.",
  },
  {
    icon: Wallet,
    title: "Fixed quotes against agreed scope",
    description:
      "After scoping you receive a fixed quote for the agreed scope. Changes are discussed openly — new work is quoted before it starts, never silently billed.",
  },
  {
    icon: Mail,
    title: "Documentation & walkthrough",
    description:
      "Handover includes setup documentation, content guidance where relevant, and a live walkthrough so you're confident using what was built.",
  },
  {
    icon: RefreshCw,
    title: "Support that's written down",
    description:
      "An agreed support window is included with every project. Anything beyond it — maintenance, monitoring, improvements — is scoped as its own agreement.",
  },
];

export default function ProcessPage() {
  return (
    <PageLayout>
      {/* ProcessHero */}
      <PageBanner
        accent="violet"
        image={{ src: "/images/banners/banner-process.png" }}
        eyebrow="Process"
        title="A process you can hold me to."
        description="Seven stages from first conversation to ongoing support. It's deliberately boring in the best way: nothing depends on heroics, and you always know what happens next."
        breadcrumb={[{ label: "Home", href: "/" }]}
        currentPageLabel="Process"
      />

      {/* ProcessOverview */}
      <Section spacing="lg">
        <div
          data-reveal-group
          className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16"
        >
          <SectionHeading
            eyebrow="Overview"
            title="Predictable beats heroic."
            description="Good projects rarely fail from lack of talent — they fail from unclear scope, silent progress and surprise invoices. This process removes those failure modes."
          />
          <div className="flex flex-col gap-5 text-base leading-relaxed text-muted-foreground">
            <p>
              Every engagement — whether it&apos;s a web application, a CRM
              setup, a marketing plan or an automation pilot — moves through
              the same seven stages below. The depth of each stage flexes with
              the project size: a landing page compresses the first three into
              one call; a full application gives each stage its own space.
            </p>
            <p>
              Two things never flex: the scope is written down before work
              starts, and the timeline I give you is one I actually believe.
              Service-specific adaptations — like the monthly rhythm for
              ongoing marketing — are agreed up front.
            </p>
          </div>
        </div>
      </Section>

      {/* ProcessDetails — full seven-stage timeline */}
      <Section background="muted" spacing="lg">
        <div data-reveal>
          <SectionHeading
            align="center"
            eyebrow="The seven stages"
            title="From first call to ongoing support."
            description="Each stage lists what happens and what you receive from it."
          />
        </div>
        <div className="mx-auto mt-12 max-w-4xl">
          <ProcessTimeline stages={processStages} variant="detailed" />
        </div>
      </Section>

      {/* ClientCollaboration */}
      <Section spacing="lg">
        <div data-reveal>
          <SectionHeading
            eyebrow="Collaboration"
            title="What working together looks like."
            description="The practical habits that keep projects smooth — agreed up front, not discovered halfway."
          />
        </div>
        <div
          data-reveal-group
          className="mt-10 grid gap-4 sm:grid-cols-2"
        >
          {collaborationPoints.map((point) => (
            <div
              key={point.title}
              className="rounded-xl border bg-card p-6 shadow-sm"
            >
              <span className="flex size-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                <point.icon aria-hidden="true" className="size-5" />
              </span>
              <h3 className="mt-4 font-display text-base font-semibold tracking-tight">
                {point.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* DeliveryAndSupport */}
      <Section background="card" spacing="lg">
        <div data-reveal>
          <SectionHeading
            eyebrow="Delivery & support"
            title="How projects end well."
            description="Launch day should be a formality. Here's what the final stage and the support afterwards include."
          />
        </div>
        <div
          data-reveal-group
          className="mt-10 grid gap-4 sm:grid-cols-2"
        >
          {deliveryPoints.map((point) => (
            <div
              key={point.title}
              className="rounded-xl border bg-card p-6 shadow-sm"
            >
              <span className="flex size-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                <point.icon aria-hidden="true" className="size-5" />
              </span>
              <h3 className="mt-4 font-display text-base font-semibold tracking-tight">
                {point.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {point.description}
              </p>
            </div>
          ))}
        </div>

        <div data-reveal className="mt-10 rounded-xl border border-primary/30 bg-accent/40 p-6 sm:p-8">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-display text-lg font-semibold tracking-tight">
                Ready to start at stage one?
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                The discovery call is free and carries no obligation — worst
                case, you leave with clearer requirements.
              </p>
            </div>
            <ActionButton href="/contact" withArrow className="group/cta shrink-0">
              Book a discovery call
            </ActionButton>
          </div>
        </div>
      </Section>

      <div data-reveal>
        <CTASection
          title="Questions about the process?"
          description="If you want to know how this process would apply to your specific project, ask — I'll map it out for your situation before any commitment."
          primary={{ label: "Get in touch", href: "/contact" }}
          secondary={{ label: "See the services", href: "/services" }}
        />
      </div>
    </PageLayout>
  );
}
