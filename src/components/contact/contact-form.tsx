"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { ActionButton } from "@/components/layout/action-button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { budgetOptions, serviceOptions } from "@/data/site";
import { contactFormSchema, type ContactFormValues } from "@/lib/contact-schema";

type FormStatus = "idle" | "success" | "error";

interface ContactApiResponse {
  ok: boolean;
  message?: string;
  errors?: Record<string, string>;
}

const DEFAULT_SUCCESS_MESSAGE = "Thanks — your message has been received.";

/** Inline validation message, announced to screen readers via role="alert". */
function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="text-xs text-destructive">
      {message}
    </p>
  );
}

/**
 * Contact form — the only client component on the /contact page.
 *
 * Spam controls (all invisible to humans):
 *  - Honeypot: the hidden "Website" field below must stay empty; any value
 *    marks the submission as bot traffic on the server.
 *  - Time trap: `startedAt` is stamped on mount; the server rejects
 *    submissions younger than 2 seconds.
 * The server re-validates everything with the same shared zod schema and
 * the form NEVER shows success unless the API returned ok: true.
 */
export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [successMessage, setSuccessMessage] = useState("");
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    setError,
    setValue,
    reset,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      company: "",
      // "" renders the Radix Select placeholder; the schema requires a real
      // option before submission, so the cast is contained to this default.
      service: "" as unknown as ContactFormValues["service"],
      budget: "",
      message: "",
      website: "",
      startedAt: "",
    },
  });

  // Time trap: stamp when the form mounts so the server can reject
  // suspiciously fast (bot) submissions.
  useEffect(() => {
    setValue("startedAt", new Date().toISOString());
  }, [setValue]);

  // Radix Select is controlled via <Controller> (avoids watch() for full
  // React-Compiler compatibility). The initial "" makes Radix render its
  // placeholder (documented behaviour).

  const onSubmit = handleSubmit(async (values) => {
    setServerError(null);

    // "" means "not selected" for the optional select — send undefined so the
    // shared schema treats it as omitted.
    const payload = {
      fullName: values.fullName,
      email: values.email,
      company: values.company ? values.company : undefined,
      service: values.service,
      budget: values.budget ? values.budget : undefined,
      message: values.message,
      website: values.website,
      startedAt: values.startedAt,
    };

    let data: ContactApiResponse | null = null;
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      data = (await response.json().catch(() => null)) as ContactApiResponse | null;

      // Only a genuine ok:true from the server counts as success.
      if (response.ok && data?.ok) {
        setSuccessMessage(data.message || DEFAULT_SUCCESS_MESSAGE);
        setStatus("success");
        return;
      }

      // Server-side validation errors → map them onto the form fields.
      if (data?.errors) {
        for (const [fieldName, message] of Object.entries(data.errors)) {
          if (fieldName in contactFormSchema.shape) {
            setError(fieldName as keyof ContactFormValues, {
              type: "server",
              message,
            });
          }
        }
      }
      setServerError(data?.message || "Your message couldn't be sent. Please try again.");
      setStatus("error");
    } catch {
      setServerError(
        "A network error occurred. Please check your connection and try again."
      );
      setStatus("error");
    }
  });

  function handleSendAnother() {
    reset();
    setSuccessMessage("");
    setServerError(null);
    setStatus("idle");
    // Re-arm the time trap for the fresh form.
    setValue("startedAt", new Date().toISOString());
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex flex-col items-center justify-center gap-4 py-12 text-center"
      >
        <span className="flex size-14 items-center justify-center rounded-full bg-primary/10">
          <CheckCircle2 aria-hidden="true" className="size-8 text-teal-600 dark:text-teal-400" />
        </span>
        <h3 className="font-display text-2xl font-bold tracking-tight">Message received!</h3>
        <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
          {successMessage}
        </p>
        <div className="mt-2 flex flex-col items-center gap-3 sm:flex-row">
          <ActionButton href="/" size="md">
            Back to home
          </ActionButton>
          <ActionButton variant="text" size="md" type="button" onClick={handleSendAnother}>
            Send another message
          </ActionButton>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <h2 className="font-display text-xl font-semibold tracking-tight">Send a message</h2>
      <p className="mt-1.5 text-sm text-muted-foreground">
        Fill in the form and I&apos;ll get back to you personally.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {/* Full name */}
        <div className="space-y-2">
          <Label htmlFor="fullName">
            Full Name <span className="text-destructive">*</span>
          </Label>
          <Input
            id="fullName"
            type="text"
            autoComplete="name"
            placeholder="Jane Smith"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            {...register("fullName")}
          />
          <FieldError id="fullName-error" message={errors.fullName?.message} />
        </div>

        {/* Email */}
        <div className="space-y-2">
          <Label htmlFor="email">
            Email Address <span className="text-destructive">*</span>
          </Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="jane@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
          <FieldError id="email-error" message={errors.email?.message} />
        </div>

        {/* Company (optional) */}
        <div className="space-y-2">
          <Label htmlFor="company">
            Company or business <span className="text-muted-foreground">(optional)</span>
          </Label>
          <Input
            id="company"
            type="text"
            autoComplete="organization"
            placeholder="Acme Inc."
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? "company-error" : undefined}
            {...register("company")}
          />
          <FieldError id="company-error" message={errors.company?.message} />
        </div>

        {/* Service needed */}
        <div className="space-y-2">
          <Label htmlFor="service">
            Service needed <span className="text-destructive">*</span>
          </Label>
          <Controller
            control={control}
            name="service"
            render={({ field }) => (
              <Select
                value={field.value}
                onValueChange={(value) => {
                  field.onChange(value);
                  if (errors.service) clearErrors("service");
                }}
                disabled={isSubmitting}
              >
                <SelectTrigger
                  id="service"
                  className="w-full"
                  aria-invalid={Boolean(errors.service)}
                  aria-describedby={errors.service ? "service-error" : undefined}
                >
                  <SelectValue placeholder="Select a service" />
                </SelectTrigger>
                <SelectContent>
                  {serviceOptions.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          <FieldError id="service-error" message={errors.service?.message} />
        </div>

        {/* Estimated budget (optional) */}
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="budget">
            Estimated budget <span className="text-muted-foreground">(optional)</span>
          </Label>
          <Controller
            control={control}
            name="budget"
            render={({ field }) => (
              <Select
                value={field.value}
                onValueChange={(value) => {
                  field.onChange(value);
                  if (errors.budget) clearErrors("budget");
                }}
                disabled={isSubmitting}
              >
                <SelectTrigger
                  id="budget"
                  className="w-full sm:max-w-xs"
                  aria-invalid={Boolean(errors.budget)}
                  aria-describedby={errors.budget ? "budget-error" : undefined}
                >
                  <SelectValue placeholder="Not sure yet? That's fine" />
                </SelectTrigger>
                <SelectContent>
                  {budgetOptions.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          <FieldError id="budget-error" message={errors.budget?.message} />
        </div>

        {/* Project details */}
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="message">
            Project details <span className="text-destructive">*</span>
          </Label>
          <Textarea
            id="message"
            rows={6}
            className="min-h-36"
            placeholder="Tell me a little about what you need, who it's for and any deadlines I should know about…"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            {...register("message")}
          />
          <FieldError id="message-error" message={errors.message?.message} />
          <p className="text-xs text-muted-foreground">Minimum 20 characters.</p>
        </div>

        {/* Honeypot: hidden from humans and assistive tech, tempting to spam
            bots. Any value in here marks the submission as bot traffic — the
            server silently pretends success and drops it. */}
        <div className="hidden" aria-hidden="true">
          <Label htmlFor="website">Website</Label>
          <Input
            id="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("website")}
          />
        </div>
        {/* Time-trap timestamp, stamped on mount (see useEffect above). */}
        <input type="hidden" {...register("startedAt")} />
      </div>

      {/* Server-side errors (validation, rate limit, delivery…) */}
      {serverError ? (
        <Alert variant="destructive" className="mt-5">
          <AlertCircle aria-hidden="true" />
          <AlertTitle>Message not sent</AlertTitle>
          <AlertDescription>{serverError}</AlertDescription>
        </Alert>
      ) : null}

      <div className="mt-6 flex flex-col gap-3">
        <ActionButton
          type="submit"
          size="lg"
          disabled={isSubmitting}
          className="w-full sm:w-auto"
        >
          {isSubmitting ? (
            <>
              <Loader2 aria-hidden="true" className="animate-spin" />
              Sending…
            </>
          ) : (
            "Send message"
          )}
        </ActionButton>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Your details are only used to respond to your inquiry and are never
          shared with third parties.
        </p>
      </div>
    </form>
  );
}
