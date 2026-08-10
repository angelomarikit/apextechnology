# Security

This document describes the security model of Apex Technology and the practices contributors must follow to keep it intact.

## Environment & Secrets

- `.env.local` (and any `.env*.local` file) is gitignored and must never be committed. Only `.env.example` — containing variable names with no real values — is tracked.
- `SUPABASE_SERVICE_ROLE_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `PAYMONGO_SECRET_KEY`, `RESEND_API_KEY`, and `OPENAI_API_KEY` are server-only secrets. None of them may ever be prefixed with `NEXT_PUBLIC_` or referenced from a Client Component.
- Only `NEXT_PUBLIC_*` variables (`NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_SITE_NAME`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, analytics IDs) are safe to ship to the browser — everything else is meant to stay on the server.
- In production, secrets live only in Vercel's encrypted environment variable store, scoped per environment (Production/Preview/Development). Rotate a key immediately via the Supabase/Stripe/etc. dashboard if it is ever exposed (committed, logged, pasted publicly).

## Authentication

- Authentication is fully delegated to **Supabase Auth** — the app never stores or hashes passwords itself.
- Sessions are managed via HTTP-only cookies set by `@supabase/ssr`, refreshed on every request by the root `middleware.ts`. Tokens are never persisted to `localStorage`.
- Password requirements (enforced by Zod in `lib/validations/auth.ts`) require a minimum of 8 characters with at least one uppercase letter, one lowercase letter, and one number for registration and reset flows.
- Email verification should remain **required** in production (Supabase Authentication → Providers → Email → Confirm email) so unverified addresses cannot reach the customer dashboard.
- Route-level protection is enforced in `lib/supabase/middleware.ts`: unauthenticated users are redirected away from `/dashboard/**` and `/admin/**`, and customers attempting to reach `/admin/**` are redirected to `/forbidden`.

## Row Level Security (RLS)

- **RLS is the real authorization boundary** — every table in the schema has RLS enabled, and policies are enforced by PostgreSQL regardless of which client (browser, server, or a raw API call with a stolen anon key) issues the request. UI-level role checks (`lib/permissions/check.ts`) are a UX convenience, not the security control.
- Policies are built from SECURITY DEFINER helper functions (`current_user_role()`, `has_permission()`, `is_admin()`, `is_project_member()`, `is_customer_owner()`) with a locked `search_path`, preventing `search_path`-hijacking attacks against SECURITY DEFINER functions.
- When adding a new table, it must be created with RLS enabled and explicit policies from day one — a table with RLS disabled is readable/writable by any authenticated (or even anonymous, depending on grants) client. See [DATABASE.md](DATABASE.md#row-level-security-overview) for the full policy model.
- When testing new features, verify behavior as each role (`customer`, `employee`, `project_manager`, `administrator`, `owner`) — not just as an admin — to catch RLS gaps early.

## Service Role Usage

- `lib/supabase/admin.ts` creates a client authenticated with `SUPABASE_SERVICE_ROLE_KEY`, which **bypasses RLS entirely**.
- Use it only for operations that must legitimately cross RLS boundaries on the server (e.g., system-level provisioning, scheduled jobs, admin scripts) — never as a shortcut to avoid writing a proper RLS policy.
- Never import `lib/supabase/admin.ts` into a Client Component or any code path that could end up in the client bundle. Keep it confined to Server Components, Route Handlers, and server-only scripts.
- Every use of the admin client should be code-reviewed with the same scrutiny as a raw SQL statement running as a database superuser, because that's effectively what it is.

## File Security

- Uploaded files are stored in Supabase Storage buckets, namespaced by owning entity ID (`customer_id`, `project_id`, `ticket_id`, `profile_id`) as the first path segment.
- Private buckets (`customer-assets`, `project-files`, `deliverables`, `ticket-attachments`) are access-controlled by storage RLS policies that check the caller's ownership/role against that path segment — never assume a "private" bucket is safe without a matching policy.
- Public buckets (`avatars`, `blog-images`, `portfolio-images`) are intentionally world-readable; never upload sensitive or customer-confidential files to them.
- Validate file type and size on the client (for UX) **and** re-validate on the server/via Storage policies before accepting an upload — client-side checks alone can be bypassed.

## Input Validation

- All form and API input is validated with **Zod** schemas (`lib/validations/*`) before it touches the database. React Hook Form uses the same schemas client-side (via `@hookform/resolvers`) so validation logic is defined exactly once and can't drift between client and server.
- Route Handlers must call `schema.safeParse()` (not `parse()`) on request bodies and return a structured `422`/`400` error rather than throwing — see [API.md](API.md#error-format).
- Never trust `request.json()` output directly in a database query; always pass it through its Zod schema first.

## XSS

- React escapes all interpolated content by default — avoid `dangerouslySetInnerHTML` entirely. The one legitimate use case (rendering blog post `content`) must sanitize HTML server-side (e.g., with a dedicated sanitizer library) before rendering if/when a rich-text editor is introduced; plain Markdown-to-safe-HTML rendering is preferred over accepting raw HTML from any user-editable field.
- Never interpolate unescaped user input into `<script>` tags, inline event handlers, or `href`/`src` attributes without validating the scheme (block `javascript:` URLs).
- Treat all `jsonb` fields (`onboarding_forms.schema`, `onboarding_responses.responses`, `site_settings.value`, `audit_logs.old_data`/`new_data`) as untrusted when rendering their contents back into the UI.

## CSRF

- Route Handlers under `app/api/*` that mutate data should only be called from same-origin requests; Next.js's default fetch/form behavior combined with the Supabase SSR cookie (`SameSite=Lax` by default) mitigates classic CSRF for cookie-authenticated requests.
- Do not lower cookie `SameSite` settings without a specific cross-origin requirement, and if one arises, add explicit CSRF token verification for the affected mutation routes rather than relying on `SameSite` alone.
- Webhook endpoints (future Stripe/PayMongo integrations) are the exception — they are intentionally called cross-origin by the payment provider and must instead verify a cryptographic signature (`constructWebhookEvent` in `services/integrations/stripe.ts`) rather than relying on cookies/CSRF tokens at all.

## Rate Limiting

- Public, unauthenticated endpoints most exposed to abuse are `/api/leads`, `/api/contact`, and the auth flows (login, register, password reset) — these should have rate limiting applied at the edge (Vercel's built-in protections, or a middleware-based limiter keyed by IP) before high-traffic production launch.
- Supabase Auth has built-in rate limits on sign-in/sign-up/password-reset attempts; do not disable or loosen them.
- When adding new public mutation endpoints, default to rate-limiting them rather than assuming abuse won't happen.

## Logging

- Server-side errors are currently logged via `console.error` inside Route Handlers (e.g., failed lead inserts) and surfaced as generic messages to the client — never leak internal error details (stack traces, SQL, secret values) in an API response body.
- In production, route `console.error`/`console.warn` output to Vercel's log drains or an external log aggregator, and avoid logging full request bodies that may contain PII (emails, phone numbers, payment references) beyond what's necessary for debugging.

## Audit Logs

- The `audit_logs` table records sensitive actions with `action`, `table_name`, `record_id`, `old_data`/`new_data` snapshots, `ip_address`, `user_agent`, and the acting `profile_id`.
- Audit logs are intended to be append-only from the application's perspective — no UI or API path should expose an "edit" or "delete" action against this table; only `view_audit_logs`-permitted staff (administrators/owners by default) can read it, enforced by RLS.
- As new sensitive mutations are added (role changes, invoice voids, payment refunds, permission grants), write a corresponding `audit_logs` entry so the platform maintains a full accountability trail.

## Backups

- Rely on Supabase's automated backups as the primary recovery mechanism (see [DATABASE.md](DATABASE.md#backups) for retention/PITR details per plan tier), and take a manual snapshot before any high-risk migration or bulk data change.
- Any manually exported database dump contains customer PII and billing data — store it encrypted, access-controlled, and outside the git repository; never attach a raw dump to a support ticket, chat message, or public issue.
- Periodically verify backups are restorable, not just that they exist — an untested backup is not a guaranteed recovery path.
