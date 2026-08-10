# Production Launch Checklist

Work through this checklist before announcing a production launch or handing the site over to real customers. It complements the step-by-step process in [VERCEL_DEPLOYMENT.md](VERCEL_DEPLOYMENT.md).

## Environment

- [ ] All required environment variables are set in Vercel for the **Production** environment: `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_SITE_NAME`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`.
- [ ] Optional integrations are configured only if actually ready to use (`RESEND_API_KEY`/`EMAIL_FROM`, `STRIPE_*`, `PAYMONGO_*`, `OPENAI_API_KEY`, analytics IDs) — unset/half-configured integrations should not be silently "on."
- [ ] No secret value (service role key, API keys) is prefixed `NEXT_PUBLIC_` or reachable from client bundles.
- [ ] `.env.local` and any real credentials are confirmed absent from git history (`git log --all -- .env.local` returns nothing).

## Database (SQL & RLS)

- [ ] `supabase/migrations/001_initial_schema.sql` has been run against the production Supabase project.
- [ ] All 34 tables exist and match [DATABASE.md](DATABASE.md).
- [ ] Row Level Security is **enabled** on every table (spot-check in **Authentication → Policies** or per-table **RLS** tab).
- [ ] Seed data is present: `roles` (5), `permissions` (17), `role_permissions` mappings, `site_settings` (brand/contact defaults), and the initial `services`/`service_plans`/`plan_features` catalog.
- [ ] Test RLS behavior as each role (`customer`, `employee`, `project_manager`, `administrator`, `owner`), not only as an admin.

## Storage

- [ ] All 7 buckets exist: `avatars`, `customer-assets`, `project-files`, `deliverables`, `ticket-attachments`, `blog-images`, `portfolio-images`.
- [ ] Public buckets (`avatars`, `blog-images`, `portfolio-images`) are marked public; private buckets are **not**.
- [ ] Storage policies are in place and verified by uploading/downloading a test file as a non-admin user.
- [ ] File size/type limits are enforced client-side and considered acceptable at the Supabase project's storage quota.

## Admin

- [ ] A first administrator/owner account has been created and verified (see [SUPABASE_SETUP.md](SUPABASE_SETUP.md#8-create-your-first-admin)).
- [ ] The admin account can log in, reach `/admin`, and access every section its role should permit.
- [ ] At least one non-admin staff account (e.g., `employee` or `project_manager`) has been tested to confirm it sees only what its role allows.
- [ ] Default/placeholder site settings (`site_settings`) have been reviewed and updated with real production contact details if different from the seeded defaults.

## Auth Redirects

- [ ] Supabase **Site URL** points at the final production domain (not `localhost` or the `*.vercel.app` URL).
- [ ] **Redirect URLs** include `https://yourdomain.com/auth/callback` (and any additional domains actually in use).
- [ ] Email verification, password reset, and (if used) invite links all redirect correctly on the production domain.
- [ ] "Confirm email" is enabled so unverified accounts cannot access `/dashboard`.

## Domain & SSL

- [ ] Custom domain is attached in Vercel and DNS has fully propagated.
- [ ] `www` and apex/root domain both resolve correctly (redirect to a single canonical host, typically apex → `www` or vice versa, consistently).
- [ ] SSL certificate is valid and auto-renewing (Vercel-managed) — no browser warnings.
- [ ] `NEXT_PUBLIC_APP_URL` reflects the final production domain.

## Build, Type, Lint

- [ ] `npm run build` succeeds with zero errors.
- [ ] `npm run type-check` passes with zero errors.
- [ ] `npm run lint` passes with zero errors (and ideally zero warnings).
- [ ] `npm run test` passes (unit tests green).

## Registration, Login, Reset

- [ ] New user registration works end-to-end, including the `profiles`/`customers` auto-provisioning trigger firing correctly.
- [ ] Login works for both customer and staff accounts.
- [ ] Logout clears the session correctly (revisiting `/dashboard` afterward redirects to `/login`).
- [ ] Forgot-password → email → reset-password flow works end-to-end on the production domain.
- [ ] Invite flow (for staff) has been tested if staff onboarding via invite is in use.

## File Uploads

- [ ] Avatar upload/replace works and displays correctly.
- [ ] Project file upload works and is visible to the correct project members only.
- [ ] Ticket attachment upload works and is visible to the ticket's customer and assigned staff only.
- [ ] Uploaded files respect the storage bucket's public/private setting (private files are not reachable via a guessed public URL).

## Mobile

- [ ] Public marketing pages are fully responsive and readable on common mobile viewport widths (360–430px).
- [ ] Customer and admin dashboards are usable on mobile (`dashboard-mobile-nav` renders and functions correctly).
- [ ] Forms (registration, contact, tickets) are usable with a mobile keyboard (correct input types, no layout breakage).
- [ ] Tap targets, modals/sheets, and navigation menus work correctly on touch devices.

## Permissions

- [ ] Every admin section correctly hides/restricts actions based on the signed-in role's permissions (not just navigation visibility — verify the underlying action is actually blocked).
- [ ] A `customer`-role account cannot reach any `/admin/**` route (redirects to `/forbidden`).
- [ ] An unauthenticated visitor cannot reach any `/dashboard/**` or `/admin/**` route (redirects to `/login`).
- [ ] Cross-customer data isolation confirmed — Customer A cannot view Customer B's projects, files, invoices, or tickets by manipulating a URL or ID.

## Error Pages

- [ ] Custom 404 (`not-found.tsx`) renders correctly for unknown routes.
- [ ] `error.tsx`/`global-error.tsx` render a friendly message (not a raw stack trace) if a runtime error occurs.
- [ ] `/forbidden` and `/unauthorized` pages render correctly and offer a way back into the app.
- [ ] `/maintenance` page is ready and the `site_settings.maintenance_mode` toggle has been tested.

## Metadata

- [ ] Page titles and meta descriptions are set for all public pages (home, about, services, pricing, portfolio, blog, contact, FAQ) and reflect Apex Technology's actual branding and offering.
- [ ] Open Graph / social preview images are set and render correctly when a URL is shared.
- [ ] Structured data (`lib/seo/structured-data.ts`) is present where applicable (e.g., Organization, Service, Article/BlogPosting, BreadcrumbList) and validates without errors.
- [ ] Favicon and app icons are in place.

## Sitemap

- [ ] `sitemap.xml` (`app/sitemap.ts`) is reachable and lists all public routes with correct absolute URLs on the production domain.
- [ ] `robots.txt` (`app/robots.ts`) correctly allows indexing of public routes and disallows `/dashboard`, `/admin`, and `/api`.
- [ ] Sitemap has been submitted to Google Search Console (and Bing Webmaster Tools, if used).

## Backups

- [ ] Supabase automated backup schedule/retention has been confirmed for the production project's plan tier.
- [ ] A manual backup/export has been taken immediately before go-live.
- [ ] A backup restore has been test-run at least once (into a scratch project) so the recovery process is proven, not just assumed.
- [ ] A documented runbook exists for who to contact and what to do in the event data needs to be restored.
