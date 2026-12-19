import { cn } from "@/lib/utils";

export interface GradientTitleProps {
  /** Full heading text. The first `solidWords` words stay solid; the rest render as the gradient. */
  text: string;
  /** How many leading words keep the solid heading colour (default 1). */
  solidWords?: number;
  /** Heading level (defaults to h2). */
  as?: "h1" | "h2" | "h3";
  id?: string;
  className?: string;
}

/**
 * Split-gradient section heading used across the site: the leading words
 * render in the solid heading colour and the remaining words as a
 * left-to-right gradient. Gradient stops are context-driven — light
 * sections run #058FD1 → #111827, inside `.surface-dark-band` they run
 * #39B4EF → #FFFFFF (see globals.css `.text-gradient-split`).
 */
export function GradientTitle({
  text,
  solidWords = 1,
  as: Tag = "h2",
  id,
  className,
}: GradientTitleProps) {
  const words = text.split(" ");
  const safeCount = Math.max(0, Math.min(solidWords, words.length - 1));
  const solid = words.slice(0, safeCount).join(" ");
  const rest = words.slice(safeCount).join(" ");

  return (
    <Tag id={id} className={cn("text-balance", className)}>
      {safeCount > 0 ? solid : null}
      {rest ? (
        <>
          {safeCount > 0 ? " " : null}
          <span className="text-gradient-split">{rest}</span>
        </>
      ) : null}
    </Tag>
  );
}
