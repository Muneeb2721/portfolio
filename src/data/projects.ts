import type { ProjectRecord } from "./types";

/* ================================================================== */
/* Projects — Muneeb Nadeem (genuine work only)                        */
/*                                                                     */
/* Three verified projects. HL Central and Vantage are internal        */
/* professional products: they are presented as case studies with      */
/* intentionally high-level, non-confidential detail and are NOT       */
/* public demos. SSGMindForge is an independently delivered agency     */
/* website. No invented metrics, testimonials or demo links.           */
/* ================================================================== */

export const projects: ProjectRecord[] = [
  {
    slug: "hl-central",
    title: "HL Central — Internal Task-Management Platform",
    description:
      "Internal task-management platform whose Amazon Exclusives module monitors Amazon listings and records changes — 17 alert types, automatic alert-to-task workflows, alert history and a reliable background email queue.",
    overview:
      "HL Central is an internal task-management web application used for day-to-day operations. Its Amazon Exclusives module — my work — monitors Amazon listings and records changes: listings are watched in groups (or individually) across marketplaces, and every detected change is captured in an alert history with its type, ASIN, group and detail. Urgent alert types become tasks automatically through per-type templates and role assignment; routine ones are collected into daily digest tasks. Around the module sit alert-group configuration, an alert task setup screen, Google sign-in, and a background email queue with retries and failed-email tracking that generates HTML and plain-text mail. The core task-management platform was built by another contributor — this case study covers the Amazon Exclusives module and the features around it. HL Central is internal and authentication-protected; the screenshots below show the real interface populated with dummy data and test tasks created during development.",
    kind: "professional",
    status: "Professional work · Internal product (authentication required)",
    category: "Web Development",
    serviceSlugs: ["web-development"],
    projectType: "Full-Stack Web Application (Internal)",
    period: "August 2026 — Present · Ongoing",
    role: "Associate Web Developer — built the Amazon Exclusives module and related platform features",
    contribution: [
      "Built the Amazon Exclusives monitoring module with 17 alert types",
      "Alert Groups configuration and a filterable alert history log",
      "Automatic alert-to-task workflows and daily digest tasks",
      "Google sign-in",
      "Background email queue with retries and failed-email tracking",
      "HTML and plain-text email generation",
      "Task-specific attributes — Alert Group and Alert Type on alert-generated tasks",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "React Router",
      "Node.js",
      "Express",
      "Prisma",
      "PostgreSQL",
      "BullMQ",
      "Redis",
    ],
    techGroups: [
      { group: "Frontend", items: ["React", "TypeScript", "Vite", "React Router"] },
      { group: "Backend", items: ["Node.js", "Express"] },
      { group: "Database", items: ["PostgreSQL", "Prisma"] },
      { group: "Queues & background", items: ["Redis", "BullMQ"] },
    ],
    context:
      "The team manages Amazon listings where small changes matter: a suppressed listing, a lost Buy Box or a price move can each need action the same day. Watching listings by hand doesn't scale and still misses things. The Amazon Exclusives module closes that gap — it watches the ASINs the team chooses, records exactly what changed, and turns the right changes into assigned work instead of leaving someone to notice. The core task-management platform it lives on was built by another contributor.",
    objectives: [
      "Listing changes are detected and recorded automatically — type, ASIN, group and detail captured every time",
      "Urgent changes become tasks immediately; routine ones roll up into daily digest tasks",
      "Alert history stays filterable, searchable and exportable as it grows",
      "Email delivery is dependable — queued, retried, and tracked when it fails",
      "Monitoring can be paused and resumed without losing configuration or history",
    ],
    solution:
      "The Amazon Exclusives module sits on top of HL Central's existing task platform. Teams group the ASINs they care about — per marketplace (USA/Canada) or watched individually — and scheduled checks walk Amazon's listing data page by page, paced to respect API rate limits. Each check compares what it finds against the group's configured alert types — 17 of them, from listing suppression and Buy Box changes to content edits (title, image, description, bullet points, dimensions) and competitive-price comparisons against our HL price — and records every genuine change to the alert history. Alert types map to task templates with role assignment: urgent types create tasks immediately, routine types roll up into daily digest tasks, and every alert-generated task carries Alert Group and Alert Type attributes. Emails are generated in HTML and plain text and delivered through a Redis-backed BullMQ queue with retries and failed-email tracking. Monitoring can be paused per group or entirely without losing configuration, and the tasks workspace offers a read-only mode for safe review.",
    features: [
      {
        title: "17 alert types per group",
        description:
          "Listing suppression, Buy Box lost and won, seller and price movements, category and brand changes, content edits (title, image, description, bullet points, dimensions) and competitive-price comparisons — each configurable Off, Daily or Immediate.",
      },
      {
        title: "Alert Groups configuration",
        description:
          "ASINs grouped per marketplace (USA/Canada) or watched individually, with bulk import & replace, list export and Active/Inactive control.",
      },
      {
        title: "Alert history log",
        description:
          "Every recorded change lands in a filterable log — by date and time, alert type and group — with search and export.",
      },
      {
        title: "Alert-to-task automation",
        description:
          "Alert types map to task templates with role assignment; urgent types create tasks immediately, routine types become daily digest tasks.",
      },
      {
        title: "Reliable email pipeline",
        description:
          "A background queue with retries and failed-email tracking delivers emails generated in both HTML and plain-text formats.",
      },
      {
        title: "Task-specific attributes",
        description:
          "Alert-generated tasks carry Alert Group and Alert Type attributes, tying every task back to the change that created it.",
      },
      {
        title: "Google sign-in",
        description:
          "Team members sign in with their Google accounts.",
      },
      {
        title: "Competitive Price alerts — in testing",
        description:
          "The competitive-price alert types are implemented and currently in testing; they are identified as such rather than presented as settled.",
      },
    ],
    architecture: {
      summary:
        "An internal full-stack application: a React + TypeScript frontend built with Vite and React Router over a Node.js/Express API with PostgreSQL via Prisma; BullMQ on Redis runs scheduled monitoring checks, alert processing and the background email queue. The core task-management platform was built by another contributor — the Amazon Exclusives module and its supporting features are my work. Described at a high level only: it is a private internal product.",
      decisions: [
        {
          title: "Background work on queues",
          detail:
            "Monitoring checks, alert processing and email delivery run as BullMQ workers on Redis, so slow or failing Amazon API and email calls retry in the background without blocking the app or losing events.",
        },
        {
          title: "Alert history as a first-class record",
          detail:
            "Every detected change is stored with its type, ASIN, group, detail and timestamp, keeping the log filterable and exportable as it accumulates.",
        },
        {
          title: "Additive module boundaries",
          detail:
            "The Exclusives module extends the existing task platform instead of replacing any of it: alerts become ordinary tasks through templates and role assignment, and task data gains Alert Group and Alert Type attributes.",
        },
      ],
    },
    challenges: [
      {
        challenge:
          "Amazon returns listing data in pages, and monitoring many ASINs means walking page after page without missing or double-counting changes.",
        resolution:
          "Checks page through listing results systematically and record only genuine state changes, so repeated runs don't flood the alert history with duplicates.",
      },
      {
        challenge:
          "The Amazon API enforces request limits, and naive checks would exhaust them or fail mid-run.",
        resolution:
          "Monitoring paces its requests to respect rate limits and handles throttled or partial responses, so a run completes or retries cleanly instead of losing data.",
      },
      {
        challenge:
          "Automated checks run against live listing data, and a mistake could write where it should only read.",
        resolution:
          "The module interacts with Amazon read-only — it observes and records; nothing is written back. The tasks workspace also offers an explicit read-only mode for safe review.",
      },
      {
        challenge:
          "Every run can surface many changes, and the alert log must stay fast and useful as history accumulates.",
        resolution:
          "Alerts are stored as structured records — type, ASIN, group, detail, timestamp — with date/type/group filters, search and export on top, so the log stays navigable at thousands of entries.",
      },
      {
        challenge:
          "The team needs to stop automated checks — per group or overall — without losing configuration or history.",
        resolution:
          "Groups can be set Active/Inactive and automatic checks can be paused entirely, resuming later with setup and history intact.",
      },
      {
        challenge:
          "Alert emails sent inline with requests can fail silently when email providers are slow or unavailable.",
        resolution:
          "Emails go through a Redis-backed BullMQ queue with retries and failed-email tracking, generated in both HTML and plain text so they render consistently across clients.",
      },
    ],
    images: [
      {
        src: "/images/hl-central-exclusives-overview.png",
        alt: "HL Central Exclusives monitoring overview showing alert totals for the past 24 hours, ASINs monitored and the alert-group table",
        caption:
          "Exclusives monitoring — alert totals for the past 24 hours, ASINs monitored and the alert-group table. New alert groups are created from this screen.",
        variant: "screenshot",
        frame: "wide",
        objectPosition: "top",
        width: 1920,
        height: 949,
      },
      {
        src: "/images/hl-central-alert-groups-editor.png",
        alt: "Alert Groups editor showing group name, ASIN membership with bulk import and export, and per-alert-type Off, Daily and Immediate settings",
        caption:
          "Alert Groups editor — group listing state, ASIN membership with bulk import and export, and per-alert-type Off / Daily / Immediate settings across all 17 alert types.",
        variant: "screenshot",
        objectPosition: "top",
        width: 1920,
        height: 1692,
      },
      {
        src: "/images/hl-central-alert-log.png",
        alt: "Exclusives Alert Log showing a filterable history of recorded alerts with alert type, ASIN, group and change detail",
        caption:
          "Exclusives Alert Log — filterable history of recorded alerts by date, alert type and group, with search and export.",
        variant: "screenshot",
        objectPosition: "top",
        width: 1920,
        height: 3784,
      },
      {
        src: "/images/hl-central-alert-task-setup.png",
        alt: "Alert Task Setup screen showing the task template and role assignment used for each alert type",
        caption:
          "Alert Task Setup — the task template and role assignment used for each alert type, shared across every alert group.",
        variant: "screenshot",
        objectPosition: "top",
        width: 1920,
        height: 1818,
      },
      {
        src: "/images/hl-central-task-details.png",
        alt: "Task details page showing Alert Group and Alert Type attributes on an alert-generated task",
        caption:
          "Task details — alert-generated tasks carry Alert Group and Alert Type attributes alongside the platform's standard task fields.",
        variant: "screenshot",
        objectPosition: "top",
        width: 1920,
        height: 1716,
      },
      {
        src: "/images/hl-central-group-panel.png",
        alt: "Group detail panel showing a group's alert summary by type for the past 24 hours with the latest recorded changes",
        caption:
          "Group detail panel — a group's alert summary by type for the past 24 hours with the latest recorded changes.",
        variant: "screenshot",
        objectPosition: "top",
        width: 1920,
        height: 949,
      },
      {
        src: "/images/hl-central-tasks-list.png",
        alt: "All-tasks view showing List, Kanban, Calendar and Gantt views with read-only mode and duty-mismatch filtering",
        caption:
          "All-tasks view — List, Kanban, Calendar and Gantt views with read-only mode and duty-mismatch filtering.",
        variant: "screenshot",
        objectPosition: "top",
        width: 1920,
        height: 2386,
      },
    ],
    screenshotNote:
      "Screenshots show the real interface populated with dummy data and test tasks created during development — they demonstrate the implemented interface and workflows, and are not evidence of production deployment or business impact.",
    outcomes: [
      "The Amazon Exclusives module monitors grouped ASINs across 17 alert types, with per-type Off / Daily / Immediate control",
      "Alerts become assigned tasks automatically, with daily digest tasks for routine types",
      "Every change is recorded to a filterable, searchable, exportable alert history",
      "Email delivery runs through a retried, tracked background queue in HTML and plain text",
      "Competitive Price alert types are implemented and in testing; screenshots show development and test data, not production records",
    ],
    relatedProjects: ["vantage", "ssgmindforge"],
    featured: true,
    isSample: false,
  },
  {
    slug: "vantage",
    title: "Vantage — Internal Real-Estate Acquisitions Platform",
    description:
      "Internal real-estate acquisitions platform for Ridgehill Holdings — one workspace for finding, researching and evaluating New York City properties, combining listings, public records, investment numbers and AI research reports.",
    overview:
      "Vantage is an internal real-estate acquisitions platform for Ridgehill Holdings: the company's single workspace for finding, researching and evaluating New York City properties to buy. It collects listings and public records — tax, ownership, building permits, violations and neighborhood trends — runs the investment numbers, and uses AI to produce research reports, so the team can decide faster and with better information. My work took place inside this larger, existing product: reworking the neighborhood research section, restoring access to the listing-review screen, reshaping data safely, unblocking releases and carrying client requests from ticket to release. Vantage is private and confidential — this case study stays deliberately high-level, and the interface screenshots it includes are shown with synthetic demonstration data rather than real records.",
    kind: "professional",
    status: "Professional work · Private product (confidential — no public demo)",
    category: "Web Development",
    serviceSlugs: ["web-development"],
    projectType: "Full-Stack Web Application (Private)",
    period: "Professional engagement",
    role: "Software Engineer — feature work, fixes and delivery within the existing platform",
    contribution: [
      "Neighborhood analysis — reworked the neighborhood research section so it loads by itself and gives clear, sourced trends on crime, development and household income, including city building-permit data",
      "Access and reliability — fixed a permissions problem that was blocking the team's listing-review screen",
      "Data changes — wrote database updates that safely reshape existing data without losing any records",
      "Security and releases — fixed security warnings that were blocking every release, and managed getting work onto the test site through automated checks",
      "End-to-end delivery — took client requests from ticket through planning, building, testing, review and release",
    ],
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Docker",
      "GitHub Actions",
    ],
    context:
      "Buying the right property in New York City means pulling together scattered information — listings, tax and ownership records, building permits, violations and neighborhood trends — and then running the numbers on each candidate. Vantage centralises all of it in one acquisitions workspace, with AI-produced research reports layered on top. It is a mature product built and maintained by a larger team — my contribution was targeted feature work and fixes within it, not a rebuild.",
    objectives: [
      "Neighborhood research loads by itself and states where its figures come from",
      "The team's listing-review screen is accessible to everyone who needs it",
      "Existing data can be reshaped without losing a single record",
      "Releases are no longer blocked by security warnings, and changes reach the test site through automated checks",
    ],
    solution:
      "Working across the React/Next.js frontend and the Python/FastAPI backend over PostgreSQL, I reworked the neighborhood research section to load independently — so it renders on its own schedule with clearly sourced trends on crime, development and household income, adding city building-permit data to the picture. I fixed a permissions problem that was blocking the team's listing-review screen, and wrote database updates that reshape existing data without losing any records. On the release side, I fixed the security warnings that were blocking every release and managed getting work onto the test site through automated checks. Day to day, I took client requests from ticket through planning, building, testing and review to release.",
    features: [
      {
        title: "Self-loading neighborhood research",
        description:
          "The neighborhood section loads on its own and presents sourced trends on crime, development and household income — including city building-permit data.",
      },
      {
        title: "Reliable listing-review access",
        description:
          "A permissions problem blocking the team's listing-review screen was found and fixed.",
      },
      {
        title: "Lossless data reshaping",
        description:
          "Database updates reshape existing records safely — no data lost in the process.",
      },
      {
        title: "Unblocked release pipeline",
        description:
          "Security warnings that stopped every release were fixed, and work reaches the test site through automated checks.",
      },
      {
        title: "Ticket-to-release delivery",
        description:
          "Client requests move from ticket through planning, building, testing and review to release.",
      },
      {
        title: "Acquisitions workspace context",
        description:
          "Vantage itself collects listings and public records, runs the investment numbers and produces AI research reports — a capability of the product I worked within, not a system I built.",
      },
    ],
    architecture: {
      summary:
        "A private full-stack product: a React/Next.js frontend with TypeScript over a Python/FastAPI backend with PostgreSQL, deployed with Docker and GitHub Actions, with AI-produced research reports among its capabilities. Architecture is described at a high level only — the platform and its data belong to Ridgehill Holdings.",
      decisions: [
        {
          title: "Improvements inside the existing product",
          detail:
            "The value of this work came from making a larger product simpler and more dependable — not from replacing it. Changes were scoped to fit the existing architecture.",
        },
        {
          title: "Confidentiality by design",
          detail:
            "The interface screenshots in this case study are shown with synthetic demonstration data — no client records, internal company information or sensitive implementation details are exposed.",
        },
      ],
    },
    challenges: [
      {
        challenge:
          "Security warnings were blocking every release, leaving work with no dependable path to the test site.",
        resolution:
          "I fixed the warnings and managed getting work onto the test site through automated checks, so releases move again.",
      },
      {
        challenge:
          "A permissions problem was blocking the team's listing-review screen.",
        resolution:
          "I traced and fixed the permissions issue, restoring reliable access to the review workflow.",
      },
      {
        challenge:
          "Existing data had to be reshaped for new features without risking any records.",
        resolution:
          "I wrote database updates that safely reshape the existing data — no records lost.",
      },
    ],
    images: [
      {
        src: "/images/vantage-dashboard.png",
        alt: "Vantage dashboard showing triage counts, pipeline stages, ranked property arrivals and deals in motion",
        caption:
          "Main application dashboard — triage queue, pipeline stages and ranked property arrivals.",
        variant: "screenshot",
        frame: "standard",
        objectPosition: "top",
        width: 1920,
        height: 1828,
      },
      {
        src: "/images/vantage-property-ai-research.png",
        alt: "AI Research tab of a property record, with explicit on-demand research controls and a read-only run history",
        caption:
          "AI Research tab — explicit, on-demand property and owner research with a read-only run history.",
        variant: "screenshot",
        objectPosition: "top",
        width: 1920,
        height: 1728,
      },
      {
        src: "/images/vantage-property-neighborhood.png",
        alt: "Neighborhood tab showing sourced income, rent, reported-complaints and development-pipeline indicators",
        caption:
          "Neighborhood tab — sourced income, complaints and development indicators for the surrounding area.",
        variant: "screenshot",
        objectPosition: "top",
        width: 1920,
        height: 2958,
      },
      {
        src: "/images/vantage-property-ownership.png",
        alt: "Ownership tab showing owner of record, sales history and landlord portfolio sections",
        caption:
          "Ownership tab — owner of record, sales history and portfolio associations.",
        variant: "screenshot",
        objectPosition: "top",
        width: 1977,
        height: 2370,
      },
    ],
    screenshotNote:
      "Screenshots show the production interface populated with synthetic demonstration data — the properties, records and figures visible are illustrative examples, not real listings.",
    outcomes: [
      "Neighborhood research loads by itself with sourced trends on crime, development and household income, including city building-permit data",
      "The team's listing-review screen is accessible again after the permissions fix",
      "Existing data has been reshaped safely, without losing records",
      "Releases are unblocked, and changes reach the test site through automated checks",
      "Case-study detail is intentionally kept high-level to protect confidential information",
    ],
    relatedProjects: ["hl-central", "ssgmindforge"],
    featured: true,
    isSample: false,
  },
  {
    slug: "ssgmindforge",
    title: "SSGMindForge — Agency Website",
    description:
      "Agency portfolio website delivered independently from design interpretation to finished code in 10 working days, built with Next.js and Tailwind CSS.",
    overview:
      "SSGMindForge is a professional agency website created to present the company's services, showcase its work and establish a credible digital presence. I was responsible for the entire implementation: interpreting the approved design, building the complete website with Next.js and Tailwind CSS, integrating the required APIs and delivering the finished product in 10 working days — without relying on automation. It is the clearest example in this portfolio of independent, design-to-code delivery under a tight timeline.",
    kind: "professional",
    status: "Professional work · Delivered independently",
    category: "Web Development",
    serviceSlugs: ["web-development"],
    projectType: "Agency Website (Design to Code)",
    period: "Delivered in 10 working days",
    role: "Solo developer — design interpretation, frontend implementation, API integration and delivery",
    contribution: [
      "Independently handled the project from design through implementation and delivery",
      "Translated the approved design into a complete website",
      "Implemented the frontend with Next.js and Tailwind CSS",
      "Integrated the required APIs",
      "Delivered the project in 10 working days without relying on automation",
    ],
    technologies: ["Next.js", "Tailwind CSS", "Figma", "API integration"],
    context:
      "The agency needed a professional website that presents its services and work credibly. The design was approved in Figma; everything between that design and a live, working website was my responsibility — handled alone, on an agreed deadline.",
    objectives: [
      "A complete, professional website presenting the agency's services and work",
      "Faithful design-to-code implementation of the approved design",
      "Working API integrations where the site needs them",
      "Delivery within the agreed timeline — 10 working days",
    ],
    solution:
      "The site was built with Next.js and Tailwind CSS, translating the approved Figma design into responsive, reusable components section by section. The required API integrations were implemented and verified as part of the build. Working alone kept the feedback loop short: design interpretation questions were resolved directly, increments were completed daily, and the full website was delivered from design to code in 10 working days without relying on automation.",
    features: [
      {
        title: "Design-to-code implementation",
        description:
          "The approved design was translated into a complete, responsive website.",
      },
      {
        title: "Frontend implementation",
        description:
          "Built with Next.js and Tailwind CSS for fast pages and consistent styling.",
      },
      {
        title: "API integrations",
        description:
          "The integrations the site relies on were implemented and verified during the build.",
      },
      {
        title: "Independent delivery",
        description:
          "One developer carried the project from design interpretation to delivery — no automation shortcuts.",
      },
    ],
    challenges: [
      {
        challenge:
          "A 10-working-day timeline left no room for scope drift or rework.",
        resolution:
          "I locked the design interpretation early, built in tight daily increments and delivered the complete website on schedule — independently and without automation.",
      },
    ],
    images: [
      {
        src: "/images/project-ssgmindforge.png",
        alt: "Abstract illustration representing a modern agency website — browser window with hero sections and layout blocks in teal on dark navy",
      },
    ],
    outcomes: [
      "The complete agency website was delivered from design to code in 10 working days",
      "The entire implementation — design interpretation, frontend, API integration and delivery — was handled independently",
      "No business results, visitor statistics or testimonials are claimed: the delivery itself is the record",
    ],
    relatedProjects: ["hl-central", "vantage"],
    featured: true,
    isSample: false,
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
