import type { NavItem, SocialLink } from "./types";

/* ================================================================== */
/* Site configuration — Muneeb Nadeem                                  */
/*                                                                     */
/* Single source of truth for identity, contact details, socials and   */
/* availability. Rendered directly by the header, footer, contact      */
/* page, metadata and several sections.                                */
/* ================================================================== */

export const siteConfig = {
  /** Professional name / wordmark. */
  name: "Muneeb Nadeem",
  /** Initials used for the wordmark/logo. */
  initials: "MN",
  role: "Software Engineer",
  tagline:
    "Software engineer focused on full-stack web applications and product development — from frontend interfaces to backend functionality and API integrations.",
  /** Used as the default meta description across the site. */
  description:
    "Portfolio of Muneeb Nadeem — software engineer focused on full-stack web applications and product development: frontend interfaces, backend functionality, API integrations and data-driven features.",
  /** Set NEXT_PUBLIC_SITE_URL in production (e.g. https://yourdomain.com). */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  /** Professional contact email. */
  email: "muneebnadeem1870@gmail.com",
  /** Where you are based / how you work. */
  location: "Pakistan (GMT+5) · Remote-friendly",
  /** Verified availability. Set to null to hide. */
  availability: "Accepting freelance projects and new clients",
  /** Honest, non-metric response expectation. */
  responseTime: "I read every message myself and reply personally.",
  keywords: [
    "software engineer",
    "full-stack developer",
    "web application development",
    "product development",
    "React",
    "Next.js",
    "Node.js",
    "API integration",
    "PostgreSQL",
  ],
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/Muneeb2721",
      icon: "github",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/muneebnadeem",
      icon: "linkedin",
    },
  ] satisfies SocialLink[],
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Services", href: "/services" },
    { label: "Process", href: "/process" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
};

export type SiteConfig = typeof siteConfig;

/** WhatsApp deep link used by the contact page (functional chat action). */
export const whatsapp = {
  label: "WhatsApp",
  number: "+92 302 0450118",
  href: "https://wa.me/923020450118",
};

export const serviceOptions = [
  "Web Development",
  "Digital Marketing",
  "CRM Solutions",
  "AI Automation",
  "Multiple Services",
  "Other / Not Sure Yet",
] as const;

export const budgetOptions = [
  "Not sure yet",
  "Under $1,000",
  "$1,000 – $5,000",
  "$5,000 – $10,000",
  "$10,000+",
] as const;
