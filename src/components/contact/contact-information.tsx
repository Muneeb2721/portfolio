import { Clock, Mail, MapPin, MessageCircle } from "lucide-react";
import { Section } from "@/components/layout/section";
import { ContactForm } from "@/components/contact/contact-form";
import { SectionHeading } from "@/components/shared/section-heading";
import { SocialLinks } from "@/components/shared/social-links";
import { siteConfig, whatsapp } from "@/data/site";
import { cn } from "@/lib/utils";

/** A single contact detail row (icon tile + label + value). */
function ContactDetail({
  icon,
  label,
  value,
  href,
  whatsappBrand = false,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
  /** Renders the icon tile in the WhatsApp brand colour. */
  whatsappBrand?: boolean;
}) {
  const body = (
    <>
      <span
        className={cn(
          "flex size-10 shrink-0 items-center justify-center rounded-md",
          whatsappBrand
            ? "bg-whatsapp/10 text-whatsapp"
            : "bg-tint text-brand-deep"
        )}
      >
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-accent-foreground">
          {label}
        </span>
        <span className="mt-0.5 block break-words text-sm font-medium text-foreground transition-colors group-hover:text-link">
          {value}
        </span>
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className="group flex items-start gap-4 rounded-2xl border bg-card p-4 shadow-card transition-colors hover:border-brand-deep/50"
      >
        {body}
      </a>
    );
  }

  return (
    <div className="flex items-start gap-4 rounded-2xl border bg-card p-4 shadow-card">
      {body}
    </div>
  );
}

/**
 * Contact section: intro + contact detail cards on the left, the interactive
 * contact form on the right. Stacks to a single column on mobile.
 */
export function ContactInformation() {
  return (
    <Section spacing="lg">
      {/* Coordinated pair reveal: contact details first, then the form. */}
      <div
        data-reveal-group
        className="grid gap-10 lg:grid-cols-2 lg:gap-14"
      >
        {/* Left column: intro + details */}
        <div>
          <SectionHeading
            eyebrow="Get in touch"
            title="Tell me what you're building."
            description="A few sentences are enough to get started. I read every message myself and reply personally — no assistants, no automated funnels."
          />

          <ul className="mt-8 space-y-4">
            <li>
              <ContactDetail
                icon={<Mail aria-hidden="true" className="size-5" />}
                label="Email"
                value={siteConfig.email}
                href={`mailto:${siteConfig.email}`}
              />
            </li>
            <li>
              <ContactDetail
                whatsappBrand
                icon={<MessageCircle aria-hidden="true" className="size-5" />}
                label="WhatsApp"
                value={whatsapp.number}
                href={whatsapp.href}
              />
            </li>
            <li>
              <ContactDetail
                icon={<MapPin aria-hidden="true" className="size-5" />}
                label="Location"
                value={siteConfig.location}
              />
            </li>
            <li>
              <ContactDetail
                icon={<Clock aria-hidden="true" className="size-5" />}
                label="Response time"
                value={siteConfig.responseTime}
              />
            </li>
          </ul>

          {siteConfig.availability ? (
            <p className="mt-6 inline-flex items-center gap-2.5 rounded-full border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-sm">
              <span className="relative flex size-2.5" aria-hidden="true">
                <span className="relative inline-flex size-2.5 rounded-full bg-success" />
              </span>
              {siteConfig.availability}
            </p>
          ) : null}

          {siteConfig.socials.length > 0 ? (
            <div className="mt-8 border-t pt-6">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-foreground">
                Elsewhere
              </h3>
              <SocialLinks socials={siteConfig.socials} className="mt-3 flex flex-wrap gap-2" />
            </div>
          ) : null}
        </div>

        {/* Right column: the form */}
        <div className="rounded-2xl border bg-card p-6 shadow-card">
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}
