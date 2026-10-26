import { cn } from "@/lib/utils";
import { Container } from "./container";

type SectionBackground = "default" | "muted" | "card" | "navy";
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
  muted: "bg-muted/45",
  card: "bg-card border-y",
  navy: "bg-navy text-slate-100",
};

const spacingClasses: Record<SectionSpacing, string> = {
  sm: "py-10 sm:py-12",
  md: "py-14 sm:py-18 lg:py-20",
  lg: "py-16 sm:py-22 lg:py-26",
};

/**
 * Consistent section spacing with an optional full-width background.
 * Content always sits inside a shared Container width.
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
      className={cn("relative", backgroundClasses[background], className)}
      {...props}
    >
      <Container className={cn("relative", containerClassName)}>
        {children}
      </Container>
    </section>
  );
}
