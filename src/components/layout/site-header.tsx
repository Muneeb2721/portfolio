"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Container } from "./container";
import { ActionButton } from "./action-button";
import { ThemeToggle } from "./theme-toggle";
import { SocialLinks } from "@/components/shared/social-links";
import { siteConfig, whatsapp } from "@/data/site";
import { getAllProjects } from "@/data/projects";
import { getAllServices } from "@/data/services";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Case-study titles carry a " — …" suffix; menu items use the short name. */
function shortLabel(title: string) {
  const splitAt = title.indexOf(" — ");
  return splitAt > 0 ? title.slice(0, splitAt) : title;
}

interface MenuItem {
  label: string;
  href: string;
}

function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} — home`}
      className="flex min-w-0 items-center gap-2.5 rounded-md sm:gap-3"
    >
      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-deep font-display text-sm font-bold tracking-tight text-white sm:size-9 dark:bg-primary dark:text-primary-foreground">
        {siteConfig.initials}
      </span>
      <span className="flex min-w-0 flex-col leading-tight">
        <span className="truncate whitespace-nowrap font-display text-[15px] font-semibold tracking-tight sm:text-base">
          {siteConfig.name}
        </span>
        {!compact ? (
          <span className="hidden whitespace-nowrap text-xs text-muted-foreground sm:block">
            {siteConfig.role}
          </span>
        ) : null}
      </span>
    </Link>
  );
}

/**
 * Global site header — a floating pill navbar with fully rounded ends,
 * floating directly on the page with no background band of its own. At the
 * top of every page the petrol dot-grid hero/banner shows around it (the
 * dots belong to the page, not the navbar — matching the reference
 * navbar); when scrolled, the clean pill simply travels over the content
 * on its card surface and shadow.
 * Desktop (lg+): inline centred links; "Projects" and "Services" open
 * hover/focus dropdowns with their sub-pages. Below lg: the brand CTA
 * button and a hamburger that opens a dropdown panel with accordion
 * sub-menus, theme toggle and contact links (mirroring the reference
 * mobile menu).
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  /* Close the mobile panel when navigating (it overlays the page). */
  React.useEffect(() => {
    setOpen(false);
  }, [pathname]);

  /* Escape closes the mobile panel. */
  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const projectItems: MenuItem[] = [
    { label: "All projects", href: "/projects" },
    ...getAllProjects().map((project) => ({
      label: shortLabel(project.title),
      href: `/projects/${project.slug}`,
    })),
  ];

  const serviceItems: MenuItem[] = [
    { label: "All services", href: "/services" },
    ...getAllServices().map((service) => ({
      label: service.title,
      href: `/services/${service.slug}`,
    })),
  ];

  const getSubItems = (href: string): MenuItem[] | null => {
    if (href === "/projects") return projectItems;
    if (href === "/services") return serviceItems;
    return null;
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        Skip to main content
      </a>
      <header className="sticky top-0 z-50 w-full -mb-[80px] pointer-events-none sm:-mb-[88px]">
        <Container className="relative px-2.5 py-3 sm:px-6 lg:px-8">
          {/* Floating pill navbar — fully rounded on both sides, no dotted
              background band behind it. The negative margin on <header>
              lets the page hero/banner (with its petrol dot texture) flow
              up behind the transparent header, so at the top of every page
              the dots surround the pill exactly like the reference navbar. */}
          <div className="pointer-events-auto flex h-14 items-center justify-between gap-1.5 rounded-full border border-border bg-card pl-4 pr-1.5 text-foreground shadow-lg shadow-black/10 sm:h-16 sm:gap-2 sm:pl-6 sm:pr-3">
            <Wordmark />

            {/* Desktop: inline links; Projects & Services open dropdowns */}
            <nav
              aria-label="Main navigation"
              className="hidden min-w-0 flex-1 items-center justify-center lg:flex"
            >
              <ul className="flex items-center gap-0.5">
                {siteConfig.navLinks.map((link) => {
                  const active = isActive(pathname, link.href);
                  const subItems = getSubItems(link.href);

                  if (!subItems) {
                    return (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "inline-flex items-center rounded-full px-3 py-2 text-sm font-medium transition-colors",
                            active
                              ? "bg-primary/10 text-primary"
                              : "text-foreground/75 hover:bg-muted/70 hover:text-foreground"
                          )}
                        >
                          {link.label}
                        </Link>
                      </li>
                    );
                  }

                  return (
                    <li key={link.href} className="group relative">
                      <Link
                        href={link.href}
                        aria-haspopup="true"
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium transition-colors",
                          active
                            ? "bg-primary/10 text-primary"
                            : "text-foreground/75 hover:bg-muted/70 hover:text-foreground"
                        )}
                      >
                        {link.label}
                        <ChevronDown
                          aria-hidden="true"
                          className="size-3.5 text-muted-foreground transition-transform duration-200 group-focus-within:rotate-180 group-hover:rotate-180"
                        />
                      </Link>
                      {/* Hover/focus dropdown; the pt-2 wrapper bridges the
                          gap so the pointer can travel to the panel. */}
                      <div
                        className={cn(
                          "invisible absolute left-1/2 top-full z-50 -translate-x-1/2 translate-y-1 pt-2 opacity-0",
                          "transition-all duration-200 ease-out",
                          "group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100",
                          "group-hover:visible group-hover:translate-y-0 group-hover:opacity-100"
                        )}
                      >
                        <div className="w-64 rounded-2xl border border-border bg-popover p-2 shadow-xl shadow-black/10">
                          <p className="px-3 pb-1.5 pt-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                            {link.label}
                          </p>
                          <ul className="grid gap-0.5">
                            {subItems.map((item, index) => (
                              <li key={item.href}>
                                <Link
                                  href={item.href}
                                  tabIndex={0}
                                  className={cn(
                                    "flex items-center justify-between rounded-xl px-3 py-2 text-sm transition-colors hover:bg-muted hover:text-foreground",
                                    index === 0
                                      ? "font-semibold text-foreground"
                                      : "text-muted-foreground"
                                  )}
                                >
                                  {item.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Right cluster */}
            <div className="flex shrink-0 items-center gap-1 sm:gap-2">
              <div className="hidden items-center gap-1.5 lg:flex">
                <ThemeToggle className="rounded-full" />
                <ActionButton
                  href={whatsapp.href}
                  external
                  variant="outline"
                  size="icon"
                  aria-label="Chat with me on WhatsApp"
                  className="rounded-full"
                >
                  <MessageCircle aria-hidden="true" className="size-5" />
                </ActionButton>
              </div>

              <ActionButton
                href="/contact"
                size="sm"
                className="rounded-full px-3 sm:px-4"
              >
                Start a Project
              </ActionButton>

              <Button
                variant="ghost"
                size="icon"
                className="size-9 rounded-full sm:size-10 lg:hidden"
                aria-expanded={open}
                aria-controls="mobile-nav-panel"
                aria-label={
                  open ? "Close navigation menu" : "Open navigation menu"
                }
                onClick={() => setOpen((value) => !value)}
              >
                {open ? (
                  <X aria-hidden="true" className="size-5" />
                ) : (
                  <Menu aria-hidden="true" className="size-5" />
                )}
              </Button>
            </div>
          </div>

          {/* Mobile dropdown panel — absolutely positioned so it overlays
              the page instead of pushing content down. */}
          {open ? (
            <div
              id="mobile-nav-panel"
              className="mobile-menu-panel pointer-events-auto absolute inset-x-4 top-full z-50 lg:hidden"
            >
              <div className="max-h-[calc(100dvh-8rem)] overflow-y-auto rounded-3xl border border-border bg-card text-foreground shadow-xl shadow-black/10">
                <nav aria-label="Mobile navigation" className="px-2 py-2">
                  <ul>
                    {siteConfig.navLinks.map((link, index) => {
                      const active = isActive(pathname, link.href);
                      const subItems = getSubItems(link.href);
                      const isLast = index === siteConfig.navLinks.length - 1;

                      if (!subItems) {
                        return (
                          <li key={link.href}>
                            <Link
                              href={link.href}
                              onClick={() => setOpen(false)}
                              aria-current={active ? "page" : undefined}
                              className={cn(
                                "flex items-center justify-between border-b border-border/60 px-3 py-3.5 text-base font-semibold transition-colors hover:bg-muted/60",
                                isLast && "border-b-0",
                                active
                                  ? "bg-primary/10 text-primary"
                                  : "text-foreground/85 hover:text-foreground"
                              )}
                            >
                              {link.label}
                              {active ? (
                                <span
                                  aria-hidden="true"
                                  className="size-1.5 rounded-full bg-primary"
                                />
                              ) : null}
                            </Link>
                          </li>
                        );
                      }

                      return (
                        <li key={link.href}>
                          <Accordion type="single" collapsible>
                            <AccordionItem
                              value={link.href}
                              className="border-b border-border/60"
                            >
                              <AccordionTrigger
                                className={cn(
                                  "items-center rounded-none px-3 py-3.5 text-base font-semibold hover:bg-muted/60 hover:no-underline [&>svg]:size-4.5 [&>svg]:translate-y-0",
                                  active
                                    ? "bg-primary/10 text-primary"
                                    : "text-foreground/85"
                                )}
                              >
                                {link.label}
                              </AccordionTrigger>
                              <AccordionContent className="pb-3">
                                <ul className="grid gap-0.5">
                                  {subItems.map((item, itemIndex) => (
                                    <li key={item.href}>
                                      <Link
                                        href={item.href}
                                        onClick={() => setOpen(false)}
                                        className={cn(
                                          "flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-muted hover:text-foreground",
                                          itemIndex === 0
                                            ? "font-semibold text-foreground"
                                            : "text-muted-foreground"
                                        )}
                                      >
                                        <span
                                          aria-hidden="true"
                                          className="size-1 shrink-0 rounded-full bg-primary/60"
                                        />
                                        {item.label}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </AccordionContent>
                            </AccordionItem>
                          </Accordion>
                        </li>
                      );
                    })}
                  </ul>
                </nav>

                <div className="border-t border-border px-4 py-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Appearance</span>
                    <ThemeToggle className="rounded-full" />
                  </div>
                  {siteConfig.availability ? (
                    <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                      <span
                        aria-hidden="true"
                        className="size-1.5 rounded-full bg-primary"
                      />
                      {siteConfig.availability}
                    </p>
                  ) : null}
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <SocialLinks
                      socials={siteConfig.socials}
                      className="flex items-center gap-1"
                    />
                    <ActionButton
                      href={whatsapp.href}
                      external
                      variant="outline"
                      size="sm"
                      className="rounded-full"
                    >
                      <MessageCircle aria-hidden="true" className="size-4" />
                      WhatsApp
                    </ActionButton>
                  </div>
                  <p className="mt-3 text-xs text-muted-foreground">
                    {siteConfig.responseTime}
                  </p>
                </div>
              </div>
            </div>
          ) : null}
        </Container>
      </header>
    </>
  );
}
