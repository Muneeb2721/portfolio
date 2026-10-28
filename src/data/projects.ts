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
    title: "Vantage — Real-Estate Research Platform (Private)",
    description:
      "Private research and evaluation platform used by a New York real-estate investment company, combining listings, city records, neighborhood data and AI-assisted research.",
    overview:
      "Vantage is an internal tool used by a real-estate investment company to research and evaluate properties in New York City. It brings together property listings, city records, neighborhood information, court cases and AI-assisted research to support investment decisions. My work took place inside this larger, existing product: simplifying how property notes work, cleaning up the property page, rebuilding the Neighborhood tab and fixing a security issue in the deployment pipeline. Vantage is private and confidential — this case study stays deliberately high-level, and the interface screenshots it includes are shown with synthetic demonstration data rather than real records.",
    kind: "professional",
    status: "Professional work · Private product (confidential — no public demo)",
    category: "Web Development",
    serviceSlugs: ["web-development"],
    projectType: "Full-Stack Web Application (Private)",
    period: "Professional engagement",
    role: "Software Engineer — feature development within the existing product",
    contribution: [
      "Simplified property notes so each property has a single editable and removable note",
      "Removed unused actions from the property page to improve the interface",
      "Rebuilt the Neighborhood tab to load independently and present clearly sourced information",
      "Fixed a security issue that prevented updates from reaching the test environment",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Docker",
      "GitHub Actions",
      "OpenAI",
      "Codex",
      "parallel.ai",
    ],
    context:
      "Real-estate investment decisions depend on pulling together scattered information: listings, city records, neighborhood context and court cases. Vantage centralises that research in one place, with AI-assisted research layered on top. It is a mature product built and maintained by a larger team — my contribution was targeted feature work and fixes within it, not a rebuild.",
    objectives: [
      "Each property carries one clear, editable and removable note instead of unstructured clutter",
      "The property page shows only the actions that are actually used",
      "Neighborhood information loads independently and states where it comes from",
      "Updates reach the test environment reliably and securely",
    ],
    solution:
      "Working across the Next.js/React frontend and the Python/FastAPI backend, I simplified the property-notes model to a single editable and removable note per property, making the record easier to read and maintain. The property page was trimmed of unused actions so it presents only meaningful options. The Neighborhood tab was rebuilt to load independently — so neighborhood research renders on its own schedule with clearly sourced information rather than blocking the page. Finally, I troubleshot and fixed a security issue that was preventing updates from reaching the test environment, restoring a dependable path for reviewing changes before release.",
    features: [
      {
        title: "Single-note property records",
        description:
          "Each property has one editable, removable note — simpler to read, easier to maintain.",
      },
      {
        title: "Streamlined property page",
        description:
          "Unused actions were removed so the interface presents only what teams actually use.",
      },
      {
        title: "Independent Neighborhood tab",
        description:
          "Neighborhood information loads on its own and presents clearly sourced data.",
      },
      {
        title: "Deployment pipeline fix",
        description:
          "A security issue blocking test-environment updates was identified and fixed, restoring reliable review flows.",
      },
      {
        title: "AI-assisted research context",
        description:
          "The platform pairs listings, city records and court cases with AI-assisted research — a capability of the product I worked within, not a system I built.",
      },
    ],
    architecture: {
      summary:
        "A private full-stack product: a Next.js/React frontend over a Python/FastAPI backend with PostgreSQL, deployed with Docker and GitHub Actions, with AI-assisted research features. Architecture is described at a high level only — the platform and its data belong to the client.",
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
          "Updates were not reaching the test environment, which hid changes from review.",
        resolution:
          "I troubleshot the deployment pipeline and fixed the underlying security issue, so updates reach the test environment reliably again.",
      },
      {
        challenge:
          "Property pages carried unused actions that made the interface harder to read.",
        resolution:
          "I removed the unused actions so the page presents only the options teams actually use.",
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
      "Property notes are simpler and more maintainable: one editable, removable note per property",
      "The Neighborhood tab loads independently and presents clearly sourced information",
      "Test-environment updates flow reliably again after the pipeline security fix",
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
