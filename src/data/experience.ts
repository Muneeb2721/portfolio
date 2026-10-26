import type { ExperienceEntry } from "./types";

/* ================================================================== */
/* ⚠️  PLACEHOLDER CONTENT — REPLACE BEFORE PRODUCTION                 */
/*                                                                     */
/* These career entries are clearly-marked SAMPLE entries so the       */
/* timeline, layout and attribution logic can be reviewed. Replace     */
/* them with your verified education and work history — keeping the    */
/* `kind` values accurate (employment / internship / education /       */
/* personal) — before going live. `isSample: false` hides the badge.   */
/* ================================================================== */

export const experienceEntries: ExperienceEntry[] = [
  {
    id: "employment-brightpath",
    kind: "employment",
    title: "Software Developer",
    organization: "Brightpath Digital",
    period: "2022 — Present",
    location: "Remote",
    current: true,
    summary:
      "Building and maintaining web applications for client projects, working across the stack from data models to deployed interfaces.",
    highlights: [
      "Implemented full-stack features for client web applications in a small development team",
      "Built responsive, accessible interfaces and REST APIs with typed, tested code",
      "Contributed to code reviews, release checklists and internal tooling",
    ],
    isSample: true,
  },
  {
    id: "internship-northgate",
    kind: "internship",
    title: "Web Development Intern",
    organization: "Northgate Studio",
    period: "2021 — 2022",
    location: "Hybrid",
    summary:
      "A twelve-month internship focused on production frontend work and structured mentorship within an experienced team.",
    highlights: [
      "Built the event registration module for an internal portal (see the CampusHub case study)",
      "Fixed frontend defects and improved form validation under code review",
      "Learned professional Git workflows, task estimation and release processes",
    ],
    isSample: true,
  },
  {
    id: "education-bsc",
    kind: "education",
    title: "B.Sc. Computer Science",
    organization: "State University",
    period: "2018 — 2022",
    summary:
      "Foundations in algorithms, data structures, databases and software engineering, with coursework in web technologies and human–computer interaction.",
    highlights: [
      "Final-year project: a full-stack scheduling application for student groups",
      "Coursework across databases, networks and software design",
    ],
    isSample: true,
  },
  {
    id: "personal-projects",
    kind: "personal",
    title: "Independent Projects & Continuous Learning",
    organization: "Self-directed",
    period: "2022 — Present",
    current: true,
    summary:
      "Ongoing personal projects used to explore new tools honestly and publicly — including the prototypes featured in the projects section.",
    highlights: [
      "Designed and built e-commerce, CRM and AI assistant prototypes end-to-end",
      "Documented each build as a public case study with real technical decisions",
    ],
    isSample: true,
  },
];

export const experienceKindLabels: Record<ExperienceEntry["kind"], string> = {
  employment: "Employment",
  internship: "Internship",
  education: "Education",
  personal: "Personal project",
};
