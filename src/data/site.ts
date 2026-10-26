import type { NavItem, SocialLink } from "./types";

/* ================================================================== */
/* ⚠️  PLACEHOLDER CONTENT — REPLACE BEFORE PRODUCTION                 */
/*                                                                     */
/* Every value marked with [PLACEHOLDER] below is sample content.      */
/* Update name, email, location, availability, social URLs and the     */
/* site URL before deploying. See CONTENT-SETUP.md for the full list.  */
/* ================================================================== */

export const siteConfig = {
  /** [PLACEHOLDER] Your name or professional wordmark. */
  name: "Alex Carter",
  /** [PLACEHOLDER] Initials used for the wordmark/logo. */
  initials: "AC",
  role: "Software Engineer & Web Developer",
  tagline:
    "I build modern web applications and practical digital solutions that help businesses work smarter.",
  /** Used as the default meta description across the site. */
  description:
    "Portfolio of Alex Carter — software engineer and web developer building modern web applications, CRM solutions, digital marketing support and AI automation for growing businesses.",
  /** [PLACEHOLDER] Set NEXT_PUBLIC_SITE_URL in production (e.g. https://yourdomain.com). */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  /** [PLACEHOLDER] Your professional contact email. */
  email: "hello@example.com",
  /** [PLACEHOLDER] Where you are based / how you work. */
  location: "Remote · Worldwide",
  /** [PLACEHOLDER] Only keep this if it is accurate for you. Set to null to hide. */
  availability: "Available for new projects",
  /** [PLACEHOLDER] Keep only if accurate for you. */
  responseTime: "I usually reply within 1–2 business days.",
  keywords: [
    "software engineer",
    "web developer",
    "full-stack developer",
    "Next.js developer",
    "web development services",
    "CRM solutions",
    "AI automation",
  ],
  socials: [
    // [PLACEHOLDER] Replace href values with your real profiles, or remove entries.
    {
      label: "GitHub",
      href: "#",
      icon: "github",
      placeholder: true,
    },
    {
      label: "LinkedIn",
      href: "#",
      icon: "linkedin",
      placeholder: true,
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
