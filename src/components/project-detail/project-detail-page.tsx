import Image from "next/image";
import {
  AlertTriangle,
  Calendar,
  Check,
  Cog,
  Layers,
  Lightbulb,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { PageBanner } from "@/components/layout/page-banner";
import { Section } from "@/components/layout/section";
import {
  ScreenshotGallery,
  ScreenshotHero,
} from "@/components/project-detail/screenshot-showcase";
import { SectionHeading } from "@/components/shared/section-heading";
import { SampleBadge } from "@/components/shared/sample-badge";
import { TechnologyBadge } from "@/components/shared/technology-badge";
import {
  RelatedContent,
  projectToRelatedItem,
  serviceToRelatedItem,
} from "@/components/shared/related-content";
import { CTASection } from "@/components/shared/cta-section";
import { projectKindLabels } from "@/data/projects";
import { getProjectsBySlugs } from "@/data/projects";
import { getServicesBySlugs } from "@/data/services";
import type { ProjectRecord } from "@/data/types";

/**
 * Reusable, data-driven project case-study template. Sections render only
 * when meaningful information exists for them; attribution (kind/status)
 * is always shown so nothing is overstated.
 */
export function ProjectDetailPage({ project }: { project: ProjectRecord }) {
  const relatedProjects = getProjectsBySlugs(project.relatedProjects).filter(
    (candidate) => candidate.slug !== project.slug
  );
  const relatedServices = getServicesBySlugs(project.serviceSlugs);
  const heroImage = project.images[0];
  const galleryImages = project.images.slice(1);
  const isScreenshotShowcase = heroImage?.variant === "screenshot";

  return (
    <>
      <PageBanner
        accent="amber"
        eyebrow={projectKindLabels[project.kind]}
        title={project.title}
        description={project.description}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Projects", href: "/projects" },
        ]}
        currentPageLabel={project.title}
      >
        {/* Meta chips: rendered inside the PageBanner dark band, where the
            petrol-* dark-band tokens are valid. */}
        <div
          className="hero-enter flex flex-wrap items-center gap-2 text-sm [--reveal-delay:320ms]"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-petrol-border/80 bg-white/5 px-3 py-1.5 text-petrol-muted">
            <Calendar aria-hidden="true" className="size-3.5 text-petrol-accent" />
            {project.period}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-petrol-border/80 bg-white/5 px-3 py-1.5 text-petrol-muted">
            <Layers aria-hidden="true" className="size-3.5 text-petrol-accent" />
            {project.projectType}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-petrol-border/80 bg-white/5 px-3 py-1.5 font-medium text-petrol-foreground">
            <ShieldCheck aria-hidden="true" className="size-3.5 text-petrol-accent" />
            {project.status}
          </span>
          {project.isSample ? (
            <SampleBadge onDark className="px-3 py-1.5" />
          ) : null}
        </div>
      </PageBanner>

      {/* Hero visual — brief load entrance continuing the banner cascade.
          Screenshot projects get a clickable, lightbox-backed hero frame. */}
      {isScreenshotShowcase ? (
        <ScreenshotHero images={project.images} note={project.screenshotNote} />
      ) : heroImage ? (
        <Section spacing="sm">
          <figure className="hero-enter overflow-hidden rounded-2xl border shadow-card [--reveal-delay:320ms]">
            <div className="relative aspect-[21/9] bg-muted">
              <Image
                src={heroImage.src}
                alt={heroImage.alt}
                fill
                priority
                sizes="(max-width: 1152px) 100vw, 1152px"
                className="object-cover"
              />
            </div>
            <figcaption className="border-t bg-card px-4 py-3 text-xs text-muted-foreground">
              {heroImage.alt}
              {project.isSample
                ? " (illustrative visual for a sample case study)"
                : ""}
            </figcaption>
          </figure>
        </Section>
      ) : null}

      {/* Overview + context + objectives */}
      <Section spacing="md">
        <div
          data-reveal-group
          className="grid gap-10 lg:grid-cols-[1.5fr_1fr]"
        >
          <div>
            <SectionHeading
              eyebrow="Overview"
              title="What this project is."
            />
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              {project.overview}
            </p>
            <h3 className="mt-8 font-display text-lg font-semibold tracking-tight">
              The context
            </h3>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              {project.context}
            </p>
          </div>

          <aside className="h-fit rounded-2xl border bg-card p-6 shadow-card lg:sticky lg:top-24">
            <h3 className="font-display text-lg font-semibold tracking-tight">
              Objectives
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              {project.objectives.map((objective) => (
                <li key={objective} className="flex items-start gap-2.5 text-sm text-foreground/85">
                  <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-deep" />
                  <span>{objective}</span>
                </li>
              ))}
            </ul>

            <h3 className="mt-8 font-display text-lg font-semibold tracking-tight">
              Technologies used
            </h3>
            {project.techGroups ? (
              <div className="mt-4 flex flex-col gap-4">
                {project.techGroups.map((group) => (
                  <div key={group.group}>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      {group.group}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {group.items.map((tech) => (
                        <TechnologyBadge key={tech} label={tech} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <TechnologyBadge key={tech} label={tech} />
                ))}
              </div>
            )}
          </aside>
        </div>
      </Section>

      {/* Solution + features */}
      <Section background="muted" spacing="md">
        <div data-reveal>
          <SectionHeading
            eyebrow="The solution"
            title="How it was built."
            description={project.solution}
          />
        </div>
        <div
          data-reveal-group
          className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {project.features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border bg-card p-5 shadow-card"
            >
              <Lightbulb aria-hidden="true" className="size-5 text-brand-deep" />
              <h3 className="mt-3 font-display text-base font-semibold tracking-tight">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Contribution */}
      <Section spacing="md">
        <div
          data-reveal-group
          className="grid gap-10 lg:grid-cols-[1fr_1.5fr]"
        >
          <div>
            <SectionHeading
              eyebrow="Attribution"
              title="My role & contribution."
            />
            <div className="mt-6 rounded-xl border bg-card p-5 text-sm">
              <p className="flex items-start gap-2.5 font-medium">
                <UserRound aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand-deep" />
                {project.role}
              </p>
              <p className="mt-3 text-muted-foreground">
                Status: {project.status}. Team outcomes are never presented as
                individual work — contribution below is what I personally did.
              </p>
            </div>
          </div>
          <ul className="flex flex-col gap-3">
            {project.contribution.map((item, index) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-2xl border bg-card p-4 text-sm text-foreground/85 shadow-card"
              >
                <span
                  aria-hidden="true"
                  className="flex size-6 shrink-0 items-center justify-center rounded-md bg-accent font-display text-xs font-bold text-accent-foreground"
                >
                  {index + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Technical architecture */}
      {project.architecture ? (
        <Section background="card" spacing="md">
          <div data-reveal>
            <SectionHeading
              eyebrow="Architecture"
              title="Technical decisions."
              description={project.architecture.summary}
            />
          </div>
          <div
            data-reveal-group
            className="mt-10 grid gap-4 md:grid-cols-3"
          >
            {project.architecture.decisions.map((decision) => (
              <div
                key={decision.title}
                className="rounded-2xl border bg-card p-5 shadow-card"
              >
                <Cog aria-hidden="true" className="size-5 text-brand-deep" />
                <h3 className="mt-3 font-display text-base font-semibold tracking-tight">
                  {decision.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {decision.detail}
                </p>
              </div>
            ))}
          </div>
        </Section>
      ) : null}

      {/* Challenges & solutions */}
      {project.challenges && project.challenges.length > 0 ? (
        <Section background="muted" spacing="md">
          <div data-reveal>
            <SectionHeading
              eyebrow="The hard parts"
              title="Challenges & how they were solved."
            />
          </div>
          <div className="mt-10 flex flex-col gap-4">
            {project.challenges.map((entry) => (
              <div
                key={entry.challenge}
                data-reveal
                className="grid gap-4 rounded-2xl border bg-card p-6 shadow-card md:grid-cols-2"
              >
                <div>
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-warning">
                    <AlertTriangle aria-hidden="true" className="size-3.5" />
                    Challenge
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/85">
                    {entry.challenge}
                  </p>
                </div>
                <div>
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent-foreground">
                    <Check aria-hidden="true" className="size-3.5" />
                    Resolution
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/85">
                    {entry.resolution}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Section>
      ) : null}

      {/* Gallery (additional images beyond the hero) — screenshot projects
          use the dedicated screenshot gallery with full-size inspection. */}
      {isScreenshotShowcase ? (
        <ScreenshotGallery
          images={project.images}
          note={project.screenshotNote}
        />
      ) : galleryImages.length > 0 ? (
        <Section spacing="md">
          <div data-reveal>
            <SectionHeading eyebrow="Gallery" title="Project gallery." />
          </div>
          <div
            data-reveal-group
            className="mt-10 grid gap-6 sm:grid-cols-2"
          >
            {galleryImages.map((image) => (
              <figure
                key={image.src}
                className="overflow-hidden rounded-2xl border shadow-card"
              >
                <div className="relative aspect-[16/10] bg-muted">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="border-t bg-card px-4 py-3 text-xs text-muted-foreground">
                  {image.alt}
                </figcaption>
              </figure>
            ))}
          </div>
        </Section>
      ) : null}

      {/* Outcomes */}
      <Section spacing="md">
        <div data-reveal>
          <SectionHeading
            eyebrow="Results"
            title="Verified outcomes."
            description="Only outcomes that can be verified within the scope of this project are listed — no invented business metrics."
          />
        </div>
        <ul
          data-reveal-group
          className="mt-8 grid gap-3 sm:grid-cols-1 md:grid-cols-3"
        >
          {project.outcomes.map((outcome) => (
            <li
              key={outcome}
              className="flex items-start gap-3 rounded-2xl border bg-card p-5 text-sm text-foreground/85 shadow-card"
            >
              <ShieldCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-brand-deep" />
              <span>{outcome}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* Related services + projects */}
      {relatedServices.length > 0 ? (
        <Section background="muted" spacing="md">
          <div data-reveal>
            <SectionHeading eyebrow="Related services" title="Services that cover this kind of work." />
          </div>
          <RelatedContent
            items={relatedServices.map(serviceToRelatedItem)}
            className="mt-8"
            revealGroup
          />
        </Section>
      ) : null}

      {relatedProjects.length > 0 ? (
        <Section spacing="md">
          <div data-reveal>
            <SectionHeading eyebrow="Related projects" title="Other case studies." />
          </div>
          <RelatedContent
            items={relatedProjects.map(projectToRelatedItem)}
            className="mt-8"
            revealGroup
          />
        </Section>
      ) : null}

      <div data-reveal>
        <CTASection
          title="Need something similar?"
          description="If this project resembles what you have in mind, let's talk about how the same approach would apply to your requirements."
          primary={{ label: "Discuss your project", href: "/contact" }}
          secondary={{ label: "Explore services", href: "/services" }}
        />
      </div>
    </>
  );
}
