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
      "Developing HL Central's Amazon Exclusives module — monitoring Amazon listings and turning recorded changes into assigned work — within an internal task-management platform.",
    highlights: [
      "Work across React, TypeScript, Node.js, PostgreSQL, Redis and BullMQ",
      "Take features from planning and requirements clarification through building, testing and release",
      "Built the Amazon Exclusives monitoring module — 17 alert types, alert groups and a filterable alert history",
      "Implemented automatic alert-to-task workflows and daily digest tasks",
      "Built a background email queue with retries and failed-email tracking, generating HTML and plain-text email",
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
