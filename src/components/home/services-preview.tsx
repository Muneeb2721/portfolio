import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { ServicesCarousel } from "@/components/home/services-carousel";
import { ActionButton } from "@/components/layout/action-button";
import { getAllServices } from "@/data/services";

/** Introduces the four service categories via an auto-rotating carousel. */
export function ServicesPreview() {
  const services = getAllServices();

  return (
    <Section spacing="lg">
      <div data-reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="Services"
          title="Four ways I can help."
          description="From building your web product to keeping your presence active, your CRM tidy and your repetitive work automated."
        />
        <ActionButton
          href="/services"
          variant="text"
          withArrow
          className="group/cta shrink-0"
        >
          Compare all services
        </ActionButton>
      </div>

      <div data-reveal className="mt-10">
        <ServicesCarousel services={services} />
      </div>
    </Section>
  );
}
