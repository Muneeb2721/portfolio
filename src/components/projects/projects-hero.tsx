import { PageBanner } from "@/components/layout/page-banner";

/** Internal-page hero for the projects directory. */
export function ProjectsHero() {
  return (
    <PageBanner
      accent="amber"
      image={{ src: "/images/banners/banner-projects.png" }}
      eyebrow="Projects"
      title="Work I can walk you through."
      description="Three genuine projects with accurate case studies: HL Central, Vantage and SSGMindForge — each one states exactly what I contributed. Professional work is clearly distinguished, and internal products are described without exposing confidential detail."
      breadcrumb={[{ label: "Home", href: "/" }]}
      currentPageLabel="Projects"
      className="py-3"
    />
  );
}
