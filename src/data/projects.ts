import type { ProjectRecord } from "./types";

/* ================================================================== */
/* ⚠️  SAMPLE PROJECTS — REPLACE WITH YOUR GENUINE WORK                */
/*                                                                     */
/* The four records below are fully-structured SAMPLE case studies     */
/* (marked `isSample: true`, which renders a visible "Sample project"  */
/* badge on the site). They exist so the directory, filters, detail    */
/* template, related content and metadata are all demonstrably         */
/* working. Replace them with your real projects — keep the honest     */
/* `kind` attribution and only claim outcomes you can verify.          */
/* ================================================================== */

export const projects: ProjectRecord[] = [
  {
    slug: "nova-commerce",
    title: "NovaCommerce — Storefront & Admin",
    description:
      "A full-stack e-commerce prototype with a customer storefront, cart and checkout flow, and an admin dashboard for managing products and orders.",
    overview:
      "NovaCommerce is a complete e-commerce prototype I built to exercise every layer of a modern web application: catalog browsing, cart and checkout with Stripe in test mode, order state handling and an admin dashboard. The goal was not a demo page — it was a working system where every click leads somewhere real, data is validated on both sides, and the codebase would survive being handed to another developer.",
    kind: "personal",
    status: "Personal project · Prototype (Stripe test mode)",
    category: "Web Development",
    serviceSlugs: ["web-development"],
    projectType: "Full-Stack Web Application",
    period: "2024 · approx. 3 months, part-time",
    role: "Solo developer — architecture, implementation and documentation",
    contribution: [
      "Designed the data model (products, variants, carts, orders) and all API routes",
      "Built the storefront, cart and checkout flow end-to-end",
      "Implemented the admin dashboard for products, inventory and order fulfilment",
      "Wrote the setup documentation and seeded a realistic demo dataset",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Prisma",
      "SQLite",
      "Stripe (test mode)",
      "NextAuth.js",
      "Zod",
      "React Hook Form",
    ],
    context:
      "I wanted a project that would force me to solve the unglamorous problems real stores face: stock accuracy, payment edge cases, guest-to-user cart migration and order lifecycles. Rather than following a tutorial store, I scoped it like client work — with a written feature list and acceptance criteria before writing code.",
    objectives: [
      "A catalog with categories, search and filtering that stays fast on mobile",
      "A cart and checkout flow with Stripe test payments and clear error states",
      "An admin dashboard for products, stock and order fulfilment — no code deploys needed",
      "Fully typed codebase with shared client/server validation schemas",
      "Responsive, keyboard-accessible interfaces throughout",
    ],
    solution:
      "I built the storefront on Next.js server components for fast catalog pages, with small client components only where interaction demands it. Carts live server-side and are referenced by a signed cookie, which lets guests shop freely and merges their cart on sign-in. Checkout runs through Stripe in test mode, and order state only advances when a verified webhook event arrives — never from the client. The admin dashboard reuses the same validation schemas, so what the admin can save is exactly what the storefront can render.",
    features: [
      {
        title: "Catalog with search & filters",
        description:
          "Category, price and availability filtering with URL-synced state so filtered views are shareable.",
      },
      {
        title: "Cart that survives sessions",
        description:
          "Server-side carts tied to a signed cookie; guest carts merge cleanly into the user cart on login.",
      },
      {
        title: "Checkout with Stripe (test mode)",
        description:
          "Payment intents with full error handling; orders confirm only via verified webhook events.",
      },
      {
        title: "Order lifecycle tracking",
        description:
          "Orders move through pending → paid → fulfilled with an event log of every state change.",
      },
      {
        title: "Admin dashboard",
        description:
          "Product CRUD, stock levels, order fulfilment and a store overview — protected by role-based access.",
      },
      {
        title: "Shared validation",
        description:
          "One set of Zod schemas validates forms in the browser and payloads on the server.",
      },
    ],
    architecture: {
      summary:
        "A classic Next.js full-stack shape: server components for read-heavy catalog pages, route handlers for the cart/checkout API, and Prisma over SQLite for storage — chosen deliberately so the prototype is portable.",
      decisions: [
        {
          title: "Prisma + SQLite first",
          detail:
            "SQLite keeps the prototype zero-ops and portable. The schema avoids SQLite-specific tricks, so migrating to PostgreSQL is a config change, not a rewrite.",
        },
        {
          title: "Webhook-driven order state",
          detail:
            "Order status never advances on client say-so. Only verified Stripe webhook events trigger transitions, with an append-only event log for auditability.",
        },
        {
          title: "Server components by default",
          detail:
            "Catalog and product pages render on the server with streaming; interactivity (cart controls, filters) is isolated in small client components.",
        },
      ],
    },
    challenges: [
      {
        challenge:
          "Guest carts and user carts could diverge after sign-in, losing items or duplicating them.",
        resolution:
          "I modelled the cart as a single server-side entity keyed by a signed cookie and wrote an explicit merge routine with idempotent quantity handling, covered by integration tests.",
      },
      {
        challenge:
          "Stripe webhooks can arrive late, out of order, or twice.",
        resolution:
          "Every webhook handler is idempotent: events are keyed and stored before processing, and state transitions only move forward along a strict lifecycle.",
      },
      {
        challenge:
          "Product imagery caused layout shift and slow loads on the catalog grid.",
        resolution:
          "Fixed-ratio image containers with next/image, responsive sizes and priority hints only for above-the-fold cards eliminated the shift entirely.",
      },
    ],
    images: [
      {
        src: "/images/project-nova-commerce.png",
        alt: "NovaCommerce storefront interface showing a product grid with teal accent buttons on a dark navy theme",
      },
    ],
    outcomes: [
      "The full purchase flow — browse, cart, checkout, order confirmation — works end-to-end in Stripe test mode",
      "The store can be administered (products, stock, orders) without touching code",
      "TypeScript strict mode and ESLint pass across the codebase with no errors",
    ],
    relatedProjects: ["pulse-crm", "support-copilot"],
    featured: true,
    isSample: true,
  },
  {
    slug: "pulse-crm",
    title: "PulseCRM — Sales Pipeline Dashboard",
    description:
      "A CRM web application prototype for tracking contacts, companies and deals through a drag-and-drop sales pipeline, with dashboard analytics.",
    overview:
      "PulseCRM is a CRM prototype built around one question: what would a small sales team actually need on a Monday morning? The answer shaped everything — a drag-and-drop pipeline you can read at a glance, contact and company records that connect to deals, and a dashboard that summarises where every opportunity stands. It remains a prototype running on sample data, built to explore the data-modelling and interaction problems CRMs genuinely have.",
    kind: "personal",
    status: "Personal project · Prototype",
    category: "CRM Solutions",
    serviceSlugs: ["crm-solutions", "web-development"],
    projectType: "Web Application (CRM)",
    period: "2024 · approx. 4 months, part-time",
    role: "Solo developer — data modelling, UI and dashboard",
    contribution: [
      "Modelled the schema for contacts, companies, pipelines, stages and deals",
      "Built the drag-and-drop pipeline with optimistic updates and rollback",
      "Implemented the dashboard charts and CSV import/export",
      "Seeded and documented a realistic demo dataset",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "dnd-kit",
      "Recharts",
      "Zod",
      "React Hook Form",
    ],
    context:
      "Most small businesses I spoke with were managing sales in spreadsheets — powerful but silent: nothing reminds you to follow up, and nothing stops two people editing the same row. I built PulseCRM to understand those problems from the inside before offering CRM setup as a service.",
    objectives: [
      "A pipeline view where deals move between stages with drag-and-drop and nothing is ever silently lost",
      "Contact and company records that link cleanly to deals and activity history",
      "A dashboard answering 'what changed and what needs attention' in five seconds",
      "Import/export so real spreadsheet data could move in and out safely",
    ],
    solution:
      "The core of the app is a normalised pipeline model — pipelines contain stages, stages contain deals, and deals reference contacts and companies rather than duplicating them. The board uses optimistic drag-and-drop: the UI updates instantly, the request is persisted in the background, and a failed request rolls the card back with a visible error. Analytics are computed on the server from the same validated data the board shows, so the dashboard can never disagree with the pipeline.",
    features: [
      {
        title: "Drag-and-drop pipeline",
        description:
          "Kanban-style board with optimistic updates, rollback on failure and keyboard-accessible stage moves as an alternative.",
      },
      {
        title: "Contacts & companies",
        description:
          "Linked records with deal history, notes and owner assignment — no duplicated data.",
      },
      {
        title: "Deal activity timeline",
        description:
          "Every note, stage change and edit is timestamped, so deal history is auditable.",
      },
      {
        title: "Dashboard analytics",
        description:
          "Pipeline value by stage, win/loss breakdown and recently-updated deals, computed server-side.",
      },
      {
        title: "CSV import & export",
        description:
          "Import contacts and deals with validation reports; export back to CSV any time.",
      },
    ],
    architecture: {
      summary:
        "Next.js app with a PostgreSQL database accessed through Prisma, server-computed analytics, and a small client-side interaction layer for the board.",
      decisions: [
        {
          title: "Normalised pipeline schema",
          detail:
            "Stages belong to pipelines and deals belong to stages, which makes custom pipelines straightforward without per-client schema hacks.",
        },
        {
          title: "Optimistic UI with rollback",
          detail:
            "The board feels instant, but every move is persisted and reversible — trust matters more than speed in a CRM.",
        },
        {
          title: "Server-computed analytics",
          detail:
            "Chart data derives from the same queries that power list views, preventing dashboard/pipeline drift.",
        },
      ],
    },
    challenges: [
      {
        challenge:
          "Rapid dragging produced overlapping stage-change requests with unpredictable ordering.",
        resolution:
          "I serialised moves per deal with request sequencing and last-write-wins on the client, while the server validates stage membership before persisting.",
      },
      {
        challenge:
          "Imported spreadsheets contained duplicates and inconsistent company names.",
        resolution:
          "The importer normalises names, reports suspected duplicates for review, and never silently merges records.",
      },
    ],
    images: [
      {
        src: "/images/project-pulse-crm.png",
        alt: "PulseCRM dashboard showing a kanban sales pipeline with deal cards and teal analytics highlights",
      },
    ],
    outcomes: [
      "The prototype runs smoothly against a seeded dataset of ~200 contacts and deals",
      "CSV import/export round-trips cleanly with validation reports at every step",
      "The board, records and dashboard stay consistent because they share one validated data model",
    ],
    relatedProjects: ["nova-commerce", "campushub"],
    featured: true,
    isSample: true,
  },
  {
    slug: "campushub",
    title: "CampusHub — Event Registration Portal",
    description:
      "An internal event registration portal built during a web development internship: event listings, capacity-aware sign-ups and an admin approval view.",
    overview:
      "CampusHub was built during my web development internship for a student organisation that was coordinating events through spreadsheets and group chats. As the intern responsible for the registration module, I built the event listing and sign-up flow, worked with my mentor on the capacity-checking endpoints, and wrote the handover documentation. Auth and deployment were handled by other team members.",
    kind: "internship",
    status: "Internship project · Delivered to internal team",
    category: "Web Development",
    serviceSlugs: ["web-development"],
    projectType: "Web Application",
    period: "Internship · 2021 — 2022",
    role: "Frontend & registration module developer — mentored, within a 4-person team",
    contribution: [
      "Built the event listing and registration UI in React against the team's API design",
      "Implemented the capacity-check and confirmation endpoints with mentor review",
      "Added client- and server-side validation with clear error messaging",
      "Wrote the setup and handover documentation used by the organisation",
    ],
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MySQL",
      "JWT auth (team-built)",
      "Nodemailer (dev notifications)",
    ],
    context:
      "Event sign-ups lived in shared spreadsheets: overbooking happened when two organisers edited simultaneously, and attendance tracking meant copy-pasting names. The organisation needed a simple portal where capacity was enforced automatically.",
    objectives: [
      "Students could register in under a minute, on mobile",
      "Capacity limits enforced automatically — no overbooking, ever",
      "Organisers could approve, reject and export attendee lists",
      "The handover had to be possible without me in the room",
    ],
    solution:
      "Registration requests are validated in the browser for immediate feedback and again on the server as the source of truth. Capacity is enforced with atomic conditional updates at the database level, so two simultaneous submissions can never both claim the last seat. Confirmation emails are sent through a development-friendly notifier, and organisers get a straightforward approval view with CSV export.",
    features: [
      {
        title: "Event listings",
        description:
          "Filterable event cards with dates, locations and live remaining-capacity indicators.",
      },
      {
        title: "Capacity-aware registration",
        description:
          "Atomic seat claiming that makes overbooking structurally impossible.",
      },
      {
        title: "Admin approval view",
        description:
          "Approve or reject registrations in bulk, with attendee CSV export.",
      },
      {
        title: "Email confirmations",
        description:
          "Registration and decision notifications with a clean dev-mode fallback.",
      },
    ],
    challenges: [
      {
        challenge:
          "Two registrations submitted simultaneously could both pass a naive 'seats remaining' check.",
        resolution:
          "My mentor and I moved the check into a single atomic conditional UPDATE — the database grants the last seat exactly once.",
      },
      {
        challenge:
          "Event dates stored without timezones shifted by a day for some users.",
        resolution:
          "We standardised on storing UTC instants and rendering in the viewer's locale, which I then covered with tests around midnight boundaries.",
      },
    ],
    images: [
      {
        src: "/images/project-campushub.png",
        alt: "CampusHub event portal with a clean list of event cards and teal register buttons",
      },
    ],
    outcomes: [
      "The portal was used for two internal trial events with no overbooking incidents",
      "Registration errors reported by organisers dropped compared to the spreadsheet flow",
      "Handover documentation allowed the organisation to run events without developer support",
    ],
    relatedProjects: ["nova-commerce"],
    featured: false,
    isSample: true,
  },
  {
    slug: "support-copilot",
    title: "SupportFlow — AI Support Assistant",
    description:
      "An AI chat assistant prototype that answers customer questions strictly from a curated knowledge base, streams responses in real time, and escalates anything it can't verify.",
    overview:
      "SupportFlow is a prototype AI support assistant built around a strict design rule: it may only answer from the curated knowledge base it is given — never from general world knowledge. Answers cite their source, conversations stream in real time, and questions it cannot answer confidently are logged for human review and offered a handoff instead of a guess. It's the embodiment of how I think small businesses should adopt AI: narrow, grounded and honest.",
    kind: "personal",
    status: "Personal project · Prototype",
    category: "AI Automation",
    serviceSlugs: ["ai-automation", "web-development"],
    projectType: "AI Chat & Automation",
    period: "2025 · approx. 6 weeks, part-time",
    role: "Solo developer — retrieval design, prompt engineering, interface",
    contribution: [
      "Designed the retrieval-grounded answering pipeline and escalation policy",
      "Built the streaming chat interface with source citations",
      "Implemented the admin log of unanswered questions for knowledge-base improvement",
      "Created a small evaluation set to measure answer quality before changes",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "OpenAI-compatible LLM API",
      "Embedding-based retrieval",
      "Streaming responses",
      "Tailwind CSS",
    ],
    context:
      "Small support teams answer the same handful of questions daily. Generic chatbots promise to fix this but often hallucinate confidently — which is worse than no bot at all. I wanted to see how far a strictly-grounded assistant could go while remaining trustworthy.",
    objectives: [
      "Answers grounded exclusively in the curated knowledge base, with sources shown",
      "Low perceived latency via streaming responses",
      "A clear escalation path when the assistant doesn't know",
      "An admin loop: every unanswered question becomes a knowledge-base to-do",
    ],
    solution:
      "Each user question is embedded and matched against the knowledge base; only chunks above a similarity threshold are given to the model as context, with instructions to answer only from that context and to say it doesn't know otherwise. Responses stream token-by-token for perceived speed. Anything flagged as uncertain is logged in the admin view with the failed retrieval context, so the knowledge base improves where reality demands it.",
    features: [
      {
        title: "Grounded answering",
        description:
          "The model only receives retrieved knowledge-base passages and must cite what it uses.",
      },
      {
        title: "Honest escalation",
        description:
          "When retrieval confidence is low, the assistant says so and offers a human handoff instead of guessing.",
      },
      {
        title: "Streaming chat widget",
        description:
          "Token-by-token responses with typing indicators and conversation memory.",
      },
      {
        title: "Unanswered-question log",
        description:
          "Admins see exactly what the assistant couldn't answer, with retrieval context, to grow the knowledge base.",
      },
      {
        title: "Lead capture",
        description:
          "Escalated conversations can collect an email address for follow-up.",
      },
    ],
    architecture: {
      summary:
        "A retrieval-first pipeline: embed → retrieve → constrain → stream. The LLM is treated as a language layer over verified content, not as a source of truth.",
      decisions: [
        {
          title: "Retrieval-grounded prompting",
          detail:
            "System prompts hard-restrict the model to provided passages. This traded some answer breadth for something more important: trustworthiness.",
        },
        {
          title: "Streaming by default",
          detail:
            "First-token latency matters more than total time for chat UX; streaming plus optimistic UI keeps the assistant feeling responsive.",
        },
        {
          title: "Evaluation before iteration",
          detail:
            "A small eval set of questions with known-good answers gates prompt and retrieval changes, so 'improvements' are measurable.",
        },
      ],
    },
    challenges: [
      {
        challenge:
          "The model occasionally blended retrieved facts with plausible general knowledge.",
        resolution:
          "I tightened retrieval thresholds, restructured prompts to require citations, and added an eval step — the escalation path catches what remains.",
      },
      {
        challenge:
          "Cold-start responses felt slow on long knowledge-base lookups.",
        resolution:
          "Streaming responses, a lighter embedding model for retrieval, and short-term caching of frequent questions cut perceived latency substantially.",
      },
    ],
    images: [
      {
        src: "/images/project-support-copilot.png",
        alt: "SupportFlow AI chat interface with conversation bubbles and a glowing teal assistant avatar",
      },
    ],
    outcomes: [
      "The prototype correctly answered every knowledge-base question in the internal eval set, and escalated the rest by design",
      "Zero ungrounded answers in the final eval run — the strict retrieval policy held",
      "The admin log surfaced real knowledge-base gaps after the first informal user tests",
    ],
    relatedProjects: ["nova-commerce", "pulse-crm"],
    featured: true,
    isSample: true,
  },
];

/* ------------------------------------------------------------------ */
/* Queries                                                             */
/* ------------------------------------------------------------------ */

export function getAllProjects(): ProjectRecord[] {
  return projects;
}

export function getFeaturedProjects(): ProjectRecord[] {
  return projects.filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): ProjectRecord | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getProjectsBySlugs(slugs: string[]): ProjectRecord[] {
  return slugs
    .map((slug) => getProjectBySlug(slug))
    .filter((project): project is ProjectRecord => Boolean(project));
}

export function getAllProjectSlugs(): string[] {
  return projects.map((project) => project.slug);
}

export function getProjectCategories(): string[] {
  return Array.from(new Set(projects.map((project) => project.category)));
}

export function getAllProjectTechnologies(): string[] {
  return Array.from(
    new Set(projects.flatMap((project) => project.technologies))
  ).sort();
}

export const projectKindLabels: Record<ProjectRecord["kind"], string> = {
  professional: "Professional work",
  internship: "Internship project",
  personal: "Personal project",
  prototype: "Prototype",
};
