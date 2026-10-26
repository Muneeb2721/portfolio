import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { PageLayout } from "@/components/layout/page-layout";

export const metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <PageLayout>
      <div className="flex min-h-[60vh] items-center justify-center px-4 py-20">
        <div className="mx-auto max-w-md text-center">
          <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
            <Compass aria-hidden="true" className="size-7" />
          </span>
          <p className="mt-6 font-display text-6xl font-bold tracking-tight text-primary">
            404
          </p>
          <h1 className="mt-3 font-display text-2xl font-semibold tracking-tight">
            This page doesn&apos;t exist.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            The link may be outdated or the address mistyped. Try one of the
            main pages below instead.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-teal-600 dark:hover:bg-teal-500"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              Back to home
            </Link>
            <Link
              href="/projects"
              className="inline-flex h-11 items-center rounded-lg border px-6 text-sm font-medium transition-colors hover:border-primary/50 hover:text-primary"
            >
              Browse projects
            </Link>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
