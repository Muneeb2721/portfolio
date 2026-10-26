import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Container } from "./container";

export interface Crumb {
  label: string;
  href?: string;
}

export interface PageBannerProps {
  eyebrow?: string;
  title: string;
  description?: string;
  /** Trail of links; the final crumb (the current page) is added automatically. */
  breadcrumb?: Crumb[];
  currentPageLabel?: string;
  /** Optional CTA row or visual slot below the copy. */
  children?: React.ReactNode;
  className?: string;
  /**
   * "default" (all pages): plain translucent card surface, no motion.
   * "tinted" (About page): a restrained cool-teal brand wash in light
   * theme (Midnight Navy palette in dark), a subtle Electric Teal glow
   * and a brief fade-and-rise load entrance for the banner copy.
   */
  variant?: "default" | "tinted";
}

/**
 * Reusable internal-page introduction: eyebrow, title, description and an
 * optional breadcrumb trail. Intentionally not used for the Home hero.
 */
export function PageBanner({
  eyebrow,
  title,
  description,
  breadcrumb,
  currentPageLabel,
  children,
  className,
  variant = "default",
}: PageBannerProps) {
  const isTinted = variant === "tinted";
  const crumbs: Crumb[] = [
    ...(breadcrumb ?? [{ label: "Home", href: "/" }]),
    { label: currentPageLabel ?? title },
  ];

  return (
    <section
      className={cn(
        "relative overflow-hidden border-b",
        // Tinted: light theme gets a restrained gradient from the page
        // background into a cool teal tint; dark theme keeps the navy card.
        isTinted
          ? "bg-[linear-gradient(180deg,#F8FAFC_0%,#EAF7F6_100%)] dark:bg-none dark:bg-card/60"
          : "bg-card/60",
        className
      )}
      aria-labelledby="page-banner-title"
    >
      {/* Decorative, low-contrast brand accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-32 size-96 rounded-full bg-primary/10 blur-3xl"
      />
      {isTinted ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-44 -left-28 size-96 rounded-full bg-primary/10 blur-3xl"
        />
      ) : null}
      <Container className="relative py-14 sm:py-20">
        {breadcrumb ? (
          <nav
            aria-label="Breadcrumb"
            className={cn(
              "mb-6",
              isTinted && "hero-enter [--reveal-delay:0ms]"
            )}
          >
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
              {crumbs.map((crumb, index) => {
                const isLast = index === crumbs.length - 1;
                return (
                  <li key={`${crumb.label}-${index}`} className="flex items-center gap-1.5">
                    {isLast || !crumb.href ? (
                      <span
                        aria-current={isLast ? "page" : undefined}
                        className="font-medium text-foreground"
                      >
                        {crumb.label}
                      </span>
                    ) : (
                      <Link
                        href={crumb.href}
                        className="transition-colors hover:text-foreground"
                      >
                        {crumb.label}
                      </Link>
                    )}
                    {!isLast ? (
                      <ChevronRight
                        aria-hidden="true"
                        className="size-3.5 text-muted-foreground/70"
                      />
                    ) : null}
                  </li>
                );
              })}
            </ol>
          </nav>
        ) : null}

        {eyebrow ? (
          <p
            className={cn(
              "mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-400",
              isTinted && "hero-enter [--reveal-delay:80ms]"
            )}
          >
            {eyebrow}
          </p>
        ) : null}
        <h1
          id="page-banner-title"
          className={cn(
            "font-display text-4xl font-bold tracking-tight text-balance sm:text-5xl",
            isTinted && "hero-enter [--reveal-delay:160ms]"
          )}
        >
          {title}
        </h1>
        {description ? (
          <p
            className={cn(
              "mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground",
              isTinted && "hero-enter [--reveal-delay:240ms]"
            )}
          >
            {description}
          </p>
        ) : null}
        {children ? <div className="mt-8">{children}</div> : null}
      </Container>
    </section>
  );
}
