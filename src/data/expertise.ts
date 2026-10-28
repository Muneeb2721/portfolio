import type { Capability, StatItem, TechnologyGroup } from "./types";
import { getAllProjects } from "./projects";
import { processStages } from "./process";

/* ================================================================== */
/* Expertise & capabilities — Muneeb Nadeem                            */
/*                                                                     */
/* Rendered verbatim on the Home, About and Service pages. Only        */
/* technologies with genuine hands-on experience appear here; no       */
/* proficiency percentages or ratings.                                 */
/* ================================================================== */

export const coreCapabilities: Capability[] = [
  {
    title: "Full-Stack Web Development",
    description:
      "Feature delivery across the stack — React interfaces on the frontend, Node.js functionality on the backend, connected through clean APIs and database-driven features.",
    icon: "Code2",
  },
  {
    title: "Frontend Engineering",
    description:
      "Responsive, component-driven interfaces built with React, Next.js and TypeScript — including translating approved designs into production code.",
    icon: "LayoutTemplate",
  },
  {
    title: "Backend & API Integration",
    description:
      "REST API integration, authentication and access control, external service integrations (e.g. Amazon Selling Partner API) and backend feature implementation.",
    icon: "Database",
  },
  {
    title: "Automation & AI-Assisted Delivery",
    description:
      "Workflow automation that turns alerts into assigned tasks with queues and reliable email delivery — plus practical AI-assisted development workflows.",
    icon: "Bot",
  },
];

export const technologyGroups: TechnologyGroup[] = [
  {
    group: "Frontend Development",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
  },
  {
    group: "Backend & APIs",
    items: [
      "Node.js",
      "Express",
      "REST API integration",
      "Backend feature implementation",
      "Authentication & access control",
      "External service integrations",
    ],
  },
  {
    group: "Databases & Data",
    items: ["MongoDB", "PostgreSQL", "SQL", "Prisma"],
  },
  {
    group: "Queues & Infrastructure",
    items: [
      "Redis",
      "BullMQ",
      "Docker",
      "Render deployment",
      "Cloudflare file storage",
      "GitHub Actions",
    ],
  },
  {
    group: "AI-Assisted Development",
    items: [
      "Claude-assisted implementation & workflows",
      "AI-related services within product development",
    ],
  },
];

/**
 * Portfolio statistics — deliberately derived from facts about this site
 * (counted from the local data) rather than invented business metrics.
 */
export function getPortfolioStats(): StatItem[] {
  const projectCount = getAllProjects().length;
  const technologyCount = new Set(
    technologyGroups.flatMap((group) => group.items)
  ).size;

  return [
    {
      value: String(projectCount),
      label: "Case studies published",
      description: "Genuine projects with accurate contribution summaries",
    },
    {
      value: "4",
      label: "Service areas",
      description: "Web, marketing, CRM and AI automation",
    },
    {
      value: `${technologyCount}+`,
      label: "Technologies used",
      description: "Across the current working toolkit",
    },
    {
      value: String(processStages.length),
      label: "Process stages",
      description: "A clear, repeatable way of working",
    },
  ];
}
