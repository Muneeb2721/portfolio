import { z } from "zod";
import { businessTypeOptions } from "@/data/site";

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
  whatsapp: z
    .string({ message: "Please enter your WhatsApp number." })
    .trim()
    .regex(
      /^\+?[0-9][0-9\s-]{6,19}$/,
      "Please enter a valid WhatsApp number (e.g. +92 300 1234567)."
    ),
  businessType: z.enum(businessTypeOptions, {
    message: "Please select your business type.",
  }),
  message: z
    .string({ message: "Please describe what you need." })
    .min(20, "Please provide at least 20 characters so I can give you a useful answer.")
    .max(5000, "Message must be 5000 characters or fewer."),
  /** Honeypot — must stay empty. Any non-empty value is treated as a bot on the server. */
  website: z.string().max(200).optional(),
  /** ISO timestamp captured when the form mounts; used for the time trap on the server. */
  startedAt: z.string().optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

/** Business type option (e.g. "Restaurant"). */
export type ContactBusinessType = ContactFormValues["businessType"];
