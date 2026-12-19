import Image from "next/image";
import { BadgeCheck } from "lucide-react";
import { Container } from "@/components/layout/container";
import { ActionButton } from "@/components/layout/action-button";
import { siteConfig } from "@/data/site";
import { technologyGroups } from "@/data/expertise";

/**
 * Image-led hero with a deep teal-charcoal overlay for guaranteed contrast.
 * Presents the professional identity and the two primary CTAs.
 *
 * Entrance: a restrained load sequence (fade + slight upward move) driven
 * by pure CSS (`.hero-enter` + --reveal-delay), so it plays immediately
 * without waiting for hydration and stays fully visible without JS.
 */
export function HomeHero() {
  const coreTech = technologyGroups[0].items.slice(0, 5);

  return (
    <section className="relative overflow-hidden bg-deep text-deep-foreground">
      {/* Background visual + contrast overlay */}
      <div aria-hidden="true" className="absolute inset-0">
        <Image
          src="/images/hero-bg.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-deep/85 via-deep/70 to-deep" />
        <div className="absolute inset-0 bg-gradient-to-r from-deep/80 via-transparent to-deep/40" />
      </div>

      <Container className="relative flex min-h-[72vh] flex-col justify-center py-20 sm:py-24 lg:py-28">
        <div className="max-w-3xl">
          {siteConfig.availability ? (
            <p className="hero-enter mb-6 inline-flex items-center gap-2.5 rounded-full border border-secondary/40 bg-secondary/10 px-4 py-1.5 text-sm font-medium text-secondary backdrop-blur [--reveal-delay:0ms]">
              <span
                aria-hidden="true"
                className="size-2 rounded-full bg-secondary"
              />
              {siteConfig.availability}
            </p>
          ) : null}

          <p className="hero-enter mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-secondary [--reveal-delay:80ms]">
            {siteConfig.name} · {siteConfig.role}
          </p>

          <h1 className="hero-enter font-display text-4xl font-bold leading-[1.08] tracking-tight text-balance [--reveal-delay:160ms] sm:text-5xl lg:text-6xl">
            I build websites that bring local businesses more orders and
            bookings.
          </h1>

          <p className="hero-enter mt-6 max-w-2xl text-lg leading-relaxed text-deep-muted [--reveal-delay:240ms]">
            I&apos;m a solo web developer in Lahore, so you work directly with
            me — no agency, no middlemen. Your website is built, launched and
            looked after by the same person you talk to from day one.
          </p>

          <p className="hero-enter mt-5 flex items-center gap-2.5 text-sm font-medium text-deep-foreground/90 [--reveal-delay:300ms]">
            <BadgeCheck
              aria-hidden="true"
              className="size-4.5 shrink-0 text-secondary"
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
              className="w-full border-deep-border bg-transparent text-deep-foreground hover:border-secondary/60 hover:bg-white/5 hover:text-white sm:w-auto"
            >
              Let&apos;s Discuss a Project
            </ActionButton>
          </div>

          <div className="hero-enter mt-12 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-deep-muted [--reveal-delay:440ms]">
            <span className="font-medium uppercase tracking-wider text-deep-muted/70">
              Core toolkit
            </span>
            {coreTech.map((tech) => (
              <span key={tech} className="flex items-center gap-5">
                <span aria-hidden="true" className="size-1 rounded-full bg-secondary/70" />
                {tech}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
