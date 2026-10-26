import type { ProcessStage } from "./types";

/**
 * The seven-stage working process. This is the single source of truth —
 * reused on the Home page, the Services pages and the Process page.
 */
export const processStages: ProcessStage[] = [
  {
    id: "discovery",
    number: 1,
    title: "Discovery & Consultation",
    summary:
      "Understand business goals, audience, requirements, and challenges.",
    activities: [
      "Introductory call to understand your business, goals and audience",
      "Clarify the problem you want solved and what success looks like",
      "Review any existing website, tools, content or data",
      "Identify constraints, dependencies and risks early",
    ],
    deliverables: ["Consultation summary", "Preliminary recommendations"],
    icon: "MessagesSquare",
  },
  {
    id: "requirements",
    number: 2,
    title: "Requirements & Scope",
    summary:
      "Define deliverables, features, constraints, dependencies, and acceptance criteria.",
    activities: [
      "Translate goals into a concrete list of features and deliverables",
      "Agree priorities, constraints and what is explicitly out of scope",
      "Identify content, assets and access needed from you",
      "Define acceptance criteria so 'done' is unambiguous",
    ],
    deliverables: ["Scope document", "Feature & acceptance checklist"],
    icon: "ClipboardList",
  },
  {
    id: "planning",
    number: 3,
    title: "Planning & Strategy",
    summary:
      "Establish the approach, priorities, milestones, tools, and estimated timeline.",
    activities: [
      "Choose the technical approach and tools that fit the scope",
      "Break the work into milestones with clear checkpoints",
      "Agree a communication rhythm and feedback process",
      "Provide an estimated timeline — never a rushed guess",
    ],
    deliverables: ["Project plan & milestones", "Estimated timeline"],
    icon: "Map",
  },
  {
    id: "implementation",
    number: 4,
    title: "Implementation",
    summary: "Build the agreed solution or execute the agreed activities.",
    activities: [
      "Build in iterative increments against the agreed scope",
      "Share regular progress updates and previews where applicable",
      "Test functionality, responsiveness and accessibility as I go",
      "Flag risks or scope questions as soon as they appear",
    ],
    deliverables: ["Working builds & previews", "Regular progress updates"],
    icon: "Code2",
  },
  {
    id: "review",
    number: 5,
    title: "Review & Refinement",
    summary:
      "Review work, collect feedback, address issues, and implement agreed revisions.",
    activities: [
      "Walk through the work together in structured review sessions",
      "Consolidate feedback into a clear, prioritised revision list",
      "Implement agreed revisions and verify acceptance criteria",
      "Check responsive behaviour, accessibility and performance",
    ],
    deliverables: ["Revised release", "Feedback log & resolutions"],
    icon: "SearchCheck",
  },
  {
    id: "delivery",
    number: 6,
    title: "Delivery & Handover",
    summary:
      "Deliver the work, deploy or launch where applicable, and provide relevant documentation or guidance.",
    activities: [
      "Deploy to production or hand over final files, as agreed",
      "Provide documentation, setup notes and content guidance",
      "Give a walkthrough so you are confident using what was built",
      "Confirm everything on the acceptance checklist is complete",
    ],
    deliverables: ["Deployed product or final files", "Documentation & handover notes"],
    icon: "Rocket",
  },
  {
    id: "support",
    number: 7,
    title: "Support & Improvement",
    summary:
      "Provide agreed support, maintenance, monitoring, or improvements.",
    activities: [
      "Cover an agreed support window after delivery",
      "Fix issues covered by the agreement promptly",
      "Monitor and suggest practical improvements over time",
      "Plan future iterations when you are ready for them",
    ],
    deliverables: ["Support coverage as agreed", "Improvement recommendations"],
    icon: "LifeBuoy",
  },
];

export function getProcessStage(id: string): ProcessStage | undefined {
  return processStages.find((stage) => stage.id === id);
}
