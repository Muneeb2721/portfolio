import { PageBanner } from "@/components/layout/page-banner";

/** Internal-page hero for the projects directory. */
export function ProjectsHero() {
  return (
    <PageBanner
      accent="amber"
      image={{ src: "/images/banners/banner-projects.png" }}
      eyebrow="Projects"
      title="Work I can walk you through."
      description="Genuine projects with full case studies: the context, the decisions, the challenges and the honest outcomes. Professional work, internship work, personal projects and prototypes are always clearly attributed."
      breadcrumb={[{ label: "Home", href: "/" }]}
      currentPageLabel="Projects"
    />
  );
}
