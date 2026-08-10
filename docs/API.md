# API Reference

Apex Technology's custom server logic is implemented as Next.js Route Handlers under `app/api/`. Most data access happens directly from Server Components and the Supabase client (governed by RLS) rather than through a traditional REST API — these routes exist specifically for cases that need custom server-side logic (public form submission, health checks) or, in the future, external webhook receivers.

## Conventions

- **Base path**: all routes are served under `/api` on the deployed app's origin (e.g., `https://yourdomain.com/api/health`).
- **Content type**: requests and responses use `application/json` unless otherwise noted.
- **Validation**: request bodies are validated with the corresponding Zod schema from `lib/validations/*` before any database access.
- **Auth**: unless a route documents an auth requirement below, it is public and unauthenticated. Authenticated data access for logged-in customers/staff is handled directly via Server Components + Supabase RLS, not through `/api`.

## Endpoints

### `GET /api/health`

Liveness/health check for uptime monitors and deployment verification.

**Auth required:** No

**Response `200`:**
```json
{
  "ok": true,
  "service": "apex-technology",
  "timestamp": "2026-08-04T14:05:00.000Z"
}
```

---

### `POST /api/leads`

Accepts a contact/quote inquiry from the public site and inserts it into the `leads` table with `status = "new"`.

**Auth required:** No

**Request body:**
```json
{
  "fullName": "Juan Dela Cruz",
  "email": "juan@example.com",
  "phone": "+63 917 000 0000",
  "businessName": "Dela Cruz Trading",
  "serviceInterest": "website-development",
  "budgetRange": "50000-100000",
  "preferredContact": "email",
  "message": "We need a new company website with an online catalog."
}
```

Validated by `contactSchema` (`lib/validations/contact.ts`): `fullName` (min 2 chars), `email` (valid email), `phone` (optional, min 7 chars if provided), `businessName` (min 2 chars), `serviceInterest` and `budgetRange` (non-empty), `preferredContact` (`"email" | "phone" | "whatsapp"`), `message` (20–2000 chars).

**Response `200` (Supabase configured):**
```json
{ "ok": true, "message": "Thank you. Our team will respond shortly." }
```

**Response `200` (demo mode — Supabase not configured):**
```json
{
  "ok": true,
  "mode": "demo",
  "message": "Inquiry received in demo mode. Connect Supabase to persist leads."
}
```

**Response `400` (validation failed):**
```json
{ "ok": false, "error": "Validation failed", "details": { "fieldErrors": { "email": ["Enter a valid email address"] }, "formErrors": [] } }
```

**Response `500` (insert failed / unexpected error):**
```json
{ "ok": false, "error": "Unable to save your inquiry right now." }
```

---

### `POST /api/contact`

Accepts a contact form submission and inserts it into `leads`, using the same `contactSchema` validation as `/api/leads`. Functionally overlaps with `/api/leads`; new contact-entry UI should standardize on one of these two routes going forward to avoid duplicated logic.

**Auth required:** No

**Request body:** same shape as `/api/leads` (see above).

**Response `201` (success):**
```json
{ "success": true }
```

**Response `422` (validation failed):**
```json
{
  "error": "Please check the form for errors and try again.",
  "issues": { "email": ["Enter a valid email address"] }
}
```

**Response `400` (malformed JSON body):**
```json
{ "error": "Invalid request body." }
```

**Response `500` (insert failed / unexpected error):**
```json
{ "error": "We couldn't submit your request. Please try again." }
```

---

### `GET /auth/callback`

Not a JSON API route — this is the Supabase Auth code-exchange redirect endpoint used by email verification links, password reset links, and (if enabled) OAuth providers. It reads a `code` query parameter, calls `supabase.auth.exchangeCodeForSession(code)`, and issues an HTTP redirect to `next` (defaulting to `/dashboard`) on success, or to `/auth/error?error=...` on failure. See [ARCHITECTURE.md](ARCHITECTURE.md#4-authentication-flow).

## Error Format

Route Handlers in this codebase do not yet share one single error envelope (see `/api/leads` vs `/api/contact` above) — new routes should standardize on:

```json
{
  "ok": false,
  "error": "Human-readable message safe to show the user",
  "issues": { "fieldName": ["Validation message"] }
}
```

with the corresponding HTTP status:

| Status | Meaning |
|---|---|
| `400` | Malformed request (e.g., invalid JSON body) |
| `401` | Missing or invalid authentication |
| `403` | Authenticated but not authorized (role/permission/RLS denial) |
| `404` | Resource not found (or hidden by RLS, indistinguishable by design) |
| `422` | Body parsed but failed schema validation |
| `429` | Rate limited |
| `500` | Unexpected server error — never leak internal error details here |

Never include stack traces, raw database error messages, or secret values in an error response body — log details server-side (see [SECURITY.md](SECURITY.md#logging)) and return only a safe, generic message to the client.

## Webhook Preparation

No inbound webhooks are implemented yet. `services/integrations/stripe.ts` includes `constructWebhookEvent(payload, signature)`, prepared for a future `POST /api/webhooks/stripe` route. When implemented, webhook routes must:

1. Read the **raw request body** (not parsed JSON) for signature verification — most providers sign the exact byte stream.
2. Verify the signature using the provider's SDK/secret (`STRIPE_WEBHOOK_SECRET` for Stripe) before trusting the payload.
3. Respond `200` quickly and do heavier processing (e.g., invoice/payment record updates) asynchronously or in a way that tolerates the provider's retry behavior.
4. Be idempotent — providers redeliver events, so handlers must safely no-op on an already-processed event ID.
5. Never require a session cookie or CSRF token — authenticity comes entirely from the signature check, since the caller is the external provider, not a browser.

The same pattern applies to a future PayMongo webhook (`services/integrations/paymongo.ts`) once `PAYMONGO_SECRET_KEY` is configured.

## Versioning

The API is currently unversioned (`/api/<resource>`) because it is small and consumed only by this app's own frontend. If/when external consumers or breaking changes are introduced, adopt a path-based version prefix (`/api/v1/...`) rather than headers, keep the current unversioned routes as aliases for `v1` during a deprecation window, and document breaking changes in this file before removing an old version.
