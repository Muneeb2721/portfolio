"use client";

import { useEffect, useState } from "react";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { ServiceCard } from "@/components/shared/service-card";
import type { ServiceRecord } from "@/data/types";
import { cn } from "@/lib/utils";

const AUTOPLAY_DELAY_MS = 4500;

export interface ServicesCarouselProps {
  services: ServiceRecord[];
  className?: string;
}

/**
 * Auto-playing horizontal carousel for the home-page services preview.
 *
 * Desktop shows three cards per view (two on tablet, one on mobile) and the
 * carousel advances on its own so the remaining services slide into view.
 * Previous/next buttons sit inside the viewport on tablet and up; dot
 * navigation is available everywhere. Autoplay pauses while hovered and is
 * disabled entirely for users who prefer reduced motion.
 */
export function ServicesCarousel({ services, className }: ServicesCarouselProps) {
  const [api, setApi] = useState<CarouselApi>();
  const [currentSnap, setCurrentSnap] = useState(0);
  const [snapCount, setSnapCount] = useState(0);

  // Created once; the factory is SSR-safe (window is only touched at init).
  const [autoplayPlugin] = useState(() =>
    Autoplay({
      delay: AUTOPLAY_DELAY_MS,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    })
  );

  useEffect(() => {
    if (!api) return;

    const update = () => {
      setSnapCount(api.scrollSnapList().length);
      setCurrentSnap(api.selectedScrollSnap());
    };

    update();
    api.on("select", update);
    api.on("reInit", update);
    return () => {
      api.off("select", update);
      api.off("reInit", update);
    };
  }, [api]);

  // Respect reduced-motion: stop the automatic rotation entirely.
  useEffect(() => {
    if (!api) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      autoplayPlugin.stop();
    }
  }, [api, autoplayPlugin]);

  return (
    <div className={cn("flex flex-col", className)}>
      <Carousel
        setApi={setApi}
        opts={{ align: "start", loop: true }}
        plugins={[autoplayPlugin]}
        className="group/carousel"
        aria-label="Services overview carousel"
      >
        <CarouselContent>
          {services.map((service) => (
            <CarouselItem
              key={service.slug}
              className="basis-full sm:basis-1/2 lg:basis-1/3"
            >
              <ServiceCard service={service} />
            </CarouselItem>
          ))}
        </CarouselContent>

        <div className="mt-2 flex items-center justify-center gap-4">
          <CarouselPrevious className="static left-auto top-auto size-11 translate-y-0 rounded-full border bg-background/80 shadow-sm transition-colors hover:bg-background" />
          {snapCount > 1 ? (
            <div className="flex items-center">
              {Array.from({ length: snapCount }).map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => api?.scrollTo(index)}
                  aria-label={`Go to services slide ${index + 1} of ${snapCount}`}
                  aria-current={currentSnap === index ? "true" : undefined}
                  className="inline-flex size-11 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring"
                >
                  <span
                    className={cn(
                      "block rounded-full transition-all duration-300",
                      currentSnap === index
                        ? "h-2 w-6 bg-primary"
                        : "h-2 w-2 bg-muted-foreground/40 group-hover/carousel:bg-muted-foreground/70"
                    )}
                  />
                </button>
              ))}
            </div>
          ) : null}
          <CarouselNext className="static right-auto top-auto size-11 translate-y-0 rounded-full border bg-background/80 shadow-sm transition-colors hover:bg-background" />
        </div>
      </Carousel>
    </div>
  );
}
