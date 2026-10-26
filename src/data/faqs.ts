import type { FaqItem } from "./types";

/**
 * Reusable FAQs shared by the Contact page and the Services pages.
 * Service-specific FAQs live in `services.ts` alongside each service.
 */
export const generalFaqs: FaqItem[] = [
  {
    question: "How do we start working together?",
    answer:
      "Send me a message through the contact form with a short description of what you need. I'll reply to arrange a free discovery call, after which you receive a clear scope and a fixed quote before any work begins.",
  },
  {
    question: "How much do your services cost?",
    answer:
      "Every project is quoted individually based on scope, complexity and timeline. After the discovery call you receive a fixed quote — you'll never get surprise invoices mid-project.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "It depends entirely on scope. A landing page can take a week or two; a full web application usually takes longer. You get an estimated timeline during planning, and I flag risks early if anything changes.",
  },
  {
    question: "Can you work with my existing codebase or tools?",
    answer:
      "Yes. I regularly join existing projects. We start with a short review of the current code or tool setup so I can work within your conventions instead of forcing a rewrite.",
  },
  {
    question: "Do you offer support after launch?",
    answer:
      "Every project includes an agreed support window after delivery. Ongoing maintenance, monitoring and improvements are available by arrangement — see the final stage of my process.",
  },
];
