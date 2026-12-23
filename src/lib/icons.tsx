import { createElement } from "react";
import type { LucideProps } from "lucide-react";
import {
  Bot,
  ClipboardList,
  Code2,
  Database,
  Github,
  Languages,
  LayoutTemplate,
  LifeBuoy,
  Linkedin,
  Map,
  Megaphone,
  MessageCircle,
  MessagesSquare,
  Package,
  Rocket,
  SearchCheck,
  Sparkles,
  Users,
  Workflow,
} from "lucide-react";

/**
 * String → Lucide icon resolution for data-driven components.
 * Data files store icon *keys* so they remain plain serializable data.
 *
 * NOTE: this module exposes element factories (createElement) instead of
 * returning component references — aliasing a looked-up component to a
 * capitalized variable and rendering it as JSX trips the
 * `react-hooks/static-components` rule.
 */
const iconMap: Record<string, typeof Sparkles> = {
  // Keys are fully lower-cased ("messagessquare") and lookups are normalized
  // with toLowerCase(), so mixed-case data keys ("MessagesSquare") resolve.
  bot: Bot,
  clipboardlist: ClipboardList,
  code2: Code2,
  database: Database,
  layouttemplate: LayoutTemplate,
  lifebuoy: LifeBuoy,
  map: Map,
  megaphone: Megaphone,
  messagessquare: MessagesSquare,
  package: Package,
  rocket: Rocket,
  searchcheck: SearchCheck,
  sparkles: Sparkles,
  users: Users,
  workflow: Workflow,
};

const socialIconMap: Record<string, typeof Sparkles> = {
  github: Github,
  linkedin: Linkedin,
  whatsapp: MessageCircle,
  language: Languages,
};

export function getIconElement(name: string, props: LucideProps) {
  // Normalize: data files store keys in mixed case ("Code2", "bot").
  const Icon = iconMap[name.toLowerCase()] ?? Sparkles;
  return createElement(Icon, { "aria-hidden": true, ...props });
}

export function getSocialIconElement(name: string, props: LucideProps) {
  const Icon = socialIconMap[name.toLowerCase()] ?? Languages;
  return createElement(Icon, { "aria-hidden": true, ...props });
}
