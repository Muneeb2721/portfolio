import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { FaqItem } from "@/data/types";
import { cn } from "@/lib/utils";

export interface FAQAccordionProps {
  items: FaqItem[];
  className?: string;
}

/** Accessible single-open accordion for FAQ lists. */
export function FAQAccordion({ items, className }: FAQAccordionProps) {
  if (items.length === 0) return null;

  return (
    <Accordion
      type="single"
      collapsible
      className={cn("w-full", className)}
    >
      {items.map((item, index) => (
        <AccordionItem
          key={item.question}
          value={`faq-${index}`}
          className="mb-3 rounded-xl border bg-card px-5 last:border-b"
        >
          <AccordionTrigger className="py-4.5 text-[15px] font-semibold hover:no-underline">
            {item.question}
          </AccordionTrigger>
          <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
            {item.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
