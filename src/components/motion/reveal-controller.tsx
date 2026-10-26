"use client";

import { useEffect } from "react";

const GROUP_STAGGER_MS = 70;
const GROUP_STAGGER_MAX_MS = 350;

/**
 * Drives the homepage entrance system.
 *
 * - Elements marked `data-reveal` fade up once when they enter the viewport.
 * - Elements marked `data-reveal-group` reveal their direct children with a
 *   small, capped stagger when the group enters the viewport.
 *
 * Progressive-enhancement guarantees:
 * - Hiding is done HERE (JavaScript only), so without JS nothing is ever
 *   hidden and the page renders fully.
 * - With `prefers-reduced-motion` (or no IntersectionObserver support)
 *   nothing is hidden and nothing animates.
 * - Reveals run exactly once per element; already-revealed elements are
 *   never re-hidden (safe under React StrictMode double-invocation).
 */
export function RevealController() {
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const soloElements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    );
    const groups = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal-group]")
    );

    if (soloElements.length === 0 && groups.length === 0) return;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      // Content must stay fully visible — skip the effect entirely.
      return;
    }

    const reveal = (el: HTMLElement) => {
      el.classList.add("is-revealed");
      el.classList.remove("reveal-pending");
    };

    let hiddenCount = 0;

    // Hide below-the-fold targets just before observing them. Elements
    // already visible on load stay untouched (the hero has its own
    // pure-CSS entrance, so nothing above the fold depends on this).
    for (const el of soloElements) {
      if (el.classList.contains("is-revealed")) continue;
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) continue;
      el.classList.add("reveal-pending");
      hiddenCount += 1;
    }

    for (const group of groups) {
      if (group.classList.contains("is-revealed")) continue;
      if (group.getBoundingClientRect().top < window.innerHeight * 0.92)
        continue;
      const items = Array.from(group.children) as HTMLElement[];
      items.forEach((item, index) => {
        if (item.classList.contains("is-revealed")) return;
        item.classList.add("reveal-pending");
        item.style.setProperty(
          "--reveal-delay",
          `${Math.min(index * GROUP_STAGGER_MS, GROUP_STAGGER_MAX_MS)}ms`
        );
        hiddenCount += 1;
      });
    }

    if (hiddenCount === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          const el = entry.target as HTMLElement;
          if (el.hasAttribute("data-reveal-group")) {
            Array.from(el.children).forEach((child) =>
              reveal(child as HTMLElement)
            );
          } else {
            reveal(el);
          }
        }
      },
      // Reveal slightly before the element fully enters, for a natural feel.
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    for (const el of soloElements) {
      if (el.classList.contains("reveal-pending")) observer.observe(el);
    }
    for (const group of groups) {
      if (group.querySelector(".reveal-pending")) observer.observe(group);
    }

    return () => observer.disconnect();
  }, []);

  return null;
}
