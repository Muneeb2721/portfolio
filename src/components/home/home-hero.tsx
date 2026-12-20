import { BadgeCheck } from "lucide-react";
import { Container } from "@/components/layout/container";
import { ActionButton } from "@/components/layout/action-button";
import { GradientTitle } from "@/components/shared/gradient-title";
import { siteConfig } from "@/data/site";
import { technologyGroups } from "@/data/expertise";

/**
 * Hero on the shared always-dark band (#002E47 with the soft #39B4EF
 * radial glow in the top right) — the same surface as every page banner,
 * the footer and the CTA band. Presents the professional identity and
 * the two primary CTAs.
 *
 * Entrance: a restrained load sequence (fade + slight upward move) driven
 * by pure CSS (`.hero-enter` + --reveal-delay), so it plays immediately
 * without waiting for hydration and stays fully visible without JS.
 */
export function HomeHero() {
  const coreTech = technologyGroups[0].items.slice(0, 5);

  return (
    <section className="surface-dark-band with-dots relative overflow-hidden text-petrol-foreground">
      {/* Extra top padding clears the floating pill navbar, which overlaps
          the hero via the header's negative bottom margin. */}
      <Container className="relative flex min-h-[72vh] flex-col justify-center py-24 sm:py-28 lg:py-32">
        <div className="max-w-3xl">
          {siteConfig.availability ? (
            <p className="hero-enter mb-6 inline-flex items-center gap-2.5 rounded-full border border-brand/40 bg-brand/10 px-4 py-1.5 text-sm font-medium text-brand backdrop-blur [--reveal-delay:0ms]">
              <span
                aria-hidden="true"
                className="size-2 rounded-full bg-brand"
              />
              {siteConfig.availability}
            </p>
          ) : null}

          <p className="hero-enter mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-brand [--reveal-delay:80ms]">
            {siteConfig.name} · {siteConfig.role}
          </p>

          <GradientTitle
            as="h1"
            solidWords={3}
            text="I build websites that bring local businesses more orders and bookings."
            className="hero-enter font-display text-4xl font-bold leading-[1.12] [--reveal-delay:160ms] sm:text-5xl lg:text-6xl"
          />

          <p className="hero-enter mt-6 max-w-2xl text-lg leading-relaxed text-petrol-muted [--reveal-delay:240ms]">
            I&apos;m a solo web developer in Lahore, so you work directly with
            me — no agency, no middlemen. Your website is built, launched and
            looked after by the same person you talk to from day one.
          </p>

          <p className="hero-enter mt-5 flex items-center gap-2.5 text-sm font-medium text-petrol-foreground/90 [--reveal-delay:300ms]">
            <BadgeCheck
              aria-hidden="true"
              className="size-4.5 shrink-0 text-brand"
            />
            Associate Web Developer building full-stack products used by US
            companies.
          </p>

          <div className="hero-enter mt-9 flex flex-col gap-3 [--reveal-delay:360ms] sm:flex-row">
            <ActionButton
              href="/projects"
              size="lg"
              withArrow
              className="group/cta w-full hover:shadow-lg hover:shadow-primary/25 sm:w-auto"
            >
              Explore My Work
            </ActionButton>
            <ActionButton
              href="/contact"
              size="lg"
              variant="outline"
              className="w-full sm:w-auto"
            >
              Let&apos;s Discuss a Project
            </ActionButton>
          </div>

          <div className="hero-enter mt-12 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-petrol-muted [--reveal-delay:440ms]">
            <span className="font-medium uppercase tracking-wider text-petrol-muted/70">
              Core toolkit
            </span>
            {coreTech.map((tech) => (
              <span key={tech} className="flex items-center gap-5">
                <span aria-hidden="true" className="size-1 rounded-full bg-brand/70" />
                {tech}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
