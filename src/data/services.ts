import type { ServiceRecord } from "./types";

/* ================================================================== */
/* Services — the four offering categories.                            */
/*                                                                     */
/* Services describe what is offered; projects describe what has been  */
/* done. Where no genuine project evidence exists yet (e.g. digital    */
/* marketing), the related-projects section is honestly omitted.       */
/* ================================================================== */

export const services: ServiceRecord[] = [
  {
    slug: "web-development",
    title: "Web Development",
    icon: "Code2",
    summary:
      "Modern, responsive websites and web applications — from business sites and landing pages to full-stack apps with APIs, databases and integrations.",
    description: [
      "I build web products with the stack I use in professional product work every day: Next.js, TypeScript and Tailwind CSS on the frontend, Node.js on the backend. That means fast pages, clean code and interfaces that work properly on every device — not a theme pushed live and forgotten.",
      "Whether you need a first professional presence for your business, a landing page that converts, or a custom application with accounts, data and integrations, the approach is the same: agree the scope precisely, build in reviewable increments, and hand over something you fully own.",
    ],
    audience: [
      "Small businesses that need a professional, fast website",
      "Founders validating an idea with a landing page or MVP",
      "Teams that need custom features, dashboards or integrations built",
      "Anyone tired of a slow, broken or outdated site",
    ],
    problems: [
      "A website that looks dated or breaks on mobile",
      "Manual work that a web app or integration could automate",
      "No way for customers to find, contact or buy from you online",
      "An existing project that needs features built properly",
    ],
    capabilities: [
      {
        title: "Business websites & landing pages",
        description:
          "Fast, responsive, SEO-aware sites built to present your business clearly and convert visitors into enquiries.",
      },
      {
        title: "Full-stack web applications",
        description:
          "Applications with authentication, roles, dashboards and business logic — scoped and built end-to-end.",
      },
      {
        title: "Frontend engineering",
        description:
          "Component-driven interfaces with React and Next.js: accessible, responsive and maintainable.",
      },
      {
        title: "Backend, APIs & databases",
        description:
          "REST APIs, data modelling with Prisma, and databases sized honestly for your stage — no over-engineering.",
      },
      {
        title: "Authentication & user management",
        description:
          "Secure sign-in, role-based access and user flows implemented with proven libraries.",
      },
      {
        title: "Third-party integrations",
        description:
          "External services connected cleanly into your product — from marketplace APIs (e.g. Amazon Selling Partner) to email systems and file storage.",
      },
    ],
    deliverables: [
      "A responsive, accessible website or application built to the agreed scope",
      "Deployed to your hosting (e.g. Vercel or Render) — you own the account and the code",
      "Source code in a Git repository with sensible commit history",
      "Environment and setup documentation",
      "A handover walkthrough so you can manage content confidently",
    ],
    technologies: [
      {
        group: "Frontend",
        items: ["TypeScript", "React", "Next.js", "Tailwind CSS"],
      },
      {
        group: "Backend & Data",
        items: ["Node.js", "Express", "REST APIs", "Prisma", "PostgreSQL", "MongoDB"],
      },
      {
        group: "Platform",
        items: ["Git", "GitHub", "Docker", "GitHub Actions", "Vercel", "Render"],
      },
    ],
    workflow: [
      {
        title: "Discovery & scoping",
        description:
          "We define goals, pages/features and acceptance criteria, then fix the scope in writing.",
      },
      {
        title: "Structure & design direction",
        description:
          "Sitemap, wireframe-level structure and a visual direction that fits your brand.",
      },
      {
        title: "Implementation",
        description:
          "Iterative builds with preview links so you see real progress, not promises.",
      },
      {
        title: "Review & refinement",
        description:
          "Structured feedback rounds covering content, responsive behaviour and accessibility.",
      },
      {
        title: "Launch & handover",
        description:
          "Deployment, documentation and a walkthrough — plus an agreed support window.",
      },
    ],
    faqs: [
      {
        question: "Can you redesign or extend my existing website?",
        answer:
          "Usually, yes. It starts with a short review of the current site and stack. Sometimes the honest recommendation is to rebuild; often we can extend what exists. You'll get a straight answer either way.",
      },
      {
        question: "Do you build WordPress sites?",
        answer:
          "Yes — I have professional experience building websites with WordPress. When the project suits it, I recommend the modern stack (Next.js and TypeScript) for speed and maintainability, and I'll be upfront about which option fits your case better.",
      },
      {
        question: "Who owns and hosts the website afterwards?",
        answer:
          "You do — fully. I deploy to hosting accounts in your name (typically Vercel), and the repository, domain and data are all yours. No lock-in.",
      },
    ],
    relatedProjects: ["hl-central", "ssgmindforge", "vantage"],
    relatedServices: ["crm-solutions", "ai-automation"],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    icon: "Megaphone",
    summary:
      "Practical digital presence support: social media management, Google Business Profile optimisation and SEO fundamentals — with honest expectations, never guaranteed results.",
    description: [
      "A good website is only useful if people can find it, and a business that shows up consistently online earns trust before the first conversation. I offer grounded digital marketing support: keeping your profiles active and consistent, making your Google Business Profile work properly, and applying SEO fundamentals that compound over time.",
      "To be direct about expectations: no one can honestly guarantee rankings, leads or revenue — anyone who does is selling you something. What I provide is consistent execution, transparent reporting of what was done and what the data shows, and recommendations based on evidence rather than hype.",
    ],
    audience: [
      "Local businesses that want to be found in their area",
      "Service providers building a consistent online presence",
      "Teams without the time to post, update and check profiles regularly",
    ],
    problems: [
      "Social profiles that go quiet for weeks at a time",
      "A Google Business Profile that's incomplete or gathering stale reviews",
      "Uncertainty about why the site gets so little traffic",
      "Marketing activity that stops whenever things get busy",
    ],
    capabilities: [
      {
        title: "Social media management",
        description:
          "Content planning, simple calendars and consistent publishing on the platforms that matter to your audience.",
      },
      {
        title: "Google Business Profile optimisation",
        description:
          "Complete, accurate profiles: categories, services, photos, posts and review response workflows.",
      },
      {
        title: "SEO fundamentals",
        description:
          "Technical basics, on-page structure and keyword-informed content decisions — the unglamorous work that compounds.",
      },
      {
        title: "Campaign support",
        description:
          "Setup, tracking and honest post-campaign summaries for simple promotional campaigns.",
      },
      {
        title: "Digital presence audit",
        description:
          "A prioritised report of what's broken or missing across your profiles and site, with a practical action list.",
      },
    ],
    deliverables: [
      "An agreed content calendar you can see and approve",
      "Consistently published posts and updated profiles",
      "An optimised, verified Google Business Profile",
      "An audit report with prioritised, plain-language recommendations",
      "A monthly summary of activity and observable metrics (for ongoing engagements)",
    ],
    technologies: [
      {
        group: "Profiles & Publishing",
        items: ["Google Business Profile", "Meta Business Suite", "Scheduling tools"],
      },
      {
        group: "Measurement",
        items: ["Google Analytics", "Google Search Console"],
      },
      {
        group: "Content",
        items: ["Keyword research tools", "Canva basics"],
      },
    ],
    workflow: [
      {
        title: "Audit & goals",
        description:
          "Review your current presence, agree what success looks like and what platforms actually fit your audience.",
      },
      {
        title: "Planning",
        description:
          "Build the content calendar, keyword focus and profile checklist for the coming period.",
      },
      {
        title: "Execution",
        description:
          "Publish, optimise and update on the agreed rhythm — visible in a shared tracker.",
      },
      {
        title: "Review",
        description:
          "Monthly review of activity and metrics: what worked, what didn't, what to adjust.",
      },
      {
        title: "Iterate",
        description:
          "Double down on what the evidence supports and drop what it doesn't.",
      },
    ],
    faqs: [
      {
        question: "Can you guarantee first-page rankings on Google?",
        answer:
          "No — and I'd be sceptical of anyone who does. Search rankings depend on competition, content quality, domain history and factors outside anyone's control. I follow established best practices, measure honestly and report what actually happens.",
      },
      {
        question: "Which platforms do you manage?",
        answer:
          "Whatever genuinely fits your audience — that's decided in the audit, not assumed. For most small local businesses, a well-maintained Google Business Profile plus one or two active social platforms beats being half-present everywhere.",
      },
      {
        question: "Do you run paid ad campaigns?",
        answer:
          "I support setup and tracking for simple campaigns. Full media-buying management isn't something I currently offer — and I'd rather tell you that than stretch beyond what I can do well.",
      },
    ],
    relatedProjects: [],
    relatedServices: ["web-development", "ai-automation"],
  },
  {
    slug: "crm-solutions",
    title: "CRM Solutions",
    icon: "Users",
    summary:
      "CRM setup, configuration and customisation that matches how your team actually sells — pipelines, workflows and integrations without the bloat.",
    description: [
      "Most CRM projects fail for unglamorous reasons: the tool is more complex than the team, the pipeline doesn't match how deals really progress, and data arrives dirty. I set up and configure CRMs the other way around — starting from your actual sales process and configuring the system to fit it.",
      "That includes choosing an appropriate tool for your size and budget, configuring pipelines and fields, importing and cleaning your existing data, and documenting everything so your team actually uses what was built.",
    ],
    audience: [
      "Small teams tracking customers and leads in spreadsheets",
      "Businesses adopting a CRM for the first time",
      "Teams with a CRM that nobody maintains or trusts",
    ],
    problems: [
      "Leads buried in inboxes, chats and spreadsheets",
      "No shared visibility of which deals are where and who owns them",
      "Follow-ups that depend on someone remembering",
      "Duplicate, outdated customer data nobody dares clean up",
    ],
    capabilities: [
      {
        title: "CRM selection & setup",
        description:
          "Honest advice on which tool fits your size and budget, followed by a clean initial setup.",
      },
      {
        title: "Pipeline & stage configuration",
        description:
          "Pipelines modelled on how your deals actually progress, with stages your team will keep updated.",
      },
      {
        title: "Customer & lead workflows",
        description:
          "Automations for assignment, reminders and follow-ups so nothing falls through the cracks.",
      },
      {
        title: "Data import & cleanup",
        description:
          "Your spreadsheets migrated with validation, deduplication and a review report.",
      },
      {
        title: "Integrations",
        description:
          "Connections to email, website forms and other tools so records stay current automatically.",
      },
      {
        title: "Team onboarding",
        description:
          "A short live walkthrough plus written guides that survive staff changes.",
      },
    ],
    deliverables: [
      "A configured CRM with pipelines, fields and workflows agreed in advance",
      "Imported, deduplicated data with a validation report",
      "Working automations for reminders and follow-ups",
      "Integrations with your website forms and email where applicable",
      "Team training session and written documentation",
    ],
    technologies: [
      {
        group: "CRMs",
        items: ["HubSpot", "Zoho CRM", "Pipedrive (basics)"],
      },
      {
        group: "Lightweight alternatives",
        items: ["Notion", "Airtable"],
      },
      {
        group: "Connections",
        items: ["Website forms & APIs", "Email integrations", "Zapier / n8n"],
      },
    ],
    workflow: [
      {
        title: "Process audit",
        description:
          "Map how leads and customers actually move through your business today.",
      },
      {
        title: "Setup & configuration",
        description:
          "Configure the CRM to match that process — not the other way around.",
      },
      {
        title: "Import & customisation",
        description:
          "Migrate and clean existing data; add the fields and views your team needs.",
      },
      {
        title: "Training & handover",
        description:
          "Walk the team through daily use with documentation they can return to.",
      },
      {
        title: "Review & iteration",
        description:
          "Check adoption after a few weeks and adjust stages or automations based on reality.",
      },
    ],
    faqs: [
      {
        question: "Which CRM should we use?",
        answer:
          "It depends on your team size, budget and sales process. After a short audit I'll recommend one option with reasoning — and if a spreadsheet-plus-automation setup is genuinely enough for now, I'll tell you that too.",
      },
      {
        question: "Can you migrate our existing spreadsheet data?",
        answer:
          "Yes. Data is cleaned and mapped to the new structure, duplicates are flagged for review, and you receive a validation report before anything is committed.",
      },
      {
        question: "Will the team actually use it?",
        answer:
          "Adoption is a design problem. I keep the configuration as simple as the process allows, train the team directly, and check in after a few weeks to adjust anything that isn't sticking.",
      },
    ],
    relatedProjects: [],
    relatedServices: ["web-development", "ai-automation"],
  },
  {
    slug: "ai-automation",
    title: "AI Automation",
    icon: "Bot",
    summary:
      "AI chatbots and workflow automations that remove repetitive work — from customer-facing assistants grounded in your own content to integrations between your tools. Built pragmatically, scoped honestly.",
    description: [
      "AI is genuinely useful for a specific class of problems: repetitive questions, routine drafting and moving data between tools that were never designed to talk to each other. I build focused solutions for exactly those problems — a support assistant that answers from your documented knowledge, an automation that turns form submissions into CRM records, a workflow that stops someone copy-pasting between tabs every morning.",
      "I don't oversell this. Every engagement starts with identifying whether the task actually suits automation, prototyping small, and being clear about what the system can and cannot do. The best automation is the one you stop noticing because it just works.",
    ],
    audience: [
      "Businesses answering the same customer questions every day",
      "Teams moving data manually between tools",
      "Operations that want faster first responses without losing accuracy",
    ],
    problems: [
      "Support staff repeatedly answering identical questions",
      "Copy-paste data entry between your website, CRM and spreadsheets",
      "Slow response times outside working hours",
      "AI tools adopted with hype and abandoned without guardrails",
    ],
    capabilities: [
      {
        title: "AI chatbots",
        description:
          "Customer-facing assistants grounded strictly in your own content, with sources shown and honest escalation when unsure.",
      },
      {
        title: "Workflow automation",
        description:
          "Connecting your existing tools so repetitive multi-step tasks happen automatically and reliably.",
      },
      {
        title: "Lead capture & qualification",
        description:
          "Structured intake flows that turn enquiries into complete, usable records in the system you already use.",
      },
      {
        title: "Content drafting assistance",
        description:
          "Templates and AI-assisted first drafts for routine communications — always with human review.",
      },
      {
        title: "Internal tool integrations",
        description:
          "APIs, webhooks and scripts that make your current stack behave like one system.",
      },
    ],
    deliverables: [
      "A working chatbot or automation, prototyped before full build",
      "Knowledge base structure and content guidance (for assistants)",
      "Documentation of what the system does, its limits and its escalation paths",
      "Monitoring and review setup so quality is observable",
      "A handover walkthrough for your team",
    ],
    technologies: [
      {
        group: "AI",
        items: ["OpenAI-compatible LLM APIs", "Claude-assisted implementation workflows", "Prompt engineering"],
      },
      {
        group: "Integration",
        items: ["REST APIs", "Webhooks", "Node.js scripts", "Queues (Redis / BullMQ)"],
      },
    ],
    workflow: [
      {
        title: "Identify & prioritise",
        description:
          "Find the tasks that genuinely suit automation and rank them by time saved and risk.",
      },
      {
        title: "Prototype",
        description:
          "Build a small pilot on one real use case before committing to the full build.",
      },
      {
        title: "Build & integrate",
        description:
          "Implement the automation and connect it to your tools with proper error handling.",
      },
      {
        title: "Test with real cases",
        description:
          "Validate against real scenarios, with explicit failure modes and escalation paths.",
      },
      {
        title: "Launch, monitor, refine",
        description:
          "Go live with monitoring; review quality regularly and tighten as needed.",
      },
    ],
    faqs: [
      {
        question: "Will the chatbot make things up?",
        answer:
          "Not by design. Assistants I build are grounded in your own content: they answer only from your curated material, show sources, and explicitly say when they don't know — offering a human handoff instead of a guess.",
      },
      {
        question: "Which AI model do you use?",
        answer:
          "Whichever fits the task and budget at build time — providers change frequently. What stays stable is the architecture: grounded retrieval, clear escalation and monitoring.",
      },
      {
        question: "What happens to my data?",
        answer:
          "We clarify exactly what content is sent to which provider before anything is built. Sensitive data stays out of prompts by design, and the data flow is documented in your handover.",
      },
    ],
    relatedProjects: [],
    relatedServices: ["web-development", "crm-solutions"],
  },
];

/* ------------------------------------------------------------------ */
/* Queries                                                             */
/* ------------------------------------------------------------------ */

export function getAllServices(): ServiceRecord[] {
  return services;
}

export function getServiceBySlug(slug: string): ServiceRecord | undefined {
  return services.find((service) => service.slug === slug);
}

export function getServicesBySlugs(slugs: string[]): ServiceRecord[] {
  return slugs
    .map((slug) => getServiceBySlug(slug))
    .filter((service): service is ServiceRecord => Boolean(service));
}

export function getAllServiceSlugs(): string[] {
  return services.map((service) => service.slug);
}
