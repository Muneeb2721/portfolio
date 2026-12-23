import type { ServiceRecord } from "./types";

/* ================================================================== */
/* Services — the five service lines of the portfolio.                 */
/*                                                                     */
/* Each record powers its service detail page (via the dynamic         */
/* /services/[slug] route), the Our Services card grid on /services,   */
/* the header/footer listings and the home services carousel. No      */
/* prices are shown anywhere — every engagement gets one clear, fixed */
/* quote in writing after a short chat.                               */
/* ================================================================== */

export const services: ServiceRecord[] = [
  {
    slug: "web-development",
    title: "Web Development",
    icon: "Code2",
    summary:
      "Building responsive, modern, and SEO-friendly websites and web applications.",
    description: [
      "Websites and web applications built around how your customers actually use them: fast to load, easy to use on any screen and structured so search engines can understand them. The work ranges from a focused marketing site to a full web application with accounts, dashboards and integrations.",
      "Every build is delivered by one developer you deal with directly. After a short conversation about your goals you receive a clear scope and a fixed quote in writing — and the finished code and accounts belong to you.",
    ],
    audience: [
      "Businesses that need a professional, fast website that works properly on mobile",
      "Teams that want a web application or portal built around a specific process",
      "Owners whose current site is slow, outdated or hard to find in search results",
      "Anyone who wants one person responsible from design through launch",
    ],
    problems: [
      "Customers leave because the site is slow, broken on phones or hard to navigate",
      "The site can't be found in search results for the services you actually offer",
      "Work that belongs in a web tool lives in spreadsheets and manual steps",
      "Nobody owns the current site — and every small change takes forever",
    ],
    capabilities: [
      {
        title: "Responsive websites",
        description:
          "Marketing sites, landing pages and company websites that work cleanly on every screen size.",
      },
      {
        title: "Web applications",
        description:
          "Dashboards, portals and internal tools with accounts, roles and real data.",
      },
      {
        title: "SEO-friendly builds",
        description:
          "Semantic markup, sensible structure, fast load times and clean metadata from the start.",
      },
      {
        title: "API integrations",
        description:
          "Payment, messaging, maps and other third-party services connected to your product.",
      },
      {
        title: "Performance & accessibility",
        description:
          "Fast pages, keyboard-friendly navigation and readable content for everyone.",
      },
      {
        title: "Launch & handover",
        description:
          "Domain, hosting and deployment set up, with the source code handed over to you.",
      },
    ],
    deliverables: [
      "A responsive website or web application, live on your own domain",
      "SEO basics in place: titles, meta descriptions, sitemap and clean URLs",
      "Source code and accounts you fully own",
      "A short walkthrough so you know how to request changes",
    ],
    technologies: [
      {
        group: "Website",
        items: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      },
      {
        group: "Backend & data",
        items: ["Node.js", "PostgreSQL", "Prisma"],
      },
      {
        group: "Integrations",
        items: ["REST APIs", "Payment gateways", "Messaging services"],
      },
    ],
    workflow: [
      {
        title: "Free chat",
        description:
          "A short conversation about your business, your goals and what the site needs to do — no obligation.",
      },
      {
        title: "Scope & fixed quote",
        description:
          "One clear scope and quote in writing. Nothing starts until you approve it.",
      },
      {
        title: "Build & preview",
        description:
          "The site is built in increments, with a preview link you can open and react to.",
      },
      {
        title: "Launch",
        description:
          "Domain, hosting and deployment are set up, and the site goes live.",
      },
      {
        title: "Support window",
        description:
          "An agreed support window after delivery for fixes and small changes.",
      },
    ],
    faqs: [
      {
        question: "Will my website show up on Google?",
        answer:
          "SEO-friendly structure is part of every build: clean markup, fast load times, meta tags and a sitemap. Actual ranking also depends on your content and competition, which I'll explain honestly during planning.",
      },
      {
        question: "Can you improve my existing website?",
        answer:
          "Yes. I can work on your existing codebase directly, or rebuild the parts that hold you back — after a short review of what's already there.",
      },
    ],
    relatedProjects: ["ssgmindforge"],
    relatedServices: ["custom-software-development", "ai-automation"],
  },
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    icon: "Workflow",
    summary:
      "Developing tailored software solutions and applications around specific business requirements and workflows.",
    description: [
      "Off-the-shelf tools rarely match how a business actually works. Custom software is built around your specific requirements and workflows: the way your team tracks work, serves customers or moves data between systems.",
      "The engagement starts with understanding the process, not with code. Once the workflow is clear you receive a proposal covering scope, approach and a fixed quote — then the solution is built in reviewed increments you can test early.",
    ],
    audience: [
      "Teams whose process has outgrown spreadsheets, group chats and manual follow-ups",
      "Businesses that need internal tools shaped around their exact workflow",
      "Companies that need two or more systems to work together",
      "Founders turning a specific idea into a first working version",
    ],
    problems: [
      "Important work lives in scattered spreadsheets, chats and inboxes",
      "Generic tools force you to change your process to fit the software",
      "Copy-pasting between systems wastes hours and introduces errors",
      "Nobody can see the real status of work, orders or requests at a glance",
    ],
    capabilities: [
      {
        title: "Workflow analysis",
        description:
          "Your current process is mapped first, so the software follows how you actually work.",
      },
      {
        title: "Internal tools & dashboards",
        description:
          "Task tracking, admin panels, reporting screens and role-based access.",
      },
      {
        title: "Custom web applications",
        description:
          "Purpose-built applications for requirements no off-the-shelf product covers.",
      },
      {
        title: "System integration",
        description:
          "Connecting existing tools so data moves automatically instead of by hand.",
      },
      {
        title: "Data modelling",
        description:
          "A database design that reflects your real entities, states and rules.",
      },
      {
        title: "Incremental delivery",
        description:
          "Working software in reviewed increments, so feedback arrives early.",
      },
    ],
    deliverables: [
      "A working application shaped around your documented workflow",
      "Documentation of what the system does and how it is structured",
      "Source code and accounts you fully own",
      "A walkthrough for your team",
    ],
    technologies: [
      {
        group: "Application",
        items: ["Next.js", "React", "TypeScript", "Node.js"],
      },
      {
        group: "Data",
        items: ["PostgreSQL", "Prisma"],
      },
      {
        group: "Integration",
        items: ["REST APIs", "Background jobs", "Email services"],
      },
    ],
    workflow: [
      {
        title: "Understand the process",
        description:
          "We map how the work actually flows today, step by step.",
      },
      {
        title: "Define the scope",
        description:
          "The requirements are written down and agreed, with a fixed quote.",
      },
      {
        title: "Build in increments",
        description:
          "Working software is delivered in reviewed pieces you can test early.",
      },
      {
        title: "Roll out",
        description:
          "The tool goes live for your team, with existing data migrated where needed.",
      },
      {
        title: "Support & iteration",
        description:
          "An agreed support window, then improvements as your process evolves.",
      },
    ],
    faqs: [
      {
        question:
          "How is custom software different from buying a ready-made tool?",
        answer:
          "A purchased tool makes your team adapt to it; custom software is built to match the process you already run. It costs more upfront than a subscription, and it does exactly what your workflow needs — nothing more, nothing less.",
      },
      {
        question: "How do we keep the scope under control?",
        answer:
          "The scope is written down and quoted before work starts, and delivered in increments. Anything new is discussed and quoted separately instead of quietly inflating the project.",
      },
    ],
    relatedProjects: ["hl-central"],
    relatedServices: ["web-development", "ai-automation"],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    icon: "Megaphone",
    summary:
      "Helping businesses improve their online visibility, reach relevant audiences, and grow their digital presence.",
    description: [
      "A good website only helps if people can find it. Digital marketing work focuses on the practical basics that make a business visible online: clear positioning, pages that answer what customers search for, and content that can actually rank.",
      "This is a grounded service, not an agency package. You get an honest review of your current presence, a short list of actions that make sense for your situation, and help implementing them — with no vanity metrics and no invented guarantees.",
    ],
    audience: [
      "Local businesses that are hard to find in search results",
      "Owners who know they should be more visible online but don't know where to start",
      "Teams whose website gets traffic that doesn't turn into enquiries",
      "Businesses launching something new that need the basics set up properly",
    ],
    problems: [
      "The website exists but almost nobody finds it",
      "Visitors arrive and leave without enquiring or ordering",
      "Social profiles and listings show outdated or conflicting information",
      "Marketing spend goes to tactics nobody can explain or measure",
    ],
    capabilities: [
      {
        title: "Visibility review",
        description:
          "An honest audit of how your business appears in search, maps and social profiles today.",
      },
      {
        title: "SEO foundations",
        description:
          "Page structure, titles, meta descriptions and content that answers real searches.",
      },
      {
        title: "Content structure",
        description:
          "Service and location pages written and structured around what customers actually look for.",
      },
      {
        title: "Conversion basics",
        description:
          "Clear calls to action, contact paths and tracking so enquiries can be traced.",
      },
      {
        title: "Local presence",
        description:
          "Consistent business information across listings, maps and profiles.",
      },
      {
        title: "Reporting you can read",
        description:
          "Simple, honest reporting on what was done and what changed as a result.",
      },
    ],
    deliverables: [
      "A visibility review with a prioritized, plain-language action list",
      "Implemented SEO foundations on your website",
      "Content and page structure aligned with real search intent",
      "A simple way to see what changed over time",
    ],
    technologies: [
      {
        group: "SEO",
        items: ["Technical SEO", "Structured data", "Sitemaps"],
      },
      {
        group: "Analytics",
        items: ["Privacy-friendly analytics", "Search Console"],
      },
      {
        group: "Content",
        items: ["Keyword research", "On-page optimization"],
      },
    ],
    workflow: [
      {
        title: "Review",
        description:
          "Your current visibility, website and profiles are reviewed honestly.",
      },
      {
        title: "Action list",
        description:
          "You get a short, prioritized list of what will actually move the needle.",
      },
      {
        title: "Implement",
        description:
          "The changes are implemented on your site and profiles, with your approval.",
      },
      {
        title: "Measure",
        description:
          "Search Console and analytics show what changed, explained in plain language.",
      },
      {
        title: "Adjust",
        description:
          "What works is kept and expanded; what doesn't is said out loud.",
      },
    ],
    faqs: [
      {
        question: "Can you guarantee first place on Google?",
        answer:
          "No — and you should be sceptical of anyone who does. What I can do is put the technical and content foundations in place that make ranking possible, and show you the results honestly.",
      },
      {
        question: "Do you also run paid ad campaigns?",
        answer:
          "The focus is on the foundations: being findable and turning visits into enquiries. If paid ads fit your situation, I'll say so honestly — including when another specialist is the better choice.",
      },
    ],
    relatedProjects: [],
    relatedServices: ["web-development", "ai-automation"],
  },
  {
    slug: "crm-development",
    title: "CRM Development",
    icon: "Users",
    summary:
      "Building and customizing CRM solutions to manage customer relationships, business processes, and workflows.",
    description: [
      "A CRM should match how your business actually handles customers — not the other way around. Work here covers building a CRM from scratch and customizing existing solutions, so enquiries, follow-ups and history live in one place your team actually keeps updated.",
      "The starting point is your current process: how leads arrive, who responds, what gets forgotten. The CRM is then shaped around that reality, so adopting it feels like a relief rather than extra admin.",
    ],
    audience: [
      "Businesses that track customers in spreadsheets, notebooks or chat history",
      "Teams losing enquiries because follow-ups depend on memory",
      "Companies that bought a CRM nobody on the team actually uses",
      "Owners who want one place to see every customer and what's pending",
    ],
    problems: [
      "Customer details and history are scattered across inboxes and chats",
      "Follow-ups are missed because nothing reminds anyone to do them",
      "The team has no shared view of who said what, and when",
      "An expensive off-the-shelf CRM sits unused because it doesn't fit the process",
    ],
    capabilities: [
      {
        title: "Customer database",
        description:
          "One structured record per customer: contact details, notes, history and status.",
      },
      {
        title: "Lead & enquiry tracking",
        description:
          "Every enquiry lands in the system and moves through clear stages.",
      },
      {
        title: "Follow-up workflows",
        description:
          "Reminders and task assignments so no customer quietly falls through.",
      },
      {
        title: "Custom fields & views",
        description:
          "The data fields, filters and dashboards your team actually needs.",
      },
      {
        title: "Roles & permissions",
        description:
          "Team members see what they need; sensitive data stays restricted.",
      },
      {
        title: "Existing CRM customization",
        description:
          "Fields, workflows and integrations added to a CRM you already use.",
      },
    ],
    deliverables: [
      "A CRM solution configured or built around your customer workflow",
      "Your existing customer data imported where possible",
      "A short walkthrough so the team knows how to use it",
      "Source code and accounts you fully own (for custom builds)",
    ],
    technologies: [
      {
        group: "Application",
        items: ["Next.js", "React", "TypeScript"],
      },
      {
        group: "Data",
        items: ["PostgreSQL", "Prisma"],
      },
      {
        group: "Integration",
        items: ["REST APIs", "Email services"],
      },
    ],
    workflow: [
      {
        title: "Map the process",
        description:
          "How leads arrive and how customers are handled today, written down simply.",
      },
      {
        title: "Shape the solution",
        description:
          "Fields, stages and views are agreed before anything is built.",
      },
      {
        title: "Build & import",
        description:
          "The CRM is built or configured, and existing data is imported.",
      },
      {
        title: "Team walkthrough",
        description:
          "Your team learns the tool with your real workflow, not a demo script.",
      },
      {
        title: "Adjust & support",
        description:
          "Early feedback is folded in, followed by an agreed support window.",
      },
    ],
    faqs: [
      {
        question:
          "Should we build a CRM or customize one we already have?",
        answer:
          "If your current tool covers most of what you need, customizing it is usually cheaper and faster. If your process doesn't fit any existing tool, a purpose-built CRM avoids years of workarounds. I'll give you an honest recommendation after seeing your process.",
      },
      {
        question: "Can our existing customer data be moved in?",
        answer:
          "Usually yes. Spreadsheets and common exports can be cleaned and imported during setup — the state of the data is checked honestly before any promises are made.",
      },
    ],
    relatedProjects: [],
    relatedServices: ["custom-software-development", "digital-marketing"],
  },
  {
    slug: "ai-automation",
    title: "AI Automation",
    icon: "Bot",
    summary:
      "Integrating AI-powered solutions and automating repetitive business tasks and workflows.",
    description: [
      "Some work shouldn't need a human every time: answering the same questions, moving data between systems, sorting incoming requests. AI automation targets exactly those repetitive tasks — using AI where it genuinely helps and plain, reliable logic where it doesn't.",
      "Every automation is grounded before it goes live: it runs on information and rules you control, it says so when it's unsure instead of inventing answers, and anything sensitive is handed back to you or your team.",
    ],
    audience: [
      "Businesses answering the same customer questions every day",
      "Teams copying data between systems by hand",
      "Owners whose repetitive admin eats hours that could go to actual work",
      "Companies curious about AI but wary of hype and unreliability",
    ],
    problems: [
      "The same questions about hours, prices and availability arrive all day",
      "Data is re-typed from one tool into another, with mistakes along the way",
      "Incoming messages and requests sit unanswered during busy hours",
      "Previous AI experiments were unreliable and made things up",
    ],
    capabilities: [
      {
        title: "FAQ & support assistants",
        description:
          "Answers grounded strictly in the information you provide, with handover when unsure.",
      },
      {
        title: "Task & workflow automation",
        description:
          "Repetitive steps — sorting, notifying, creating records — run automatically.",
      },
      {
        title: "Data sync between tools",
        description:
          "Information moves between your systems without copy-paste.",
      },
      {
        title: "Message triage",
        description:
          "Incoming enquiries are categorized and routed to the right person.",
      },
      {
        title: "Grounded answers only",
        description:
          "The assistant never invents facts; unsure cases go to a human.",
      },
      {
        title: "Human handover",
        description:
          "Sensitive or unusual cases are handed to you with the full context.",
      },
    ],
    deliverables: [
      "A working automation for the agreed repetitive tasks",
      "A documented list of what it can and cannot do",
      "A handover path for cases the automation doesn't handle",
    ],
    technologies: [
      {
        group: "AI",
        items: ["OpenAI-compatible LLM APIs", "Prompt engineering"],
      },
      {
        group: "Automation",
        items: ["Background jobs", "Webhooks", "REST APIs"],
      },
    ],
    workflow: [
      {
        title: "Collect the tasks",
        description:
          "We list the repetitive tasks and questions worth automating.",
      },
      {
        title: "Small pilot",
        description:
          "The automation is prototyped against real examples before anything is committed.",
      },
      {
        title: "Grounded live",
        description:
          "It goes live on your data and rules, handing unusual cases to humans.",
      },
      {
        title: "Review",
        description:
          "What worked and what didn't is reviewed honestly, and the scope is adjusted.",
      },
    ],
    faqs: [
      {
        question: "Will it make things up?",
        answer:
          "Not by design. It answers only from the information and rules you give it, and hands over to a human when it's unsure.",
      },
      {
        question: "Is AI always the right tool?",
        answer:
          "No. Some tasks are better served by plain, predictable logic. Part of the scoping is deciding honestly where AI adds value and where it doesn't.",
      },
    ],
    relatedProjects: ["hl-central"],
    relatedServices: ["web-development", "custom-software-development"],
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
