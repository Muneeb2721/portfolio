import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";

/**
 * Shared page shell: sticky header, flexible main (keeps the footer pinned
 * to the bottom on short pages via min-h-screen flex) and the global footer.
 */
export function PageLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
