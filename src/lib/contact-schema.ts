import { z } from "zod";
import { budgetOptions, serviceOptions } from "@/data/site";

/**
 * Shared contact-form validation schema.
 *
 * IMPORTANT: this module is imported by BOTH the client (react-hook-form
 * resolver) and the server (/api/contact route), so it must never contain
 * server-only imports — it only depends on plain, serializable constants
 * from `@/data/site`.
 */

export const contactFormSchema = z.object({
  fullName: z
    .string({ message: "Please enter your name." })
    .min(2, "Please enter your name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .email("Please enter a valid email address.")
    .max(200, "Email must be 200 characters or fewer."),
  company: z
    .string()
    .max(120, "Company name must be 120 characters or fewer.")
    .optional(),
  service: z.enum(serviceOptions, {
    message: "Please select the service you need.",
  }),
  // "" (nothing selected yet) is allowed on the client; it is converted to
  // `undefined` before the payload is sent, and means "no preference".
  budget: z.union([z.enum(budgetOptions), z.literal("")]).optional(),
  message: z
    .string({ message: "Please describe your project." })
    .min(20, "Please provide at least 20 characters so I can give you a useful answer.")
    .max(5000, "Message must be 5000 characters or fewer."),
  /** Honeypot — must stay empty. Any non-empty value is treated as a bot on the server. */
  website: z.string().max(200).optional(),
  /** ISO timestamp captured when the form mounts; used for the time trap on the server. */
  startedAt: z.string().optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

/** Service option type (e.g. "Web Development"). */
export type ContactServiceOption = ContactFormValues["service"];

/** Budget option type including the client-side "" (not selected) state. */
export type ContactBudgetOption = NonNullable<ContactFormValues["budget"]>;
