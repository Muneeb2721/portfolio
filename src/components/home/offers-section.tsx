import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { WebsitePackagePanel } from "@/components/shared/website-package-panel";

/**
 * Homepage Offers section: the one offer for local businesses — the
 * Website Package — with what's included and who it's for. Mirrors the
 * lead section on /services and links there for the full details.
 */
export function OffersSection() {
  return (
    <Section spacing="lg">
      <div data-reveal>
        <SectionHeading
          eyebrow="Offers"
          title="One package, everything included."
          description="A complete website for your business — the site, hosting, your domain and WhatsApp ordering or booking, all in one clear offer."
        />
      </div>
      <div data-reveal-group className="mt-10">
        <WebsitePackagePanel />
      </div>
    </Section>
  );
}
