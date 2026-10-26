import type { Capability, StatItem, TechnologyGroup } from "./types";
import { getAllProjects } from "./projects";
import { processStages } from "./process";

/* ================================================================== */
/* Expertise & capabilities                                            */
/*                                                                     */
/* Adjust these lists to match your real toolkit — they are rendered   */
/* verbatim on the Home, About and Service pages.                      */
/* ================================================================== */

export const coreCapabilities: Capability[] = [
  {
    title: "Full-Stack Web Development",
    description:
      "End-to-end web applications — from data model and API to responsive, accessible interfaces, deployed and documented.",
    icon: "Code2",
  },
  {
    title: "Frontend Engineering",
    description:
      "Component-driven user interfaces with React and Next.js, typed with TypeScript and styled with Tailwind CSS.",
    icon: "LayoutTemplate",
  },
  {
    title: "Backend, APIs & Databases",
    description:
      "REST APIs, authentication, database modelling and third-party integrations built for clarity and reliability.",
    icon: "Database",
  },
  {
    title: "AI & Workflow Automation",
    description:
      "Chatbots and automations that ground answers in your own content, connect your tools and remove repetitive work.",
    icon: "Bot",
  },
];

export const technologyGroups: TechnologyGroup[] = [
  {
    group: "Frontend",
    items: [
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "React Hook Form",
      "Zustand",
    ],
  },
  {
    group: "Backend & Data",
    items: [
      "Node.js",
      "Express",
      "REST APIs",
      "Prisma",
      "PostgreSQL",
      "SQLite",
    ],
  },
  {
    group: "Tooling & Platform",
    items: ["Git", "GitHub", "Vercel", "ESLint", "Figma"],
  },
  {
    group: "AI & Automation",
    items: [
      "LLM APIs",
      "Prompt engineering",
      "Chatbot development",
      "Workflow automation (n8n / Zapier)",
    ],
  },
  {
    group: "CRM & Marketing",
    items: [
      "HubSpot",
      "Zoho CRM",
      "Google Business Profile",
      "Google Analytics",
      "SEO fundamentals",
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
      description: "Genuine projects with full technical breakdowns",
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
