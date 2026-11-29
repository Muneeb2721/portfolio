import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { Container } from "./container";
import { ActionButton } from "./action-button";
import { SocialLinks } from "@/components/shared/social-links";
import { siteConfig } from "@/data/site";
import { getAllServices } from "@/data/services";

/**
 * Global site footer: short introduction, navigation links, configured
 * social links, contact CTA and copyright. Sits at the bottom via `mt-auto`.
 */
export function SiteFooter() {
  const year = new Date().getFullYear();
  const services = getAllServices();

  return (
    <footer className="mt-auto border-t bg-card/50 pb-[env(safe-area-inset-bottom)]">
      <Container className="py-12 lg:py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Introduction */}
          <div className="space-y-4">
            <Link
              href="/"
              aria-label={`${siteConfig.name} — home`}
              className="inline-flex items-center gap-3 rounded-md"
            >
              <span className="flex size-9 items-center justify-center rounded-lg bg-deep font-display text-sm font-bold tracking-tight text-white dark:bg-primary dark:text-primary-foreground">
                {siteConfig.initials}
              </span>
              <span className="font-display font-semibold tracking-tight">
                {siteConfig.name}
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              {siteConfig.tagline}
            </p>
            {siteConfig.availability ? (
              <p className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-accent/60 px-3 py-1 text-xs font-medium text-accent-foreground">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
                {siteConfig.availability}
              </p>
            ) : null}
            <SocialLinks socials={siteConfig.socials} className="flex items-center gap-1 pt-1" />
          </div>

          {/* Pages */}
          <nav aria-label="Footer — pages">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Pages
            </h2>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Footer — services">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Get in touch
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
                >
                  <Mail aria-hidden="true" className="size-4 text-primary" />
                  {siteConfig.email}
                </a>
              </li>
              <li className="inline-flex items-center gap-2">
                <MapPin aria-hidden="true" className="size-4 text-primary" />
                {siteConfig.location}
              </li>
            </ul>
            <ActionButton href="/contact" size="sm" className="mt-5 group/cta">
              Start a Project
            </ActionButton>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p>Built with Next.js, TypeScript &amp; Tailwind CSS.</p>
        </div>
      </Container>
    </footer>
  );
}
