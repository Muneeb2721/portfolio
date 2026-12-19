import { cn } from "@/lib/utils";
import { Container } from "@/components/layout/container";
import { ActionButton } from "@/components/layout/action-button";

export interface CTASectionProps {
  eyebrow?: string;
  title: string;
  description: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  className?: string;
}

/**
 * Call-to-action card on the shared petrol-blue dot-grid surface (the same
 * always-dark background as the heroes and footer). Per the reference
 * layout the card is NOT a full-bleed band: it is inset inside the shared
 * container width with rounded corners, so the page background shows on
 * both sides, and clear breathing room is kept between the card and the
 * full-width footer below. Static petrol tokens keep it readable in both
 * themes.
 */
export function CTASection({
  eyebrow = "Let's work together",
  title,
  description,
  primary = { label: "Start a Project", href: "/contact" },
  secondary,
  className,
}: CTASectionProps) {
  return (
    <section
      className={cn("bg-background", className)}
      aria-labelledby="cta-heading"
    >
      {/* Bottom padding creates the visible page-background gap between the
          card and the footer; the section above already supplies the space
          above the card with its own bottom padding. */}
      <Container className="pb-16 sm:pb-20">
        <div className="surface-petrol-dots relative overflow-hidden rounded-3xl text-petrol-foreground shadow-2xl shadow-black/10 ring-1 ring-petrol-border">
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
          <div className="relative px-6 py-14 sm:px-12 sm:py-16">
            <div className="mx-auto max-w-2xl text-center">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-petrol-gold">
                {eyebrow}
              </p>
              <h2
                id="cta-heading"
                className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl"
              >
                {title}
              </h2>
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
                    className="w-full border-petrol-border bg-transparent text-petrol-foreground hover:border-petrol-gold/60 hover:bg-white/5 hover:text-white sm:w-auto"
                  >
                    {secondary.label}
                  </ActionButton>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
