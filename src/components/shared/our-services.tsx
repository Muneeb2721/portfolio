import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { ActionButton } from "@/components/layout/action-button";
import { getIconElement } from "@/lib/icons";
import { getAllServices } from "@/data/services";

/**
 * Our Services — the portfolio's five service lines as a card grid inside
 * a subtle inset container: eyebrow + section heading at the top, then a
 * responsive grid (three columns on desktop, two on tablet, one on mobile)
 * with one interactive card per service.
 *
 * Layout inspired by common "services overview" grids: icon chip and title
 * share a row, a concise description follows, and an "Explore service"
 * link is pinned to the card bottom so links stay aligned even when
 * descriptions differ in length. The whole card is clickable through an
 * accessible overlay link (same pattern as the shared ServiceCard), and
 * hover feedback is limited to a slight lift, a border tint and an icon
 * colour shift — consistent with the rest of the site.
 */
export function OurServices() {
  const services = getAllServices();

  return (
    <Section spacing="lg">
      <div className="rounded-3xl border bg-muted/50 p-5 sm:p-8 lg:p-10">
        <div data-reveal>
          <SectionHeading
            eyebrow="Our Services"
            title="How I can help."
            description="Five focused services — from your first website to custom software, CRM systems, digital marketing and practical AI automation. Choose where you'd like to start."
          />
        </div>

        <div
          data-reveal-group
          className="mt-8 grid gap-4 sm:grid-cols-2 sm:mt-10 lg:grid-cols-3 lg:gap-6"
        >
          {services.map((service) => (
            <article
              key={service.slug}
              className="group relative flex h-full flex-col rounded-2xl border bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-deep/40 hover:shadow-lg focus-within:-translate-y-0.5 focus-within:border-brand-deep/40"
            >
              <div className="flex items-center gap-3.5">
                <span
                  aria-hidden="true"
                  className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-tint text-accent-foreground transition-colors duration-300 group-hover:text-brand-deep group-focus-within:text-brand-deep"
                >
                  {getIconElement(service.icon, { className: "size-5" })}
                </span>
                <h3 className="min-w-0 font-display text-lg font-semibold tracking-tight text-balance transition-colors group-hover:text-brand-deep group-focus-within:text-brand-deep">
                  {service.title}
                </h3>
              </div>

              <p className="mt-3.5 text-sm leading-relaxed text-muted-foreground">
                {service.summary}
              </p>

              <div className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-link">
                Explore service
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-focus-within:translate-x-1"
                />
              </div>

              {/* Whole-card link overlay (accessible): visible focus ring on
                  keyboard focus, screen-reader text carries the context. */}
              <Link
                href={`/services/${service.slug}`}
                className="absolute inset-0 rounded-2xl focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
              >
                <span className="sr-only">
                  Learn more about the {service.title} service
                </span>
              </Link>
            </article>
          ))}
        </div>

        <div data-reveal className="mt-8 flex justify-center sm:mt-10">
          <ActionButton href="/contact" variant="outline">
            Not sure which fits? Let&apos;s talk
          </ActionButton>
        </div>
      </div>
    </Section>
  );
}
