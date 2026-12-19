import { cn } from "@/lib/utils";

export interface SectionHeadingProps {
  eyebrow?: string;
  /** Full heading text. The first `solidWords` words stay solid; the rest render as the gradient. */
  title: string;
  /** How many leading words keep the solid heading colour (default 1). */
  solidWords?: number;
  description?: string;
  align?: "left" | "center";
  /** Heading level for correct document outline (defaults to h2). */
  as?: "h2" | "h3";
  className?: string;
}

/**
 * Consistent section intro: eyebrow, display title and optional description.
 *
 * The title uses the site's split-gradient style: the leading words render
 * in the solid heading colour (#111827) and the remaining words as a
 * left-to-right gradient — #058FD1 → #111827 on light sections, and
 * #39B4EF → #FFFFFF inside the always-dark bands (context-driven via the
 * `.text-gradient-split` utility in globals.css). Small uppercase labels
 * (eyebrow) use #006BB7 through `text-accent-foreground`.
 */
export function SectionHeading({
  eyebrow,
  title,
  solidWords = 1,
  description,
  align = "left",
  as: Tag = "h2",
  className,
}: SectionHeadingProps) {
  const words = title.split(" ");
  const safeCount = Math.max(0, Math.min(solidWords, words.length - 1));
  const solid = words.slice(0, safeCount).join(" ");
  const rest = words.slice(safeCount).join(" ");

  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow ? (
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-accent-foreground">
          {eyebrow}
        </p>
      ) : null}
      <Tag className="font-display text-3xl text-balance sm:text-4xl">
        {safeCount > 0 ? solid : null}
        {rest ? (
          <>
            {safeCount > 0 ? " " : null}
            <span className="text-gradient-split">{rest}</span>
          </>
        ) : null}
      </Tag>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          {description}
        </p>
      ) : null}
    </div>
  );
}
