import { getSocialIconElement } from "@/lib/icons";
import type { SocialLink } from "@/data/types";
import { cn } from "@/lib/utils";

export interface SocialLinksProps {
  socials: SocialLink[];
  className?: string;
  /**
   * "onDark" retunes the chips for the always-dark petrol panels (footer).
   * Default suits light-theme surfaces.
   */
  onDark?: boolean;
}

/**
 * Configured professional social links. Placeholder entries (no real URL
 * configured yet) render visibly but are non-navigating and clearly titled.
 */
export function SocialLinks({ socials, className, onDark }: SocialLinksProps) {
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
                className={cn(
                  "inline-flex size-10 cursor-default items-center justify-center rounded-lg border border-dashed text-muted-foreground/60",
                  onDark && "border-petrol-border text-petrol-muted/60"
                )}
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
              className={cn(
                "inline-flex size-10 items-center justify-center rounded-lg border text-muted-foreground transition-colors hover:border-brand-deep/50 hover:text-brand-deep",
                onDark &&
                  "border-petrol-border text-petrol-muted hover:border-petrol-accent/60 hover:text-petrol-accent"
              )}
            >
              {getSocialIconElement(social.icon, { className: "size-4" })}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
