import { getSocialIconElement } from "@/lib/icons";
import type { SocialLink } from "@/data/types";
import { cn } from "@/lib/utils";

export interface SocialLinksProps {
  socials: SocialLink[];
  className?: string;
}

/**
 * Configured professional social links. Placeholder entries (no real URL
 * configured yet) render visibly but are non-navigating and clearly titled.
 */
export function SocialLinks({ socials, className }: SocialLinksProps) {
  if (socials.length === 0) return null;

  return (
    <ul className={cn("list-none", className)}>
      {socials.map((social) => {
        if (social.placeholder) {
          return (
            <li key={social.label}>
              <span
                role="link"
                aria-disabled="true"
                title={`Add your ${social.label} URL in src/data/site.ts`}
                className="inline-flex size-10 cursor-default items-center justify-center rounded-lg border border-dashed border-border text-muted-foreground/60"
              >
                {getSocialIconElement(social.icon, { className: "size-4" })}
                <span className="sr-only">
                  {social.label} (link not configured yet)
                </span>
              </span>
            </li>
          );
        }

        return (
          <li key={social.label}>
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${social.label} profile (opens in a new tab)`}
              className="inline-flex size-10 items-center justify-center rounded-lg border text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
            >
              {getSocialIconElement(social.icon, { className: "size-4" })}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
