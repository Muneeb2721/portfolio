import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { WebsitePackagePanel } from "@/components/shared/website-package-panel";

/**
 * Homepage Services section: the one service for local businesses — the
 * Website Package — with what's included and who it's for. Restores the
 * section removed in Task 34 (previously eyebrowed "Offers"), relabelled
 * "Services" at the user's request. Mirrors the lead section on /services
 * and links there for the full details.
 */
export function ServicesSection() {
  return (
    <Section spacing="lg">
      <div data-reveal>
        <SectionHeading
          eyebrow="Services"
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
