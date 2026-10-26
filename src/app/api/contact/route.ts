import { NextResponse } from "next/server";
import { siteConfig } from "@/data/site";
import { deliverInquiry } from "@/lib/contact-delivery";
import { contactFormSchema } from "@/lib/contact-schema";
import { checkRateLimit } from "@/lib/rate-limit";

/**
 * POST /api/contact — receives contact-form submissions.
 *
 * Pipeline: parse → validate (shared zod schema) → honeypot → time trap →
 * rate limit → deliver. Every response is JSON of the shape
 * `{ ok: boolean, message?: string, errors?: Record<string, string> }`.
 *
 * Uses nodejs runtime because delivery may touch the filesystem
 * (local dev log via node:fs/promises).
 */
export const runtime = "nodejs";

/** Flatten a zod error into a `{ fieldName: firstMessage }` map. */
function flattenFieldErrors(error: unknown): Record<string, string> {
  const fieldErrors: Record<string, string> = {};
  if (!error || typeof error !== "object" || !("issues" in error)) return fieldErrors;

  for (const issue of (error as { issues: { path: PropertyKey[]; message: string }[] }).issues) {
    const field = issue.path[0];
    if (typeof field === "string" && !fieldErrors[field]) {
      fieldErrors[field] = issue.message;
    }
  }
  return fieldErrors;
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const first = forwarded?.split(",")[0]?.trim();
  return first || "unknown";
}

export async function POST(request: Request) {
  try {
    // 1. Parse the JSON body safely.
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
    }

    // 2. Validate with the shared schema (client validates too — this is the source of truth).
    const parsed = contactFormSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please correct the highlighted fields.",
          errors: flattenFieldErrors(parsed.error),
        },
        { status: 400 }
      );
    }
    const data = parsed.data;

    // 3. Honeypot: real users never see the hidden "Website" field. Bots
    //    that fill it get a fake success so they don't adapt — nothing is
    //    rate-limited or delivered.
    if (data.website && data.website.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    // 4. Time trap: submissions faster than a human can type are rejected.
    const startedMs = Date.parse(data.startedAt ?? "");
    if (Number.isFinite(startedMs) && Date.now() - startedMs < 2000) {
      return NextResponse.json(
        { ok: false, message: "Form submitted too quickly. Please try again." },
        { status: 400 }
      );
    }

    // 5. Rate limit: 5 submissions per IP per hour, sliding window.
    const rateLimit = checkRateLimit(getClientIp(request));
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { ok: false, message: "Too many submissions. Please try again later or email me directly." },
        { status: 429 }
      );
    }

    // 6. Deliver through the first configured channel (Resend / webhook /
    //    local dev log) and answer honestly — never fake success.
    const { delivered, channel } = await deliverInquiry(data);

    if (!delivered) {
      if (channel === "not_configured") {
        return NextResponse.json(
          {
            ok: false,
            message: `The form isn't configured to receive messages yet. Please email me directly at ${siteConfig.email}.`,
          },
          { status: 503 }
        );
      }
      return NextResponse.json(
        {
          ok: false,
          message: `Your message couldn't be delivered. Please email me directly at ${siteConfig.email}.`,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, message: "Thanks — your message has been received." });
  } catch (error) {
    console.error("[/api/contact] Unexpected error:", error);
    return NextResponse.json(
      { ok: false, message: "Something went wrong. Please try again later." },
      { status: 500 }
    );
  }
}
