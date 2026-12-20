import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Container } from "./container";
import { GradientTitle } from "@/components/shared/gradient-title";

export interface Crumb {
  label: string;
  href?: string;
}

/**
 * Shared hero for every internal page. All banners sit on the one
 * always-dark band (#002E47 with the soft #39B4EF radial glow in the top
 * right — the same background as the home hero, the footer and the CTA
 * band), so pages share a single hero identity. Copy uses the petrol
 * tokens (white headings, white/75 body); the title renders in the
 * split-gradient style with #39B4EF → #FFFFFF on the trailing words.
 */
export type BannerAccent =
  | "neutral"
  | "teal"
  | "amber"
  | "emerald"
  | "violet"
  | "rose";

interface AccentTheme {
  /** Colour stop of the top hairline. */
  hairline: string;
  /** Top-right glow wash (above the dot texture). */
  glowTop: string;
  /** Optional bottom-left glow wash. */
  glowBottom?: string;
}

const ACCENTS: Record<BannerAccent, AccentTheme> = {
  neutral: {
    hairline: "via-petrol-accent/50",
    glowTop: "bg-petrol-accent/10",
  },
  /* About — brand teal glows. */
  teal: {
    hairline: "via-petrol-accent/50",
    glowTop: "bg-petrol-accent/10",
    glowBottom: "bg-petrol-gold/10",
  },
  /* Projects — gold top glow, teal bottom. */
  amber: {
    hairline: "via-petrol-accent/60",
    glowTop: "bg-petrol-gold/15",
    glowBottom: "bg-petrol-accent/10",
  },
  /* Services — gold hairline and glows. */
  emerald: {
    hairline: "via-petrol-gold/60",
    glowTop: "bg-petrol-gold/15",
    glowBottom: "bg-petrol-accent/10",
  },
  /* Process — teal top glow, gold bottom. */
  violet: {
    hairline: "via-petrol-accent/60",
    glowTop: "bg-petrol-accent/10",
    glowBottom: "bg-petrol-gold/10",
  },
  /* Contact — calm gold glows. */
  rose: {
    hairline: "via-petrol-gold/60",
    glowTop: "bg-petrol-gold/15",
    glowBottom: "bg-petrol-accent/10",
  },
};

export interface BannerImage {
  src: string;
  /** Decorative artwork; defaults to "" so screen readers skip it. */
  alt?: string;
  /**
   * "panel" (default): small framed artwork beside the copy from `lg` up.
   * "background": full-bleed banner backdrop behind the copy — the artwork
   * covers the whole banner and is faded out towards the left/bottom with a
   * CSS mask so the headline stays readable over the dot-grid surface.
   * Supply dark-tuned artwork (the surface is always dark).
   */
  variant?: "panel" | "background";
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
   * Optional minimal decorative artwork, rendered as a small framed panel on
   * the right of the banner from `lg` up (hidden on smaller screens where the
   * copy owns the banner). Part of the same load cascade as the text.
   */
  image?: BannerImage;
  /**
   * Per-page accent identity (default "neutral": plain translucent card
   * surface). Detail pages inherit the accent of their parent section.
   * The fade-and-rise load entrance applies to every banner regardless.
   */
  accent?: BannerAccent;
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
  accent = "neutral",
  image,
}: PageBannerProps) {
  const theme = ACCENTS[accent];
  const isBackground = image?.variant === "background";
  const crumbs: Crumb[] = [
    ...(breadcrumb ?? [{ label: "Home", href: "/" }]),
    { label: currentPageLabel ?? title },
  ];

  return (
    <section
      className={cn(
        "surface-dark-band with-dots relative overflow-hidden border-b border-petrol-border text-petrol-foreground",
        className
      )}
      aria-labelledby="page-banner-title"
    >
      {/* Full-bleed backdrop artwork ("background" variant only): sits
          beneath every other decorative layer and fades out towards the
          left/bottom so the copy zone stays clean on the dot-grid
          surface. */}
      {isBackground && image ? (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Image
            src={image.src}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-60 [mask-image:radial-gradient(130%_170%_at_100%_0%,black_25%,transparent_72%)]"
          />
        </div>
      ) : null}

      {/* Decorative, low-contrast per-page accents */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent",
          theme.hairline
        )}
      />
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -right-24 -top-32 size-96 rounded-full blur-3xl",
          theme.glowTop
        )}
      />
      {theme.glowBottom ? (
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute -bottom-44 -left-28 size-96 rounded-full blur-3xl",
            theme.glowBottom
          )}
        />
      ) : null}
      {/* Extra top padding clears the floating pill navbar, which overlaps
          the banner via the header's negative bottom margin. */}
      <Container className="relative pb-14 pt-24 sm:pb-20 sm:pt-28">
        <div
          className={cn(
            "flex flex-col gap-10",
            image &&
              !isBackground &&
              "lg:grid lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-12 xl:gap-16"
          )}
        >
          <div className="min-w-0">
            {breadcrumb ? (
              <nav
                aria-label="Breadcrumb"
                className="hero-enter mb-6 [--reveal-delay:0ms]"
              >
                <ol className="flex flex-wrap items-center gap-1.5 text-sm text-petrol-muted">
                  {crumbs.map((crumb, index) => {
                    const isLast = index === crumbs.length - 1;
                    return (
                      <li
                        key={`${crumb.label}-${index}`}
                        className="flex items-center gap-1.5"
                      >
                        {isLast || !crumb.href ? (
                          <span
                            aria-current={isLast ? "page" : undefined}
                            className="font-medium text-petrol-foreground"
                          >
                            {crumb.label}
                          </span>
                        ) : (
                          <Link
                            href={crumb.href}
                            className="transition-colors hover:text-petrol-foreground"
                          >
                            {crumb.label}
                          </Link>
                        )}
                        {!isLast ? (
                          <ChevronRight
                            aria-hidden="true"
                            className="size-3.5 text-petrol-muted/60"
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
                  "hero-enter mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-petrol-accent [--reveal-delay:80ms]"
                )}
              >
                {eyebrow}
              </p>
            ) : null}
            <GradientTitle
              as="h1"
              id="page-banner-title"
              text={title}
              className="hero-enter font-display text-4xl text-balance sm:text-5xl [--reveal-delay:160ms]"
            />
            {description ? (
              <p className="hero-enter mt-5 max-w-2xl text-lg leading-relaxed text-petrol-muted [--reveal-delay:240ms]">
                {description}
              </p>
            ) : null}
            {children ? <div className="mt-8">{children}</div> : null}
          </div>

          {image && !isBackground ? (
            <div className="hero-enter relative hidden w-72 shrink-0 overflow-hidden rounded-xl border border-white/10 shadow-lg lg:block xl:w-80 [--reveal-delay:320ms]">
              <div className="relative aspect-[4/3]">
                <Image
                  src={image.src}
                  alt={image.alt ?? ""}
                  fill
                  priority
                  sizes="(min-width: 1280px) 320px, 288px"
                  className="object-cover"
                />
              </div>
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
