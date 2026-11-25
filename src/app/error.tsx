"use client";

import Link from "next/link";
import { useEffect } from "react";
import { ArrowLeft, RotateCcw, TriangleAlert } from "lucide-react";
import { PageLayout } from "@/components/layout/page-layout";

/**
 * Global error boundary. Mirrors the not-found page's visual language:
 * accent icon tile, display heading, one primary + one outline action.
 * The raw error message is intentionally not rendered (may contain internals).
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <PageLayout>
      <div className="flex min-h-[60vh] items-center justify-center px-4 py-20">
        <div className="mx-auto max-w-md text-center">
          <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
            <TriangleAlert aria-hidden="true" className="size-7" />
          </span>
          <p className="mt-6 font-display text-6xl font-bold tracking-tight text-primary">
            Oops.
          </p>
          <h1 className="mt-3 font-display text-2xl font-semibold tracking-tight">
            Something went wrong.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            An unexpected error interrupted this page. It has been logged
            &mdash; try again, or head back to the homepage.
          </p>
          {error.digest ? (
            <p className="mt-2 text-xs text-muted-foreground/70">
              Error ID: {error.digest}
            </p>
          ) : null}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={reset}
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-teal-600 dark:hover:bg-teal-500"
            >
              <RotateCcw aria-hidden="true" className="size-4" />
              Try again
            </button>
            <Link
              href="/"
              className="inline-flex h-11 items-center gap-2 rounded-lg border px-6 text-sm font-medium transition-colors hover:border-primary/50 hover:text-primary"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              Back to home
            </Link>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
