"use client";

import * as React from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";
import type { ProjectImage } from "@/data/types";

/* ------------------------------------------------------------------ */
/* Screenshot showcase                                                  */
/*                                                                      */
/* Used when a project's imagery is real application screenshots        */
/* (`variant: "screenshot"`). Renders a clickable hero frame and a      */
/* responsive gallery; every screenshot can be inspected at full size   */
/* in an accessible lightbox (Esc/backdrop to close, arrow keys and     */
/* buttons to move between screenshots).                                */
/* ------------------------------------------------------------------ */

const ENLARGE_PILL_CLASS =
  "pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-deep/80 px-2.5 py-1 text-[11px] font-semibold text-deep-foreground opacity-0 backdrop-blur transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100";

function objectPositionStyle(image: ProjectImage) {
  return image.objectPosition
    ? { objectPosition: image.objectPosition }
    : undefined;
}

interface ScreenshotShowcaseProps {
  images: ProjectImage[];
  /** Disclosure rendered with the screenshots (e.g. synthetic-data notice). */
  note?: string;
}

/** Hero frame for the first screenshot — opens the lightbox at index 0. */
export function ScreenshotHero({ images, note }: ScreenshotShowcaseProps) {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);
  const image = images[0];

  if (!image) return null;

  return (
    <Section spacing="sm">
      <figure className="hero-enter overflow-hidden rounded-2xl border shadow-card [--reveal-delay:320ms]">
        <button
          type="button"
          onClick={() => setActiveIndex(0)}
          aria-label="Enlarge the main application screenshot"
          className="group relative block w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <span
            className={cn(
              "relative block bg-muted",
              image.frame === "standard" ? "aspect-[16/10]" : "aspect-[21/9]"
            )}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              quality={90}
              sizes="(max-width: 1152px) 100vw, 1152px"
              style={objectPositionStyle(image)}
              className="object-cover"
            />
            <span className={ENLARGE_PILL_CLASS}>
              <Expand aria-hidden="true" className="size-3" />
              Enlarge
            </span>
          </span>
        </button>
        <figcaption className="border-t bg-card px-4 py-3 text-xs text-muted-foreground">
          {image.caption ?? image.alt}
          {note ? (
            <span className="mt-1 block text-[11px] text-muted-foreground/80">
              {note}
            </span>
          ) : null}
        </figcaption>
      </figure>

      <Lightbox
        images={images}
        activeIndex={activeIndex}
        onNavigate={setActiveIndex}
        onClose={() => setActiveIndex(null)}
      />
    </Section>
  );
}

/** Responsive gallery for the remaining screenshots — each opens the lightbox. */
export function ScreenshotGallery({ images, note }: ScreenshotShowcaseProps) {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);
  const galleryImages = images.slice(1);

  if (galleryImages.length === 0) return null;

  return (
    <Section spacing="md">
      <div data-reveal>
        <SectionHeading
          eyebrow="Gallery"
          title="Application screenshots."
          description={note}
        />
      </div>
      <div
        data-reveal-group
        className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {galleryImages.map((image, index) => (
          <figure
            key={image.src}
            className="overflow-hidden rounded-2xl border shadow-card"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(index + 1)}
              aria-label={`Enlarge screenshot: ${image.caption ?? image.alt}`}
              className="group relative block w-full cursor-zoom-in text-left focus-visible:outline-2 focus-visible:outline-ring"
            >
              <span className="relative block aspect-[16/10] bg-muted">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  quality={90}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  style={objectPositionStyle(image)}
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <span className={ENLARGE_PILL_CLASS}>
                  <Expand aria-hidden="true" className="size-3" />
                  Enlarge
                </span>
              </span>
            </button>
            <figcaption className="border-t bg-card px-4 py-3 text-xs text-muted-foreground">
              {image.caption ?? image.alt}
            </figcaption>
          </figure>
        ))}
      </div>

      <Lightbox
        images={images}
        activeIndex={activeIndex}
        onNavigate={setActiveIndex}
        onClose={() => setActiveIndex(null)}
      />
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Lightbox                                                             */
/* ------------------------------------------------------------------ */

interface LightboxProps {
  images: ProjectImage[];
  activeIndex: number | null;
  onNavigate: (index: number) => void;
  onClose: () => void;
}

function Lightbox({
  images,
  activeIndex,
  onNavigate,
  onClose,
}: LightboxProps) {
  const total = images.length;
  const image = activeIndex !== null ? images[activeIndex] : null;

  const step = React.useCallback(
    (direction: 1 | -1) => {
      if (activeIndex === null) return;
      onNavigate((activeIndex + direction + total) % total);
    },
    [activeIndex, total, onNavigate]
  );

  return (
    <Dialog
      open={activeIndex !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent
        className="max-w-5xl gap-3 p-3 sm:p-4"
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            step(-1);
          }
          if (event.key === "ArrowRight") {
            event.preventDefault();
            step(1);
          }
        }}
      >
        {image ? (
          <>
            <DialogTitle className="sr-only">
              {image.caption ?? image.alt}
            </DialogTitle>
            <DialogDescription className="sr-only">
              Screenshot viewed at full size. Use the arrow keys to move
              between screenshots, and Escape to close.
            </DialogDescription>

            <div className="relative flex items-center justify-center rounded-md bg-muted/50">
              <Image
                key={image.src}
                src={image.src}
                alt={image.alt}
                width={image.width ?? 1600}
                height={image.height ?? 1000}
                priority
                quality={90}
                sizes="(min-width: 1024px) 60rem, 100vw"
                className="mx-auto h-auto max-h-[72vh] w-auto max-w-full rounded-md"
              />

              {total > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Previous screenshot"
                    className="absolute left-2 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full border bg-background/90 shadow-sm backdrop-blur transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring"
                  >
                    <ChevronLeft aria-hidden="true" className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Next screenshot"
                    className="absolute right-2 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full border bg-background/90 shadow-sm backdrop-blur transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring"
                  >
                    <ChevronRight aria-hidden="true" className="size-4" />
                  </button>
                </>
              ) : null}
            </div>

            <div className="flex items-start justify-between gap-4 px-1">
              <p className="text-xs leading-relaxed text-muted-foreground">
                {image.caption ?? image.alt}
              </p>
              {total > 1 ? (
                <span className="shrink-0 text-xs font-medium tabular-nums text-muted-foreground">
                  {(activeIndex ?? 0) + 1} / {total}
                </span>
              ) : null}
            </div>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
