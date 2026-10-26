import Image from "next/image";
import { Container } from "@/components/layout/container";
import { ActionButton } from "@/components/layout/action-button";
import { siteConfig } from "@/data/site";
import { technologyGroups } from "@/data/expertise";

/**
 * Image-led hero with a Midnight Navy overlay for guaranteed contrast.
 * Presents the professional identity and the two primary CTAs.
 */
export function HomeHero() {
  const coreTech = technologyGroups[0].items.slice(0, 5);

  return (
    <section className="relative overflow-hidden bg-navy text-slate-100">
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
        <div className="absolute inset-0 bg-gradient-to-b from-navy/85 via-navy/70 to-navy" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/80 via-transparent to-navy/40" />
      </div>

      <Container className="relative flex min-h-[72vh] flex-col justify-center py-20 sm:py-24 lg:py-28">
        <div className="max-w-3xl animate-fade-up">
          {siteConfig.availability ? (
            <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-teal-500/30 bg-teal-500/10 px-4 py-1.5 text-sm font-medium text-teal-300 backdrop-blur">
              <span aria-hidden="true" className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-teal-400" />
              </span>
              {siteConfig.availability}
            </p>
          ) : null}

          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-teal-400">
            {siteConfig.name} · {siteConfig.role}
          </p>

          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Building modern web applications that move businesses forward.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
            I&apos;m a software developer focused on modern web applications and
            practical digital solutions — from fast, responsive websites to CRM
            setups and grounded AI automation that removes real, repetitive work.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ActionButton
              href="/projects"
              size="lg"
              withArrow
              className="group/cta w-full sm:w-auto"
            >
              Explore My Work
            </ActionButton>
            <ActionButton
              href="/contact"
              size="lg"
              className="w-full border-slate-600 bg-transparent text-slate-100 hover:border-teal-500/60 hover:bg-white/5 hover:text-white sm:w-auto"
            >
              Let&apos;s Discuss a Project
            </ActionButton>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-400">
            <span className="font-medium uppercase tracking-wider text-slate-500">
              Core toolkit
            </span>
            {coreTech.map((tech) => (
              <span key={tech} className="flex items-center gap-5">
                <span aria-hidden="true" className="size-1 rounded-full bg-teal-500/70" />
                {tech}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
