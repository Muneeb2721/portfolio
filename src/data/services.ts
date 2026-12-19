import type { ServiceRecord } from "./types";

/* ================================================================== */
/* Services — the offer for local businesses in Lahore.                */
/*                                                                     */
/* One lead offer: the Website Package for restaurants, car wash      */
/* services, fashion brands and clinics. No prices are shown anywhere  */
/* — every engagement gets one clear, fixed quote in writing after a  */
/* short chat. AI Automation exists only as a small optional add-on   */
/* to the Website Package, not a standalone service.                   */
/* ================================================================== */

export const services: ServiceRecord[] = [
  {
    slug: "website-package",
    title: "Website Package",
    icon: "Package",
    summary:
      "A complete website for your local business: the site itself, 1 year of hosting, domain setup, WhatsApp ordering or booking, and 3 months of free changes.",
    description: [
      "The Website Package is one clear offer for local businesses in Lahore: everything you need to be online and taking orders or bookings, delivered by one developer you deal with directly. It includes the website itself, a year of hosting, your domain setup, WhatsApp ordering or booking built in, and 3 months of free changes after launch.",
      "There are no agency layers and no middlemen. After a short chat about your business you receive one clear, fixed quote in writing — the price isn't listed here because it depends on what your business actually needs, and you never get surprise invoices mid-project.",
    ],
    audience: [
      "Restaurants that want customers browsing the menu and sending orders straight to WhatsApp",
      "Car wash services that want time-slot booking without phone tag",
      "Fashion brands that want a catalog customers can browse and order from",
      "Clinics that want service info, timings and appointment requests in one place",
      "Any small local business that needs a professional, fast website",
    ],
    problems: [
      "Customers can't find reliable information about your business online",
      "Orders and bookings arrive only when someone answers the phone",
      "An old website that looks unprofessional on mobile",
      "No way for customers to reach you outside working hours",
    ],
    capabilities: [
      {
        title: "Your business website",
        description:
          "A fast, mobile-first website with your menu, services or catalog — built around how your customers actually use it.",
      },
      {
        title: "1 year of hosting included",
        description:
          "Your site stays online for a full year — setup, deployment and renewals are handled for you.",
      },
      {
        title: "Domain setup",
        description:
          "A professional address like yourbusiness.com, registered and connected for you.",
      },
      {
        title: "WhatsApp ordering or booking",
        description:
          "Customers browse and send orders — or book a time slot — straight to your WhatsApp. No app for them to install, no commission per order.",
      },
      {
        title: "3 months of free changes",
        description:
          "Menu prices, photos, opening hours — small updates are made for you, free, for the first 3 months after launch.",
      },
    ],
    deliverables: [
      "Your website, live on your own domain",
      "Hosting for a full year, set up and managed",
      "WhatsApp ordering or booking working end to end",
      "Source code and accounts you fully own",
      "A short walkthrough so you know how to request changes",
    ],
    technologies: [
      {
        group: "Website",
        items: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      },
      {
        group: "Hosting & domain",
        items: ["Vercel hosting", "Domain registration & DNS"],
      },
      {
        group: "Ordering & booking",
        items: ["WhatsApp deep links", "Order & booking flows"],
      },
    ],
    workflow: [
      {
        title: "Free chat",
        description:
          "A short call or WhatsApp conversation about your business and what you need — no obligation.",
      },
      {
        title: "Fixed quote in writing",
        description:
          "One clear quote for the agreed scope. Nothing starts until you approve it.",
      },
      {
        title: "Build & preview",
        description:
          "Your site is built in increments, with a preview link you can open and react to.",
      },
      {
        title: "Launch",
        description:
          "Domain, hosting and WhatsApp ordering set up — your site goes live.",
      },
      {
        title: "3 months of free changes",
        description:
          "Small updates are made for you at no cost while your business settles in.",
      },
    ],
    faqs: [
      {
        question: "What does it cost?",
        answer:
          "It depends on what your business needs, which is why no price is listed here. After a short free chat you get one fixed quote in writing — and that's what you pay, no surprise invoices mid-project.",
      },
      {
        question: "What happens after the 3 free months?",
        answer:
          "Small changes after that are handled with a simple, agreed per-change arrangement — or you can make them yourself using the walkthrough you receive. Either way, the site, domain and hosting are yours.",
      },
      {
        question: "Who owns the website, domain and hosting?",
        answer:
          "You do, fully. Accounts are created in your name and handed over with a walkthrough. No lock-in.",
      },
      {
        question: "Can we meet in person first?",
        answer:
          "Yes — I'm based in Lahore and happy to meet before we start. Otherwise WhatsApp works just as well.",
      },
    ],
    relatedProjects: ["ssgmindforge"],
    relatedServices: ["ai-automation"],
  },
  {
    slug: "ai-automation",
    title: "AI Automation",
    icon: "Bot",
    summary:
      "An optional add-on to the Website Package: a chatbot that answers your customers' common questions automatically — and hands over to you when it's unsure.",
    description: [
      "This is a small, optional add-on to the Website Package — not a standalone service. It exists for one situation: your business gets the same questions again and again (opening hours, location, prices, availability), and answering each one by hand eats your day.",
      "The add-on gives your website an assistant that answers those common questions automatically, using only the information you provide. When it isn't sure, it says so and hands the conversation over to you — it never invents answers.",
    ],
    audience: [
      "Businesses answering the same questions repeatedly on WhatsApp",
      "Owners who can't always reply within minutes during busy hours",
    ],
    problems: [
      "The same questions about hours, prices and availability arrive every day",
      "Replies get slow during busy hours and customers go elsewhere",
    ],
    capabilities: [
      {
        title: "FAQ answering",
        description:
          "Answers to your most common questions, grounded strictly in the information you provide.",
      },
      {
        title: "Handover when unsure",
        description:
          "The assistant admits when it doesn't know and hands the conversation to you instead of guessing.",
      },
    ],
    deliverables: [
      "A working assistant for your common questions",
      "A documented list of what it can and cannot answer",
    ],
    technologies: [
      {
        group: "AI",
        items: ["OpenAI-compatible LLM APIs", "Prompt engineering"],
      },
    ],
    workflow: [
      {
        title: "Collect questions",
        description:
          "We list the questions your customers actually ask.",
      },
      {
        title: "Small pilot",
        description:
          "The assistant is prototyped against the real list before anything is committed.",
      },
      {
        title: "Live with handover",
        description:
          "It goes live answering common questions, handing anything unusual to you.",
      },
    ],
    faqs: [
      {
        question: "Will it make things up?",
        answer:
          "Not by design. It answers only from information you give it, and hands over to you when it's unsure.",
      },
    ],
    relatedProjects: ["hl-central"],
    relatedServices: ["website-package"],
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
