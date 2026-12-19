import { Check, MessageCircle } from "lucide-react";
import { Car, Shirt, Stethoscope, UtensilsCrossed } from "lucide-react";
import { ActionButton } from "@/components/layout/action-button";
import { whatsapp } from "@/data/site";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Website Package inclusions & audience — single source for the       */
/* homepage Offers section and the /services lead section.            */
/* ------------------------------------------------------------------ */

const inclusions = [
  {
    title: "The website itself",
    detail:
      "A fast, mobile-first website with your menu, services or catalog.",
  },
  {
    title: "1 year of hosting",
    detail: "Your site stays online for a full year — setup and renewals handled.",
  },
  {
    title: "Domain setup",
    detail: "A professional address like yourbusiness.com, set up for you.",
  },
  {
    title: "WhatsApp ordering or booking",
    detail:
      "Customers browse and send orders — or book a time slot — straight to your WhatsApp.",
  },
  {
    title: "3 months of free changes",
    detail:
      "Menu prices, photos, hours — updated for you, free, for the first 3 months.",
  },
];

const businessTypes = [
  {
    icon: UtensilsCrossed,
    title: "Restaurants",
    line: "Menu browsing and WhatsApp orders — no app for customers to install.",
  },
  {
    icon: Car,
    title: "Car wash services",
    line: "Time-slot booking, so customers don't have to call to get a slot.",
  },
  {
    icon: Shirt,
    title: "Fashion brands",
    line: "A catalog customers browse anytime and order from directly.",
  },
  {
    icon: Stethoscope,
    title: "Clinics",
    line: "Service info, timings and appointment requests in one place.",
  },
];

export interface WebsitePackagePanelProps {
  className?: string;
}

/**
 * The Website Package offer panel: what's included on the left, the
 * business types it serves on the right, and the WhatsApp/details CTAs.
 * No prices are shown anywhere — quotes happen after a short chat.
 */
export function WebsitePackagePanel({ className }: WebsitePackagePanelProps) {
  return (
    <div className={cn("grid gap-6 lg:grid-cols-[1.25fr_1fr]", className)}>
      {/* What's included */}
      <div className="rounded-2xl border bg-card p-6 shadow-card sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-foreground">
          The Website Package — included
        </p>
        <ul className="mt-5 flex flex-col gap-4">
          {inclusions.map((item) => (
            <li key={item.title} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="flex size-6 shrink-0 items-center justify-center rounded-full bg-tint text-accent-foreground"
              >
                <Check className="size-4" />
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground">{item.title}</p>
                <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
                  {item.detail}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ActionButton
            href={whatsapp.href}
            external
            withArrow
            variant="whatsapp"
            className="group/cta w-full sm:w-auto"
          >
            <MessageCircle aria-hidden="true" className="size-4" />
            WhatsApp Me
          </ActionButton>
          <ActionButton
            href="/services/website-package"
            variant="outline"
            className="w-full sm:w-auto"
          >
            See full details
          </ActionButton>
        </div>
      </div>

      {/* Built for */}
      <div className="rounded-2xl border bg-card p-6 shadow-card sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-foreground">
          Built for businesses like
        </p>
        <ul className="mt-5 flex flex-col gap-5">
          {businessTypes.map((type) => (
            <li key={type.title} className="flex items-start gap-3.5">
              <span
                aria-hidden="true"
                className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground"
              >
                <type.icon className="size-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground">{type.title}</p>
                <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
                  {type.line}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
