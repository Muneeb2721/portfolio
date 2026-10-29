import type { LucideIcon } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Shared                                                              */
/* ------------------------------------------------------------------ */

export interface TechnologyGroup {
  group: string;
  items: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface LinkItem {
  label: string;
  href: string;
  description?: string;
}

/* ------------------------------------------------------------------ */
/* Site configuration                                                  */
/* ------------------------------------------------------------------ */

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
  /** Placeholder links render visibly but are non-navigating until real URLs are configured. */
  placeholder?: boolean;
}

export interface NavItem {
  label: string;
  href: string;
}

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

/** Attribution of the work — shown prominently so nothing is overstated. */
export type ProjectKind = "professional" | "internship" | "personal" | "prototype";

export interface ProjectImage {
  src: string;
  alt: string;
  /** Short factual caption shown under the image where the UI supports captions. */
  caption?: string;
  /**
   * Object-position hint for cropped frames (e.g. "top"), so tall application
   * screenshots keep their header in view instead of a centre crop.
   */
  objectPosition?: string;
  /** Hero frame shape — "wide" (21/9) is the default; "standard" uses 16/10. */
  frame?: "wide" | "standard";
  /** "screenshot" marks real application imagery and opts into the screenshot showcase UI. */
  variant?: "illustration" | "screenshot";
  /** Intrinsic pixel dimensions (used by the lightbox for crisp, ratio-correct rendering). */
  width?: number;
  height?: number;
}

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface ChallengeSolution {
  challenge: string;
  resolution: string;
}

export interface TechnicalDecision {
  title: string;
  detail: string;
}

export interface ProjectRecord {
  slug: string;
  title: string;
  /** Short description used on cards and listings. */
  description: string;
  /** Longer overview used on the case study page. */
  overview: string;
  kind: ProjectKind;
  /** Honest status label, e.g. "Personal project · Prototype". */
  status: string;
  /** Display category, e.g. "Web Development". */
  category: string;
  /** Slugs of related services (must exist in services data). */
  serviceSlugs: string[];
  projectType: string;
  period: string;
  role: string;
  contribution: string[];
  technologies: string[];
  /**
   * Optional grouped presentation of the tech stack (frontend / backend /
   * database / infrastructure). `technologies` remains the flat union used
   * for cards and directory filters.
   */
  techGroups?: TechnologyGroup[];
  context: string;
  objectives: string[];
  solution: string;
  features: ProjectFeature[];
  architecture?: {
    summary: string;
    decisions: TechnicalDecision[];
  };
  challenges?: ChallengeSolution[];
  images: ProjectImage[];
  /** Disclosure shown with real interface screenshots, e.g. synthetic-data notice. */
  screenshotNote?: string;
  /** Verified outcomes only — no invented business metrics. */
  outcomes: string[];
  relatedProjects: string[];
  featured: boolean;
  /** Marks clearly-identified sample content that must be replaced before production. */
  isSample: boolean;
}

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export interface ServiceCapability {
  title: string;
  description: string;
}

export interface ServiceWorkflowStep {
  title: string;
  description: string;
}

export interface ServiceRecord {
  slug: string;
  title: string;
  /** Icon key resolved via `src/lib/icons.tsx`. */
  icon: string;
  /** Short summary used on cards. */
  summary: string;
  /** Longer paragraphs for the detail page. */
  description: string[];
  audience: string[];
  problems: string[];
  capabilities: ServiceCapability[];
  deliverables: string[];
  technologies: TechnologyGroup[];
  workflow: ServiceWorkflowStep[];
  faqs: FaqItem[];
  relatedProjects: string[];
  relatedServices: string[];
}

/* ------------------------------------------------------------------ */
/* Process                                                             */
/* ------------------------------------------------------------------ */

export interface ProcessStage {
  id: string;
  number: number;
  title: string;
  summary: string;
  activities: string[];
  deliverables: string[];
  icon: string;
}

/* ------------------------------------------------------------------ */
/* Experience / expertise                                              */
/* ------------------------------------------------------------------ */

export type ExperienceKind = "employment" | "internship" | "education" | "personal";

export interface ExperienceEntry {
  id: string;
  kind: ExperienceKind;
  title: string;
  organization: string;
  period: string;
  location?: string;
  summary: string;
  highlights: string[];
  current?: boolean;
  /** Marks clearly-identified sample content that must be replaced before production. */
  isSample: boolean;
}

export interface Capability {
  title: string;
  description: string;
  icon: string;
}

export interface StatItem {
  value: string;
  label: string;
  description?: string;
}

/* Re-export for convenience in components */
export type { LucideIcon };
