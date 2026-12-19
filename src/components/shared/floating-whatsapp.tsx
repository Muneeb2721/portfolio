import { MessageCircle } from "lucide-react";
import { whatsapp } from "@/data/site";

/**
 * Floating WhatsApp shortcut shown on phone-width screens on every page.
 * Hidden from md upwards (the header carries a full "WhatsApp Me" button
 * there). Respects the bottom safe-area inset so it clears iOS home bars.
 */
export function FloatingWhatsApp() {
  return (
    <a
      href={whatsapp.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open WhatsApp chat"
      className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-4 z-40 flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:hidden"
    >
      <MessageCircle aria-hidden="true" className="size-6" />
    </a>
  );
}
