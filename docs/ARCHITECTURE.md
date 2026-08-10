# Architecture

This document describes how Apex Technology is put together: the request lifecycle, frontend organization, backend/data layer, authentication and authorization model, storage, and where future integrations plug in.

## 1. System Overview

Apex Technology is a server-rendered Next.js 15 application (App Router) backed by Supabase. There is no separate backend service — Supabase provides the database (PostgreSQL), authentication, and file storage, and Next.js Route Handlers provide the small amount of custom server logic the frontend needs (lead capture, health checks).

```
┌─────────────────────────────────────────────────────────────────┐
│                         Browser (React 19)                       │
│  Server Components (data fetch) + Client Components (interactivity) │
└───────────────┬───────────────────────────────┬─────────────────┘
                │ HTTPS                          │ HTTPS
                ▼                                ▼
┌─────────────────────────────┐     ┌─────────────────────────────┐
│   Next.js 15 (Vercel)       │     │   Supabase                  │
│  - App Router pages/layouts │────▶│  - PostgreSQL (RLS-secured) │
│  - Route Handlers (app/api) │     │  - Auth (email/password)    │
│  - Middleware (session +    │     │  - Storage (7 buckets)      │
│    route protection)        │     │  - Postgres functions       │
└───────────────┬─────────────┘     └─────────────────────────────┘
                │
                ▼
     services/integrations/*  (Stripe, PayMongo, Resend, OpenAI,
                                analytics — stubbed, opt-in via env vars)
```

Key architectural decisions:

- **Server Components by default.** Pages fetch data directly from Supabase on the server where possible, reducing client-side waterfalls and keeping the service role key off the client entirely.
- **TanStack Query for client-side/interactive state.** Dashboard views that need optimistic updates, polling, or client-triggered mutations (messages, notifications, task boards) use TanStack Query on top of the Supabase browser client.
- **Zod as the single source of truth for input shape.** The same schemas (`lib/validations/*`) validate React Hook Form on the client and Route Handler input on the server.
- **RLS as the real authorization boundary.** UI-level role checks (`lib/permissions/check.ts`) exist for UX (hiding controls, redirecting), but the database enforces access via Row Level Security regardless of what the client sends.
- **Graceful demo mode.** `lib/supabase/is-configured.ts` lets pages and API routes detect a missing Supabase configuration and fall back to static sample data (`lib/demo/*`) instead of crashing — useful for previews and design review before a database exists.

## 2. Frontend Structure

The `app/` directory uses Next.js route groups to segment the site by audience without affecting the URL path:

### `app/(public)` — Marketing site
Publicly accessible, unauthenticated pages: `/`, `/about`, `/services`, `/services/[slug]`, `/pricing`, `/portfolio`, `/portfolio/[slug]`, `/industries`, `/blog`, `/blog/[slug]`, `/faq`, `/contact`. These are primarily Server Components that read from `services`, `service_plans`, `portfolio_projects`, `blog_posts`, `testimonials`, and `faqs`, composed with components from `components/public/`.

### `app/(auth)` — Authentication
`/login`, `/register`, `/forgot-password`, `/reset-password`, `/verify-email`, `/invite`, and `/auth/error`. These pages render forms (React Hook Form + Zod) that call the Supabase browser client directly for `signInWithPassword`, `signUp`, `resetPasswordForEmail`, etc.

### `app/(customer)` — Customer dashboard
Mounted under `/dashboard`. Includes overview, `projects` (with a `[id]` detail route), `files`, `messages`, `approvals`, `revisions`, `invoices`, `payments`, `subscriptions` (with a `[id]` detail route), `support` (list, `new`, and `[id]` detail), `tasks`, `reports`, `notifications`, `onboarding`, and account `settings`. Every route is guarded by middleware and scoped by RLS to the signed-in customer's own data.

