import { cn } from "@/lib/utils";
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
 * Full-width call-to-action band on the shared petrol-blue dot-grid
 * surface (the same always-dark background as the heroes and footer).
 * Static petrol tokens keep it readable in both themes.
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
        "surface-petrol-dots relative overflow-hidden text-petrol-foreground",
        className
      )}
      aria-labelledby="cta-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-petrol-gold/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-40 size-[28rem] rounded-full bg-petrol-accent/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -right-24 size-[26rem] rounded-full bg-petrol-gold/10 blur-3xl"
      />
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-petrol-gold">
            {eyebrow}
          </p>
          <h2 id="cta-heading" className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-petrol-muted">
            {description}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {primary ? (
              <ActionButton href={primary.href} size="lg" className="group/cta w-full sm:w-auto">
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
    </section>
  );
}
