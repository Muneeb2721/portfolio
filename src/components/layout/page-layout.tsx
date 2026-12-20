import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";
import { RevealController } from "@/components/motion/reveal-controller";
import { FloatingWhatsApp } from "@/components/shared/floating-whatsapp";

/**
 * Shared page shell: sticky header, flexible main (keeps the footer pinned
 * to the bottom on short pages via min-h-screen flex) and the global footer.
 * Mounts the one-shot scroll-reveal driver once so every page gets the same
 * entrance system without per-page wiring. The floating WhatsApp shortcut is
 * mounted here so it appears on every page at every viewport width (it
 * replaced the WhatsApp icon button that used to live in the navbar pill).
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
      <FloatingWhatsApp />
    </div>
  );
}
