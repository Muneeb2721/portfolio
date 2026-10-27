import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";
import { RevealController } from "@/components/motion/reveal-controller";

/**
 * Shared page shell: sticky header, flexible main (keeps the footer pinned
 * to the bottom on short pages via min-h-screen flex) and the global footer.
 * Mounts the one-shot scroll-reveal driver once so every page gets the same
 * entrance system without per-page wiring.
 */
export function PageLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <RevealController />
      <SiteHeader />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
