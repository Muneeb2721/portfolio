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
      "Internal full-stack task-management platform that monitors Amazon product-listing changes and converts relevant alerts into automatically assigned tasks.",
    overview:
      "HL Central is a full-stack task-management platform used by internal teams. The platform watches Amazon product listings and price changes, and turns relevant alerts into tasks that are automatically assigned — so the team responds to marketplace changes instead of manually watching for them. I work on HL Central as an Associate Web Developer, contributing features end to end: from planning and requirements clarification with the client through staging, testing and production releases on Render. It is an internal, authentication-protected product — this case study describes the work without exposing private data.",
    kind: "professional",
    status: "Professional work · Internal product (authentication required)",
    category: "Web Development",
    serviceSlugs: ["web-development", "ai-automation"],
    projectType: "Full-Stack Web Application (Internal)",
    period: "August 2026 — Present · Ongoing",
    role: "Associate Web Developer — contributing features end to end within the platform",
    contribution: [
      "Deliver features from planning and requirements clarification through release",
      "Integrated Amazon Selling Partner API functionality to monitor product listings and price changes",
      "Implemented workflows that turn listing alerts into automatically assigned tasks",
      "Built secure admin access and responsive interfaces",
      "Built a queued email system for reliable notifications",
      "Collaborate directly with the client to clarify requirements, business rules and edge cases",
      "Test functionality before release",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "BullMQ",
      "Docker",
      "Render",
      "Amazon Selling Partner API",
    ],
    context:
      "Teams that sell on Amazon need to react quickly when listings or prices change — but watching the marketplace manually doesn't scale, and raw notifications still leave someone to decide who acts. HL Central closes that gap: relevant listing changes become tasks with owners. The platform is developed for and with the client, so requirements, business rules and edge cases are clarified in direct collaboration rather than guessed.",
    objectives: [
      "Relevant Amazon listing and price changes become tasks automatically — with the right owner",
      "Administrative access is secure and clearly separated from team access",
      "Email notifications are delivered reliably through a queue instead of ad-hoc sends",
      "Interfaces remain responsive on the screen sizes the team actually uses",
    ],
    solution:
      "The frontend is built with React and TypeScript, while Node.js and Express serve the API layer over PostgreSQL, modelled with Prisma. Amazon Selling Partner API functionality monitors product listings and price changes; when something relevant happens, Redis-backed BullMQ queues process the alert and create an automatically assigned task, and the same queueing infrastructure powers the email system so notifications go out reliably even under load. Admin access is protected separately, and interfaces are built responsive from the start. I contribute features across this whole surface, from requirements through testing to production releases on Render.",
    features: [
      {
        title: "Amazon Selling Partner API integration",
        description:
          "Monitors product listings and price changes so the team reacts to real marketplace events.",
      },
      {
        title: "Alert-to-task automation",
        description:
          "Relevant alerts are converted into automatically assigned tasks — no manual triage step.",
      },
      {
        title: "Secure admin access",
        description:
          "Administrative functionality is protected with dedicated access control.",
      },
      {
        title: "Queued email system",
        description:
          "Emails are sent through a queue with retries, keeping delivery reliable and out of the request path.",
      },
      {
        title: "Responsive interfaces",
        description:
          "Task management works properly across the devices the team uses.",
      },
      {
        title: "End-to-end feature delivery",
        description:
          "Features move from planning and requirements clarification through staging, testing and production releases on Render.",
      },
    ],
    architecture: {
      summary:
        "A React/TypeScript frontend over a Node.js/Express API with PostgreSQL via Prisma; Redis and BullMQ handle alert processing and email delivery as background work; Docker keeps environments consistent and the platform is deployed on Render. Described at this level deliberately — it is a private internal product.",
      decisions: [
        {
          title: "Queues for alert processing",
          detail:
            "Turning alerts into tasks and sending email happen through BullMQ workers backed by Redis, so slow or failing external calls can retry without blocking the app or losing events.",
        },
        {
          title: "PostgreSQL modelled with Prisma",
          detail:
            "A relational database with typed access keeps tasks, users and assignments consistent — the data here is operational, not throwaway.",
        },
        {
          title: "Docker + Render deployments",
          detail:
            "Features pass through staging and testing before production releases, keeping the release path predictable.",
        },
      ],
    },
    challenges: [
      {
        challenge:
          "Turning a raw listing alert into the right task for the right person depends on business rules that aren't obvious from the outside.",
        resolution:
          "I collaborate directly with the client to clarify requirements, business rules and edge cases before building, so the automation assigns work the way the team actually operates.",
      },
      {
        challenge:
          "Emails sent inline with requests can fail silently when external providers are slow or unavailable.",
        resolution:
          "A queued email system (Redis + BullMQ) moves sending into background workers with retries — delivery becomes observable and dependable.",
      },
    ],
    images: [
      {
        src: "/images/project-hl-central.png",
        alt: "Abstract illustration representing a task-management platform with board columns, task cards and a check mark in teal on dark navy",
      },
    ],
    outcomes: [
      "Listing and price changes flow into automatically assigned tasks instead of manual monitoring",
      "Features are released end to end through staging, testing and production on Render",
      "The platform remains in active development, with new features delivered and tested before release",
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
