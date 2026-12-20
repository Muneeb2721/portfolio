import { whatsapp } from "@/data/site";

/**
 * The official WhatsApp glyph (the simple-icons "whatsapp" brand path,
 * drawn inline so it inherits currentColor) — NOT a generic chat-bubble
 * stand-in. The outer speech bubble with its tail and the handset read
 * unmistakably as WhatsApp at both 24px and 28px.
 */
function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

/**
 * Floating WhatsApp shortcut shown on EVERY page at every viewport width —
 * it replaces the WhatsApp icon button that used to live in the navbar
 * pill. The button gently bobs up and down (.wa-float) while a soft
 * WhatsApp-green ring pulses outward behind it (.wa-ring) — deliberately
 * subtle "a little bit animated" motion; both switch off under
 * prefers-reduced-motion via the global reduced-motion rule. Colours keep
 * the site spec: #25D366 fill (.btn-whatsapp) with the #002E47 glyph.
 * Respects the bottom safe-area inset so it clears iOS home bars.
 */
export function FloatingWhatsApp() {
  return (
    <a
      href={whatsapp.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with me on WhatsApp"
      className="wa-float btn-whatsapp group fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-4 z-40 flex size-12 items-center justify-center rounded-full shadow-lg shadow-black/25 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:right-6 sm:size-14"
    >
      <span
        aria-hidden="true"
        className="wa-ring pointer-events-none absolute inset-0 rounded-full"
      />
      <WhatsAppGlyph className="relative size-6 transition-transform duration-300 group-hover:scale-110 sm:size-7" />
    </a>
  );
}
