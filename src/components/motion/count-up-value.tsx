"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const DURATION_MS = 1100;

interface CountUpValueProps {
  /** Verified statistic value, e.g. "6" or "12+". */
  value: string;
  className?: string;
}

/** Parses a leading integer; returns null when the value is not countable. */
function parseLeadingNumber(value: string): {
  target: number;
  suffix: string;
} | null {
  const match = value.match(/^(\d+)(.*)$/);
  if (!match) return null;
  const target = Number.parseInt(match[1], 10);
  if (!Number.isFinite(target) || target <= 0) return null;
  return { target, suffix: match[2] ?? "" };
}

/**
 * One-shot count-up for a genuine, verified numeric statistic.
 *
 * - SSR and first paint render the final value (no layout shift, no
 *   hydration mismatch).
 * - When the number enters the viewport the digits count up once, keeping
 *   any suffix ("+") intact. Never replays on subsequent scrolls.
 * - Skipped entirely for reduced-motion users and non-numeric values.
 */
export function CountUpValue({ value, className }: CountUpValueProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const parsed = parseLeadingNumber(value);
    if (!el || !parsed) return;
    if (el.dataset.counted === "true") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const { target, suffix } = parsed;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        if (el.dataset.counted === "true") return;
        el.dataset.counted = "true";

        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / DURATION_MS, 1);
          const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
          el.textContent = `${Math.round(eased * target)}${suffix}`;
          if (progress < 1) requestAnimationFrame(tick);
        };
        el.textContent = `0${suffix}`;
        requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref} data-count-value className={cn("tabular-nums", className)}>
      {value}
    </span>
  );
}
