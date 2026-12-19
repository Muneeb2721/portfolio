import * as React from "react";
import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const actionButtonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground shadow-sm hover:bg-primary-hover",
        secondary: "btn-outline",
        outline: "btn-outline",
        whatsapp: "btn-whatsapp",
        text: "gap-1.5 px-0 text-link hover:gap-3 hover:text-link-hover",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-6 text-sm",
        lg: "h-12 px-7 text-base",
        icon: "size-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ActionButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className">,
    VariantProps<typeof actionButtonVariants> {
  /** When provided the button renders as a link. */
  href?: string;
  /** Opens in a new tab (only used together with href). */
  external?: boolean;
  /** Appends an animated arrow — useful for CTAs. */
  withArrow?: boolean;
  className?: string;
  children: React.ReactNode;
}

/**
 * The single button/CTA primitive: primary, secondary/outline, whatsapp
 * and text variants, rendering an accessible <a>/<Link> when `href` is
 * present. Fully rounded pills; secondary/outline buttons adapt to dark
 * bands via the context-driven `.btn-outline` utility (white border/text
 * inside `.surface-dark-band`).
 */
export function ActionButton({
  href,
  external,
  variant,
  size,
  withArrow,
  className,
  children,
  type,
  ...props
}: ActionButtonProps) {
  const classes = cn(actionButtonVariants({ variant, size }), className);
  const content = (
    <>
      {children}
      {withArrow ? (
        <ArrowRight
          aria-hidden="true"
          className="transition-transform group-hover/cta:translate-x-0.5"
        />
      ) : null}
    </>
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          {...(props as Omit<
            React.AnchorHTMLAttributes<HTMLAnchorElement>,
            "href"
          >)}
        >
          {content}
        </a>
      );
    }
    return (
      <Link
        href={href}
        className={classes}
        {...(props as unknown as Omit<
          React.ComponentProps<typeof Link>,
          "href"
        >)}
      >
        {content}
      </Link>
    );
  }

  return (
    <button type={type ?? "button"} className={classes} {...props}>
      {content}
    </button>
  );
}