### `app/(admin)` — Staff/admin dashboard
Mounted under `/admin`. Includes `leads`, `customers`, `services`, `plans`, `subscriptions`, `projects`, `tasks`, `files`, `messages`, `approvals`, `revisions`, `tickets`, `invoices`, `payments`, `content`, `portfolio`, `testimonials`, `blog`, `team`, `settings`, `reports`, `audit-logs`, and `notifications`. Access requires an `employee`, `project_manager`, `administrator`, or `owner` role; most write actions additionally require specific permissions (see [DATABASE.md](DATABASE.md#roles--permissions)).

### Shared/system routes
- `app/auth/callback` — Supabase's OAuth/email-link code-exchange endpoint.
- `app/forbidden` — shown when an authenticated user lacks access to a route.
- `app/unauthorized` — shown for unauthenticated access to a protected resource.
- `app/maintenance` — static maintenance page, toggled via the `site_settings.maintenance_mode` flag.
- `app/api` — Route Handlers (see [API.md](API.md)).
- `error.tsx` / `global-error.tsx` / `not-found.tsx` — App Router error and 404 boundaries.
- `robots.ts` / `sitemap.ts` — dynamically generated SEO files.

### Component organization
- **`components/ui/`** — shadcn/ui-style primitives built on Radix UI (`accordion`, `alert-dialog`, `avatar`, `checkbox`, `dialog`, `dropdown-menu`, `select`, `switch`, `tabs`, `toast`/`sonner`, `tooltip`, `table`, etc.), styled with Tailwind CSS and `class-variance-authority`. These are unopinionated about business logic.
- **`components/layout/`** — application chrome: `site-header`, `site-footer`, `logo` for the public site, and `dashboard-shell`, `dashboard-sidebar`, `dashboard-topbar`, `dashboard-mobile-nav` for the authenticated customer/admin dashboards.
- **`components/public/`** — marketing page sections (`hero`, `service-card`, `pricing-plans`, `pricing-toggle`, `plan-card`, `portfolio-grid`, `portfolio-card`, `testimonial-card`, `faq-section`, `cta-banner`, `contact-form`, `reveal` for Framer Motion scroll reveals).
- **`components/shared/`** — cross-cutting utilities used by both dashboards and the marketing site: `providers` (TanStack Query provider), `page-header`, `section-heading`, `stat-card`, `status-badge`, `empty-state`, `loading-state`, `container`.

## 3. Backend / Supabase Layer

Supabase provides three services consumed by the app:

1. **PostgreSQL database** — the full schema is defined in `supabase/migrations/001_initial_schema.sql` (34 tables, 18 enum types, security-definer helper functions, `updated_at` triggers, RLS policies, and seed data). See [DATABASE.md](DATABASE.md).
2. **Auth** — email/password authentication with email verification, password reset, and session cookies managed via `@supabase/ssr`.
3. **Storage** — 7 buckets for avatars, customer assets, project files, deliverables, ticket attachments, and public content images.

### Supabase client variants (`lib/supabase/`)
- **`client.ts`** — `createBrowserClient()` for use in Client Components; relies on the public URL/anon key and RLS for authorization.
- **`server.ts`** — `createClient()` for Server Components and Route Handlers; reads/writes the Supabase session via Next.js `cookies()`, still bound by RLS as the authenticated user.
- **`admin.ts`** — `createAdminClient()` using `SUPABASE_SERVICE_ROLE_KEY`. Bypasses RLS entirely. Restricted to trusted server-only code paths (e.g., provisioning, admin scripts) — never imported into client bundles.
- **`middleware.ts`** — `updateSession()`, called from the root `middleware.ts` on every request to refresh the auth session cookie and enforce route protection (see below).
- **`is-configured.ts`** — a single `isSupabaseConfigured()` check used to toggle demo mode across pages and API routes.

## 4. Authentication Flow

1. **Registration** — a customer submits the register form (`registerSchema` in `lib/validations/auth.ts`); the client calls `supabase.auth.signUp()` with `full_name`/`business_name` in `options.data`. Supabase creates an `auth.users` row and fires the `on_auth_user_created` trigger.
2. **Auto-provisioning** — the `handle_new_user()` Postgres function (SECURITY DEFINER) automatically inserts a matching `public.profiles` row (role defaulted to `customer`) and a `public.customers` row, pulling `first_name`, `last_name`, `display_name`, and `company_name` out of `raw_user_meta_data`.
3. **Email verification** — Supabase sends a confirmation link pointing at `/auth/callback?code=...`. The callback route exchanges the code for a session (`supabase.auth.exchangeCodeForSession`) and redirects to `/dashboard` (or `next` if provided), or to `/auth/error` on failure.
4. **Login** — `supabase.auth.signInWithPassword()` from `/login`; session cookies are set via `@supabase/ssr` and refreshed automatically by the middleware on subsequent requests.
5. **Password reset** — `/forgot-password` calls `resetPasswordForEmail()`, which emails a link back to `/auth/callback?next=/reset-password`; `/reset-password` then calls `updateUser({ password })`.
6. **Staff invites** — `/invite` accepts an invitation token (sent by an admin via Supabase Auth's invite mechanism or a future email integration) and lets a new staff member set a password, after which an admin assigns their `employee_role` and `role_id`.
7. **Session refresh & route protection** — every request passes through the root `middleware.ts`, which calls `updateSession()`:
   - Refreshes the Supabase session cookie.
   - Redirects unauthenticated users away from `/dashboard/**` and `/admin/**` to `/login?next=<original path>`.
   - Redirects authenticated users away from auth pages (login/register/etc.) to `/dashboard`.
   - For `/admin/**`, looks up the caller's role slug and redirects `customer`-role users to `/forbidden`.

## 5. Authorization / RBAC

Authorization is enforced in two complementary layers:

- **Application layer** (`lib/constants/permissions.ts`, `lib/permissions/check.ts`) — a static map of `Role → Permission[]` used for UI decisions (showing/hiding admin nav items, disabling buttons) and for the middleware's coarse route gating. Roles: `customer`, `employee`, `project_manager`, `administrator`, `owner`.
- **Database layer** (Postgres, see `SECTION 17`/`SECTION 20` of the migration) — SECURITY DEFINER helper functions (`current_user_role()`, `has_permission(text)`, `is_admin()`, `is_project_member(uuid)`, `is_customer_owner(uuid)`) are called directly inside RLS policies, so even a direct API call with a valid session token cannot read or write data the caller's role/permissions don't allow — independent of what the Next.js layer does.

The two layers are kept in sync by convention: `lib/constants/permissions.ts` mirrors the `permissions` seed data and `role_permissions` mapping in the SQL migration. See [DATABASE.md](DATABASE.md#roles--permissions) for the full role/permission matrix.

## 6. Database

Full table-by-table documentation lives in [DATABASE.md](DATABASE.md). At a glance, the schema is organized into:

- **Access control** — `roles`, `permissions`, `role_permissions`.
- **Identity** — `profiles` (extends `auth.users`), `customers` (billable account per customer profile).
- **Catalog** — `services`, `service_plans`, `plan_features`.
- **Sales** — `leads`.
- **Billing** — `subscriptions`, `subscription_addons`, `invoices`, `invoice_items`, `payments`.
- **Delivery** — `projects`, `project_members`, `milestones`, `tasks`, `task_comments`, `project_messages`, `message_attachments`, `files`, `approvals`, `revision_requests`.
- **Support** — `support_tickets`, `ticket_replies`.
- **Engagement** — `notifications`, `onboarding_forms`, `onboarding_responses`.
- **Marketing content** — `portfolio_projects`, `testimonials`, `blog_categories`, `blog_posts`, `faqs`, `site_settings`.
- **Governance** — `audit_logs`.

Every table has RLS enabled and an `updated_at` column maintained by a shared trigger (`set_updated_at()`).

## 7. Storage Buckets

| Bucket | Public | Purpose |
|---|---|---|
| `avatars` | Yes | Profile pictures, path-namespaced by `profile_id` |
| `customer-assets` | No | Files a customer uploads (briefs, brand assets), namespaced by `customer_id` |
| `project-files` | No | Working files exchanged during delivery, namespaced by `project_id` |
| `deliverables` | No | Final approved deliverables, namespaced by `project_id` |
| `ticket-attachments` | No | Support ticket attachments, namespaced by `ticket_id` |
| `blog-images` | Yes | Blog post cover/inline images |
| `portfolio-images` | Yes | Portfolio case study covers and galleries |

Private buckets use `storage.foldername(name)[1]` (the first path segment) as the owning record's ID, and RLS storage policies compare that against the caller's `customer_id`/`project_id`/role. See [SUPABASE_SETUP.md](SUPABASE_SETUP.md#storage-buckets) for the exact policy logic.

## 8. Realtime & Messaging Notes

Project messaging (`project_messages`, `message_attachments`) and notifications (`notifications`) are modeled as regular RLS-protected tables and are currently read via standard queries (Server Components + TanStack Query refetch/invalidation on the client). Supabase's Realtime service can be layered on top without a schema change:

- Enable the `supabase_realtime` publication for `project_messages` and `notifications` in the Supabase dashboard (Database → Replication) or via `alter publication supabase_realtime add table ...`.
- Subscribe from the browser client (`supabase.channel(...).on('postgres_changes', ...)`) inside a Client Component, scoped to the current `project_id`/`profile_id`.
- Because RLS applies to Realtime subscriptions too, a customer can only receive change events for rows they're already allowed to `select`.

This is intentionally not enabled by default so the initial deployment stays simple (polling via TanStack Query's `staleTime`/`refetchInterval`); it is the recommended first upgrade for a more "live" chat/notification experience.

## 9. API Routes

Custom server logic lives in `app/api/*` Route Handlers rather than a separate backend:

- `GET /api/health` — liveness check for uptime monitors and deployment verification.
- `POST /api/leads` — validates and inserts a contact/quote request into `leads`, with a demo-mode fallback when Supabase isn't configured.
- `POST /api/contact` — validates a contact form submission with the shared `contactSchema` and inserts into `leads`.

Full request/response contracts are documented in [API.md](API.md). Additional internal endpoints (webhooks, authenticated mutation routes) should follow the same pattern: Zod validation at the boundary, a typed JSON response shape, and use of `lib/supabase/server.ts` (or `admin.ts` only when RLS must be intentionally bypassed).

## 10. Future Integrations

The `services/integrations/` directory contains typed, environment-gated stubs so these providers can be wired in without restructuring the app:

- **Stripe** (`stripe.ts`) — checkout session creation and webhook signature verification, gated on `STRIPE_SECRET_KEY` / `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` / `STRIPE_WEBHOOK_SECRET`.
- **PayMongo** (`paymongo.ts`) — payment intents for local rails (GCash, Maya, cards), gated on `PAYMONGO_SECRET_KEY`. This is the primary planned payment path given the PHP-denominated pricing model.
- **Resend** (`email.ts`) — transactional email (invoices, ticket updates, invites), gated on `RESEND_API_KEY` (SendGrid supported as an alternative).
- **OpenAI** (`openai.ts`) — planned content-assist and support-reply drafting, gated on `OPENAI_API_KEY`.
- **Analytics** (`analytics.ts`) — Google Analytics and Meta Pixel, gated on `NEXT_PUBLIC_GA_MEASUREMENT_ID` / `NEXT_PUBLIC_META_PIXEL_ID`, loaded only when configured to avoid affecting Core Web Vitals or requiring cookie consent infrastructure prematurely.

Each stub's `isXConfigured()` helper is the single source of truth for whether a feature is "live" — UI and API routes should check it before exposing the corresponding action (e.g., hide the "Pay Now" button until PayMongo is configured).

## 11. Scalability

- **Stateless application tier.** Next.js on Vercel scales horizontally per-request; there is no in-process session or job state, so no sticky sessions are required.
- **Database as the bottleneck to watch.** All heavy relational logic (RBAC checks, aggregation for reports) executes in PostgreSQL. The migration pre-indexes every foreign key plus commonly filtered/sorted columns (`status`, `created_at`) and adds trigram (`pg_trgm`) indexes for fuzzy text search on names/emails/titles — see [DATABASE.md](DATABASE.md#indexing).
- **Read scaling.** Supabase supports read replicas and connection pooling (PgBouncer/Supavisor) for higher concurrency without application changes.
- **Storage scaling.** Buckets are namespaced by owning entity ID, which keeps storage policies O(1) and avoids full-table scans; large media (portfolio galleries, deliverables) can be moved behind a CDN (Vercel's or Supabase's) with no schema change.
- **Background/async work.** As volume grows, invoice generation, email notifications, and report aggregation are natural candidates to move into Supabase Edge Functions or a queue, rather than executing synchronously in Route Handlers.
- **Caching.** Public marketing content (services, plans, portfolio, blog, FAQs) changes infrequently and is a good candidate for Next.js's built-in data cache / ISR (`revalidate`) to reduce database load as traffic grows.
