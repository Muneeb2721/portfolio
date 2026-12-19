import { cn } from "@/lib/utils";
import { Container } from "./container";

type SectionBackground = "default" | "alt" | "muted" | "card" | "deep";
type SectionSpacing = "sm" | "md" | "lg";

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  /** Full-width background treatment applied outside the container. */
  background?: SectionBackground;
  /** Vertical rhythm. */
  spacing?: SectionSpacing;
  /** Extra classes for the inner container. */
  containerClassName?: string;
}

const backgroundClasses: Record<SectionBackground, string> = {
  default: "",
  /* Alternate light-section background from the spec. */
  alt: "bg-[#f3f8ff]",
  muted: "bg-[#f3f8ff]",
  card: "bg-card border-y",
  deep: "surface-dark-band text-petrol-foreground",
};

/**
 * Vertical rhythm applied INSIDE each section (top & bottom padding).
 * Between two adjacent sections the combined paddings form the visual gap,
 * so the spacing never depends on markup order or wrapping elements.
 * Spec: 96px between sections on desktop, 64px on mobile.
 */
const spacingClasses: Record<SectionSpacing, string> = {
  sm: "py-8 sm:py-10",
  md: "py-16 lg:py-24",
  lg: "py-16 lg:py-24",
};

/**
 * Consistent section spacing with an optional full-width background.
 * Content always sits inside a shared Container width.
 *
 * `scroll-mt` keeps anchored sections (e.g. #faq) clear of the sticky header.
 */
export function Section({
  background = "default",
  spacing = "md",
  containerClassName,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        "relative scroll-mt-20 sm:scroll-mt-24",
        spacingClasses[spacing],
        backgroundClasses[background],
        className
      )}
      {...props}
    >
      <Container className={cn("relative", containerClassName)}>
        {children}
      </Container>
    </section>
  );
}
