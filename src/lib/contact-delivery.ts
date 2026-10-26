import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import type { ContactFormValues } from "@/lib/contact-schema";

/**
 * SERVER-ONLY contact inquiry delivery.
 *
 * Resolution order (first configured channel wins):
 *   1. Resend email API      — RESEND_API_KEY + CONTACT_TO_EMAIL
 *   2. Generic webhook       — CONTACT_WEBHOOK_URL (Zapier/Make/n8n/…)
 *   3. Local dev log         — non-production only, appends a JSON line to
 *                              db/contact-inquiries.jsonl so the form is
 *                              genuinely functional during development.
 *   4. Nothing configured    — reported via channel "not_configured"; the
 *                              API route turns this into a clear 503 so the
 *                              UI never shows a fake success.
 *
 * Secrets are only ever read here, on the server, at delivery time.
 */

export interface DeliveryResult {
  delivered: boolean;
  channel: "resend" | "webhook" | "local-dev-log" | "not_configured";
}

/** Human-readable plain-text summary used as the Resend email body. */
function formatInquiryText(data: ContactFormValues, receivedAt: string): string {
  const company = data.company?.trim() ? data.company.trim() : "—";
  const budget = data.budget ? data.budget : "Not specified";

  return [
    "New project inquiry from the portfolio contact form",
    "------------------------------------------------------------",
    `Name:     ${data.fullName}`,
    `Email:    ${data.email}`,
    `Company:  ${company}`,
    `Service:  ${data.service}`,
    `Budget:   ${budget}`,
    "",
    "Project details:",
    data.message,
    "",
    `Received: ${receivedAt}`,
  ].join("\n");
}

async function deliverViaResend(
  data: ContactFormValues,
  receivedAt: string
): Promise<DeliveryResult> {
  const apiKey = process.env.RESEND_API_KEY ?? "";
  const toEmail = process.env.CONTACT_TO_EMAIL ?? "";

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Portfolio Contact Form <onboarding@resend.dev>",
        to: [toEmail],
        subject: `New project inquiry — ${data.fullName}`,
        text: formatInquiryText(data, receivedAt),
      }),
    });

    if (response.ok) {
      return { delivered: true, channel: "resend" };
    }

    const detail = await response.text().catch(() => "");
    console.error(
      `[contact-delivery] Resend delivery failed (${response.status}): ${detail.slice(0, 300)}`
    );
    return { delivered: false, channel: "resend" };
  } catch (error) {
    console.error("[contact-delivery] Resend request error:", error);
    return { delivered: false, channel: "resend" };
  }
}

async function deliverViaWebhook(
  data: ContactFormValues,
  receivedAt: string
): Promise<DeliveryResult> {
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL ?? "";

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, receivedAt }),
    });

    if (response.ok) {
      return { delivered: true, channel: "webhook" };
    }

    console.error(
      `[contact-delivery] Webhook delivery failed with status ${response.status}`
    );
    return { delivered: false, channel: "webhook" };
  } catch (error) {
    console.error("[contact-delivery] Webhook request error:", error);
    return { delivered: false, channel: "webhook" };
  }
}

async function deliverToLocalDevLog(
  data: ContactFormValues,
  receivedAt: string
): Promise<DeliveryResult> {
  const filePath = path.join(process.cwd(), "db", "contact-inquiries.jsonl");

  try {
    await mkdir(path.dirname(filePath), { recursive: true });
    const line = `${JSON.stringify({ ...data, receivedAt, channel: "local-dev-log" })}\n`;
    await appendFile(filePath, line, "utf8");
    console.log(
      `[contact-delivery] Inquiry from ${data.email} appended to ${filePath}`
    );
    return { delivered: true, channel: "local-dev-log" };
  } catch (error) {
    console.error("[contact-delivery] Failed to append local dev log:", error);
    return { delivered: false, channel: "local-dev-log" };
  }
}

/**
 * Attempt to deliver a validated inquiry through the first configured
 * channel. Never throws — failures are reported in the result so the API
 * route can respond with an honest error.
 */
export async function deliverInquiry(data: ContactFormValues): Promise<DeliveryResult> {
  const receivedAt = new Date().toISOString();

  if (process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL) {
    return deliverViaResend(data, receivedAt);
  }

  if (process.env.CONTACT_WEBHOOK_URL) {
    return deliverViaWebhook(data, receivedAt);
  }

  if (process.env.NODE_ENV !== "production") {
    return deliverToLocalDevLog(data, receivedAt);
  }

  return { delivered: false, channel: "not_configured" };
}
