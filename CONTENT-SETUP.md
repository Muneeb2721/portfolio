# Content & Form Setup Checklist

Before going live with this portfolio, work through this list. Everything
marked as a placeholder lives in **`src/data/site.ts`** unless noted otherwise.

---

## 1. Contact form delivery

The form posts to `POST /api/contact`. Delivery is configured through
environment variables (copy `.env.example` to `.env` and choose **one** channel):

### Option A — Resend (email)

1. Create an account at [resend.com](https://resend.com) and verify your domain
   (or use the `onboarding@resend.dev` test sender while trying things out).
2. Create an API key.
3. Set the variables:
   ```
   RESEND_API_KEY=re_xxxxxxxxxxxx
   CONTACT_TO_EMAIL=you@yourdomain.com
   ```
4. Inquiries arrive as plain-text emails with subject
   `New project inquiry — <Full Name>` containing every submitted field
   (name, email, company, service, budget, message, timestamp).

### Option B — Generic webhook (Zapier / Make / n8n / your own endpoint)

1. Create a "catch hook" in your automation tool and copy its URL.
2. Set the variable:
   ```
   CONTACT_WEBHOOK_URL=https://hooks.example.com/…
   ```
3. The webhook receives the full inquiry as JSON:
   `{ fullName, email, company?, service, budget?, message, startedAt?, receivedAt }`.

### What happens with NO configuration

- **Development** (`NODE_ENV !== "production"`): each submission is appended as
  a JSON line to `db/contact-inquiries.jsonl` (the directory is created
  automatically) and logged to the console. The form is genuinely functional
  in dev without any setup.
- **Production**: the API answers `503` with a clear "not configured" message
  that points visitors at the email address from `siteConfig.email`. The form
  **never** shows a fake success state — success only renders when the server
  actually returned `ok: true`.

> Keep secrets server-side only. None of these variables use the
> `NEXT_PUBLIC_` prefix, so they are never shipped to the browser.

---

## 2. Spam & abuse controls (already in place)

- **Shared validation** — client (react-hook-form + zod) and server validate
  with the exact same schema (`src/lib/contact-schema.ts`).
- **Honeypot** — a hidden "Website" field; any filled value is silently
  dropped (the bot still sees `ok: true` so it doesn't adapt).
- **Time trap** — submissions younger than 2 seconds (timestamped on form
  mount) are rejected.
- **Rate limit** — max 5 submissions per IP per hour (sliding in-memory
  window in `src/lib/rate-limit.ts`).
- **Honest errors** — rate limiting, delivery failure and misconfiguration
  each return distinct, user-friendly error messages.

---

## 3. Placeholders to replace before production

All in **`src/data/site.ts`** (each is marked `// [PLACEHOLDER]` in the file):

- [ ] `name` / `initials` — your real name and wordmark initials
- [ ] `email` — your professional contact email
- [ ] `location` — where you are based / how you work
- [ ] `availability` — only keep if accurate (set to empty string to hide the chip)
- [ ] `responseTime` — only keep if accurate
- [ ] `socials` — real GitHub/LinkedIn/… URLs (remove entries you don't use)
- [ ] `NEXT_PUBLIC_SITE_URL` — your production domain (in `.env`)

Elsewhere in the codebase:

- [ ] Experience entries — `src/data/experience.ts`
- [ ] Sample projects — `src/data/projects.ts` (all entries are marked
      `isSample: true` and render a visible "Sample" badge)
- [ ] Services copy — `src/data/services.ts`

---

## 4. Verifying the setup

1. `bun run dev`, open `/contact`, submit the form with a realistic message.
2. In dev without env vars: check the last line of `db/contact-inquiries.jsonl`.
3. With Resend/webhook configured: confirm the email or webhook payload
   arrives.
4. Submit 6 times quickly from one machine to confirm the 429 rate-limit
   response appears on the 6th attempt.
