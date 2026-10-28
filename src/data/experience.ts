import type { ExperienceEntry } from "./types";

/* ================================================================== */
/* Work experience & education — Muneeb Nadeem (verified history)      */
/* ================================================================== */

export const experienceEntries: ExperienceEntry[] = [
  {
    id: "employment-codetokloud",
    kind: "employment",
    title: "Associate Web Developer",
    organization: "CodeToKloud",
    period: "August 2026 — Present",
    current: true,
    summary:
      "Developing and maintaining features for HL Central, a full-stack task-management platform used by internal teams to manage work and respond to Amazon product-listing changes.",
    highlights: [
      "Work across React, TypeScript, Node.js and PostgreSQL",
      "Contribute to features end to end — from planning and requirements clarification through staging, testing and production releases on Render",
      "Integrated Amazon Selling Partner API functionality to monitor product listings and price changes",
      "Implemented workflows that turn listing alerts into automatically assigned tasks",
      "Built secure admin access, a queued email system and responsive interfaces",
      "Collaborate directly with the client to clarify requirements, business rules and edge cases",
    ],
    isSample: false,
  },
  {
    id: "employment-techionik",
    kind: "employment",
    title: "Frontend Developer",
    organization: "Techionik Ltd",
    period: "January 2026 — April 2026",
    summary:
      "Frontend implementation and API integration for custom web applications and client websites, from design interpretation through delivery.",
    highlights: [
      "Developed custom web applications using Next.js and websites using WordPress",
      "Worked on frontend implementation and API integration",
      "Handled project work from design interpretation through implementation and delivery",
      "Independently delivered the SSGMindForge agency website from design to code in 10 working days",
    ],
    isSample: false,
  },
  {
    id: "education-bscs-uet",
    kind: "education",
    title: "Bachelor of Science in Computer Science (BSCS)",
    organization: "University of Engineering and Technology (UET), Lahore",
    period: "Graduated 2025",
    summary:
      "Undergraduate degree in Computer Science from the University of Engineering and Technology (UET), Lahore.",
    highlights: [],
    isSample: false,
  },
];

export const experienceKindLabels: Record<ExperienceEntry["kind"], string> = {
  employment: "Employment",
  internship: "Internship",
  education: "Education",
  personal: "Personal project",
};
