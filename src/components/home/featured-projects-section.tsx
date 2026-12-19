import Image from "next/image";
import { createElement } from "react";
import { ArrowRight, Car, Shirt, UtensilsCrossed } from "lucide-react";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProjectCard } from "@/components/shared/project-card";
import { ActionButton } from "@/components/layout/action-button";
import { getProjectsBySlugs } from "@/data/projects";
import { demos, type DemoRecord } from "@/data/demos";

/** Experience projects shown on the homepage (full list lives on /projects). */
const EXPERIENCE_PROJECT_SLUGS = ["hl-central", "ssgmindforge"];

const demoIconMap: Record<DemoRecord["icon"], typeof UtensilsCrossed> = {
  restaurant: UtensilsCrossed,
  carwash: Car,
  fashion: Shirt,
};

function renderDemoIcon(icon: DemoRecord["icon"], className: string) {
  const Icon = demoIconMap[icon];
  return createElement(Icon, { "aria-hidden": true, className });
}

/** One demo build card: preview image, the problem it solves, placeholder link. */
function DemoCard({ demo }: { demo: DemoRecord }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border bg-card shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md focus-within:-translate-y-0.5 focus-within:border-primary/40 focus-within:shadow-md">
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        <Image
          src={demo.image.src}
          alt={demo.image.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04] group-focus-within:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-deep/50 via-transparent to-transparent"
        />
        <span className="absolute left-3 top-3 rounded-full bg-deep/80 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-deep-foreground backdrop-blur dark:bg-deep/90">
          Demo
        </span>
        <span
          aria-hidden="true"
          className="absolute bottom-3 right-3 flex size-9 items-center justify-center rounded-full bg-deep/80 text-secondary backdrop-blur dark:bg-deep/90"
        >
          {renderDemoIcon(demo.icon, "size-4.5")}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
        <h3 className="font-display text-lg font-semibold tracking-tight transition-colors group-hover:text-primary group-focus-within:text-primary">
          {demo.title}
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {demo.line}
        </p>
        <div className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-primary">
          View demo
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform group-hover:translate-x-1 group-focus-within:translate-x-1"
          />
        </div>
      </div>

      {/* Placeholder link — replaced with the real demo URL when it exists. */}
      <a
        href={demo.href}
        title="Placeholder — demo link coming soon"
        className="absolute inset-0 rounded-xl focus-visible:outline-2 focus-visible:outline-ring"
      >
        <span className="sr-only">
          View the {demo.title} (placeholder — demo link coming soon)
        </span>
      </a>
    </article>
  );
}

/**
 * Homepage featured work: three demo builds that show the kind of website a
 * local business can get, followed by real production experience projects
 * (HL Central and SSGMindForge) with full case studies on /projects.
 */
export function FeaturedProjectsSection() {
  const experienceProjects = getProjectsBySlugs(EXPERIENCE_PROJECT_SLUGS);

  return (
    <Section background="muted" spacing="lg">
      <div data-reveal>
        <SectionHeading
          eyebrow="Featured work"
          title="What your website could do."
          description="Demo builds that show the kind of website your business can have — each solves one real problem."
        />
      </div>

      <div
        data-reveal-group
        className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {demos.map((demo) => (
          <DemoCard key={demo.slug} demo={demo} />
        ))}
      </div>

      {/* Experience projects — real production work */}
      <div className="mt-14">
        <div
          data-reveal
          className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            Experience projects — real production work
          </p>
          <ActionButton
            href="/projects"
            variant="text"
            withArrow
            className="group/cta shrink-0"
          >
            See all case studies
          </ActionButton>
        </div>
        <div
          data-reveal-group
          className="mt-6 grid gap-6 sm:grid-cols-2"
        >
          {experienceProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>

    </Section>
  );
}
