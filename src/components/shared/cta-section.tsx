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
 * Call-to-action band on the shared petrol-blue dot-grid surface (the same
 * always-dark background as the heroes and footer). The band is FULL WIDTH
 * on both sides — it spans the entire viewport edge to edge with no rounded
 * card inset. A deliberate 20–40px strip of page background separates the
 * band from the site footer below (mb-5 sm:mb-10), so the two dark surfaces
 * read as distinct blocks instead of one continuous band. Static petrol
 * tokens keep it readable in both themes.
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
      className={cn(
        "surface-petrol-dots relative mb-5 overflow-hidden text-petrol-foreground sm:mb-10",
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
      </Container>
    </section>
  );
}
