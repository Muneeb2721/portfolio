"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Container } from "./container";
import { ActionButton } from "./action-button";
import { ThemeToggle } from "./theme-toggle";
import { SocialLinks } from "@/components/shared/social-links";
import { siteConfig, whatsapp } from "@/data/site";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} — home`}
      className="flex items-center gap-3 rounded-md"
    >
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-deep font-display text-sm font-bold tracking-tight text-white dark:bg-primary dark:text-primary-foreground">
        {siteConfig.initials}
      </span>
      <span className="flex flex-col leading-tight">
        <span className="font-display font-semibold tracking-tight">
          {siteConfig.name}
        </span>
        {!compact ? (
          <span className="hidden text-xs text-muted-foreground sm:block">
            {siteConfig.role}
          </span>
        ) : null}
      </span>
    </Link>
  );
}

/**
 * Global site header. The hamburger-triggered navigation drawer is the
 * agreed navigation pattern on BOTH desktop and mobile (per spec).
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        Skip to main content
      </a>
      <header className="sticky top-0 z-50 w-full border-b bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/75">
        <Container>
          <div className="flex h-16 items-center justify-between gap-3">
            <Wordmark />

            <div className="flex items-center gap-2 sm:gap-3">
              <ActionButton
                href={whatsapp.href}
                external
                size="sm"
                className="hidden sm:inline-flex"
              >
                <MessageCircle aria-hidden="true" className="size-4" />
                WhatsApp Me
              </ActionButton>
              <ActionButton
                href={whatsapp.href}
                external
                size="icon"
                aria-label="Chat with me on WhatsApp"
                className="sm:hidden"
              >
                <MessageCircle aria-hidden="true" className="size-5" />
              </ActionButton>

              <Sheet open={open} onOpenChange={setOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="outline"
                    size="icon"
                    className="size-10"
                    aria-label="Open navigation menu"
                  >
                    <Menu aria-hidden="true" className="size-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent
                  side="right"
                  className="flex w-full flex-col gap-0 overflow-y-auto p-0 sm:max-w-md"
                >
                  <SheetTitle className="sr-only">Navigation menu</SheetTitle>
                  <SheetDescription className="sr-only">
                    Site navigation, theme switch and contact links
                  </SheetDescription>

                  <div className="flex items-center gap-3 border-b px-6 py-5 pr-14">
                    <Wordmark compact />
                  </div>

                  <div className="flex flex-1 flex-col gap-6 px-6 py-6">
                    <nav aria-label="Main navigation">
                      <ul className="flex flex-col gap-1">
                        {siteConfig.navLinks.map((link, index) => {
                          const active = isActive(pathname, link.href);
                          return (
                            <li
                              key={link.href}
                              className="drawer-item"
                              style={{
                                "--drawer-index": index,
                              } as React.CSSProperties}
                            >
                              <Link
                                href={link.href}
                                onClick={() => setOpen(false)}
                                aria-current={active ? "page" : undefined}
                                className={cn(
                                  "flex items-center justify-between rounded-lg px-4 py-3 text-base font-medium transition-colors",
                                  active
                                    ? "bg-primary/10 text-primary"
                                    : "text-foreground/80 hover:bg-muted hover:text-foreground"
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
                        })}
                      </ul>
                    </nav>

                    <div
                      className="drawer-item mt-auto flex flex-col gap-5"
                      style={{
                        "--drawer-index": siteConfig.navLinks.length,
                      } as React.CSSProperties}
                    >
                      <div className="flex items-center justify-between rounded-xl border px-4 py-3">
                        <span className="text-sm font-medium">Appearance</span>
                        <ThemeToggle />
                      </div>

                      {siteConfig.availability ? (
                        <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
                          <span
                            aria-hidden="true"
                            className="size-2 rounded-full bg-primary"
                          />
                          {siteConfig.availability}
                        </div>
                      ) : null}

                      <SocialLinks socials={siteConfig.socials} className="flex items-center gap-1" />

                      <ActionButton
                        href="/contact"
                        className="w-full group/cta"
                        onClick={() => setOpen(false)}
                      >
                        Start a Project
                      </ActionButton>
                      <p className="text-xs text-muted-foreground">
                        {siteConfig.responseTime}
                      </p>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </Container>
      </header>
    </>
  );
}
