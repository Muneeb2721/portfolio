import { cn } from "@/lib/utils";
import { Container } from "@/components/layout/container";
import { ActionButton } from "@/components/layout/action-button";
import { GradientTitle } from "@/components/shared/gradient-title";

export interface CTASectionProps {
  eyebrow?: string;
  title: string;
  /** How many leading title words stay solid white (default 1). */
  solidWords?: number;
  description: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  className?: string;
}

/**
 * Call-to-action band on the shared always-dark surface (#002E47 with the
 * soft #39B4EF radial glow in the top right corner and the 29px dot-grid
 * texture — the same background as the heroes and footer). The band is
 * INSET from the page edges —
 * 32px on mobile (mx-8) and 40px from `sm` up (sm:mx-10), with rounded
 * corners so it reads as a floating dark card — while heroes and the
 * footer stay full-bleed. A deliberate 20–40px strip of page background
 * separates the band from the site footer below (mb-5 sm:mb-10), so the
 * two dark surfaces read as distinct blocks. Headings are white with the
 * split gradient running #39B4EF → #FFFFFF; body text is
 * rgba(255,255,255,0.75).
 */
export function CTASection({
  eyebrow = "Let's work together",
  title,
  solidWords = 1,
  description,
  primary = { label: "Start a Project", href: "/contact" },
  secondary,
  className,
}: CTASectionProps) {
  return (
    <section
      className={cn(
        "surface-dark-band with-dots relative mx-8 mb-5 overflow-hidden rounded-3xl text-petrol-foreground sm:mx-10 sm:mb-10",
        className
      )}
      aria-labelledby="cta-heading"
    >
      {/* Top edge hairline marking the transition from the page content
          above onto the shared dark band. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-petrol-gold/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-28 size-80 rounded-full bg-petrol-accent/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -right-20 size-80 rounded-full bg-petrol-gold/10 blur-3xl"
      />
      <Container className="relative py-16 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-brand">
            {eyebrow}
          </p>
          <GradientTitle
            as="h2"
            id="cta-heading"
            solidWords={solidWords}
            text={title}
            className="font-display text-3xl sm:text-4xl"
          />
          <p className="mt-4 text-base leading-relaxed text-petrol-muted">
            {description}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {primary ? (
              <ActionButton
                href={primary.href}
                size="lg"
                className="group/cta w-full sm:w-auto"
              >
                {primary.label}
              </ActionButton>
            ) : null}
            {secondary ? (
              <ActionButton
                href={secondary.href}
                size="lg"
                variant="outline"
                className="w-full sm:w-auto"
              >
                {secondary.label}
              </ActionButton>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
