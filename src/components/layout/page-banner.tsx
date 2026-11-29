import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Container } from "./container";

export interface Crumb {
  label: string;
  href?: string;
}

/**
 * Per-page banner identity. "neutral" keeps the plain translucent card
 * surface. The named accents share the single Deep Teal + Warm Gold
 * identity: each gets the same teal-tinted light wash and gold glows, and
 * is differentiated by its faint CSS-only texture (dot grid, diagonal
 * hatch, vertical columns or none) so pages stay distinguishable without
 * leaving the brand palette. In dark theme all banners share the deep
 * card surface and are differentiated by their glow and texture.
 */
export type BannerAccent =
  | "neutral"
  | "teal"
  | "amber"
  | "emerald"
  | "violet"
  | "rose";

interface AccentTheme {
  /** Section background (light gradient + dark surface). */
  section: string;
  /** Colour stop of the top hairline. */
  hairline: string;
  /** Eyebrow text colour (light/dark). */
  eyebrow: string;
  /** Top-right glow wash. */
  glowTop: string;
  /** Optional bottom-left glow wash. */
  glowBottom?: string;
  /** Optional decorative texture layer (faint, masked, aria-hidden). */
  pattern?: string;
}

const ACCENTS: Record<BannerAccent, AccentTheme> = {
  neutral: {
    section: "bg-card/60",
    hairline: "via-primary/50",
    eyebrow: "text-accent-foreground",
    glowTop: "bg-primary/10",
  },
  /* About — teal-tinted wash with the plain brand glows. */
  teal: {
    section:
      "bg-gradient-to-b from-background to-accent dark:bg-none dark:bg-card/60",
    hairline: "via-primary/50",
    eyebrow: "text-accent-foreground",
    glowTop: "bg-primary/10",
    glowBottom: "bg-secondary/10",
  },
  /* Projects — teal wash, gold glows, fading dot grid. */
  amber: {
    section:
      "bg-gradient-to-b from-background to-accent dark:bg-none dark:bg-card/60",
    hairline: "via-primary/60",
    eyebrow: "text-accent-foreground",
    glowTop: "bg-secondary/20 dark:bg-secondary/10",
    glowBottom: "bg-primary/10",
    pattern:
      "bg-[radial-gradient(rgba(15,118,110,0.14)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(120%_100%_at_100%_0%,black_25%,transparent_70%)] dark:bg-[radial-gradient(rgba(92,207,192,0.08)_1px,transparent_1px)]",
  },
  /* Services — teal wash, diagonal hatch texture. */
  emerald: {
    section:
      "bg-gradient-to-b from-background to-accent dark:bg-none dark:bg-card/60",
    hairline: "via-secondary/60",
    eyebrow: "text-accent-foreground",
    glowTop: "bg-secondary/15 dark:bg-secondary/10",
    glowBottom: "bg-primary/10",
    pattern:
      "bg-[linear-gradient(135deg,rgba(15,118,110,0.06)_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(120%_100%_at_0%_0%,black_25%,transparent_70%)] dark:bg-[linear-gradient(135deg,rgba(92,207,192,0.06)_1px,transparent_1px)]",
  },
  /* Process — teal wash, vertical stage columns texture. */
  violet: {
    section:
      "bg-gradient-to-b from-background to-accent dark:bg-none dark:bg-card/60",
    hairline: "via-primary/60",
    eyebrow: "text-accent-foreground",
    glowTop: "bg-primary/10",
    glowBottom: "bg-secondary/10",
    pattern:
      "bg-[linear-gradient(90deg,rgba(15,118,110,0.06)_1px,transparent_1px)] [background-size:56px_100%] [mask-image:linear-gradient(180deg,black_10%,transparent_85%)] dark:bg-[linear-gradient(90deg,rgba(92,207,192,0.06)_1px,transparent_1px)]",
  },
  /* Contact — teal wash, calm glows, no texture (form page). */
  rose: {
    section:
      "bg-gradient-to-b from-background to-accent dark:bg-none dark:bg-card/60",
    hairline: "via-secondary/60",
    eyebrow: "text-accent-foreground",
    glowTop: "bg-secondary/15 dark:bg-secondary/10",
    glowBottom: "bg-primary/10",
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
   * CSS mask so the headline stays readable. Supply `lightSrc` so each
   * theme gets artwork tuned for its surface (dark artwork over the light
   * wash would read as a grey smudge).
   */
  variant?: "panel" | "background";
  /** Light-theme artwork for the "background" variant. */
  lightSrc?: string;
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
        "relative overflow-hidden border-b",
        theme.section,
        className
      )}
      aria-labelledby="page-banner-title"
    >
      {/* Full-bleed backdrop artwork ("background" variant only): sits
          beneath every other decorative layer and fades out towards the
          left/bottom so the copy zone stays clean in both themes. */}
      {isBackground && image ? (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Image
            src={image.lightSrc ?? image.src}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-70 [mask-image:radial-gradient(130%_170%_at_100%_0%,black_25%,transparent_72%)] dark:hidden"
          />
          <Image
            src={image.src}
            alt=""
            fill
            priority
            sizes="100vw"
            className="hidden object-cover opacity-60 [mask-image:radial-gradient(130%_170%_at_100%_0%,black_25%,transparent_72%)] dark:block"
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
      {theme.pattern ? (
        <div
          aria-hidden="true"
          className={cn("pointer-events-none absolute inset-0", theme.pattern)}
        />
      ) : null}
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
      <Container className="relative py-14 sm:py-20">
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
                <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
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
                  "hero-enter mb-3 text-sm font-semibold uppercase tracking-[0.18em] [--reveal-delay:80ms]",
                  theme.eyebrow
                )}
              >
                {eyebrow}
              </p>
            ) : null}
            <h1
              id="page-banner-title"
              className="hero-enter font-display text-4xl font-bold tracking-tight text-balance sm:text-5xl [--reveal-delay:160ms]"
            >
              {title}
            </h1>
            {description ? (
              <p className="hero-enter mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground [--reveal-delay:240ms]">
                {description}
              </p>
            ) : null}
            {children ? <div className="mt-8">{children}</div> : null}
          </div>

          {image && !isBackground ? (
            <div className="hero-enter relative hidden w-72 shrink-0 overflow-hidden rounded-xl border shadow-lg lg:block xl:w-80 [--reveal-delay:320ms]">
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
