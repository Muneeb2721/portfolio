import Image from "next/image";
import { Briefcase, Mail, MapPin } from "lucide-react";
import { Section } from "@/components/layout/section";
import { GradientTitle } from "@/components/shared/gradient-title";
import { siteConfig } from "@/data/site";

/**
 * Two-column introduction: workspace photo on the left, a short first-person
 * story plus quick facts (from the site config) on the right.
 */
export function AboutIntroduction() {
  return (
    <Section spacing="lg">
      <GradientTitle as="h2" text="Introduction" className="sr-only" />

      {/* Coordinated pair entrance: the workstation image appears slightly
          before the biography column. The pair sits above the fold on every
          viewport, so this is a pure-CSS load sequence (same mechanism as the
          hero), continuing the banner's cascade rather than a scroll reveal. */}
      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
        {/* Workspace photo — fixed aspect ratio keeps layout stable even
            before the generated image lands in /public. */}
        <div className="hero-enter relative aspect-[4/3] overflow-hidden rounded-2xl border bg-muted shadow-card [--reveal-delay:320ms]">
          <Image
            src="/images/about-workspace.png"
            alt="Developer workspace at night with code editor glowing teal"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="hero-enter [--reveal-delay:420ms]">
          <div className="flex flex-col gap-4 text-base leading-relaxed text-muted-foreground">
            <p>
              I&apos;m {siteConfig.name}, a {siteConfig.role} focused on
              building full-stack web applications and contributing to product
              development. My experience spans frontend development, backend
              functionality, API integrations, database-driven features and
              deployment workflows.
            </p>
            <p>
              I enjoy turning requirements into practical, maintainable
              features — and working through the whole process, from planning
              and implementation to testing and release. Most of that work has
              been end to end: clarifying requirements, business rules and edge
              cases directly with clients, building the feature, and seeing it
              through staging to production.
            </p>
            <p>
              Day to day I work with React, Next.js and TypeScript on the
              frontend; Node.js and Express with PostgreSQL and MongoDB on the
              backend; Redis and BullMQ for queue-based workflows; and Docker,
              Render and GitHub Actions for deployment. When a project calls
              for it, I integrate external services — from the Amazon Selling
              Partner API to email systems and file storage.
            </p>
            <p>
              This site is an honest record of that work. The projects section
              contains case studies for HL Central, Vantage and SSGMindForge,
              each with an accurate summary of what I contributed — described
              at the level of detail that public presentation allows.
            </p>
          </div>

          <div className="mt-8 rounded-2xl border bg-card p-5 shadow-card">
            <h3 className="text-sm font-semibold text-foreground">
              Quick facts
            </h3>
            <ul className="mt-3 flex flex-col gap-3 text-sm">
              <li className="flex items-center gap-2.5">
                <Briefcase
                  aria-hidden="true"
                  className="size-4 shrink-0 text-brand-deep"
                />
                <span className="font-medium text-foreground">
                  {siteConfig.role}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin
                  aria-hidden="true"
                  className="size-4 shrink-0 text-brand-deep"
                />
                <span className="text-foreground">{siteConfig.location}</span>
              </li>
              {siteConfig.availability ? (
                <li className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="flex size-4 shrink-0 items-center justify-center"
                  >
                    <span className="relative inline-flex size-2 rounded-full bg-success" />
                  </span>
                  <span className="text-foreground">
                    {siteConfig.availability}
                  </span>
                </li>
              ) : null}
              <li className="flex items-center gap-2.5">
                <Mail
                  aria-hidden="true"
                  className="size-4 shrink-0 text-brand-deep"
                />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-medium text-link underline-offset-4 hover:text-link-hover hover:underline"
                >
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}
