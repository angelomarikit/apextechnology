# Apex Technology

**Affordable Digital Solutions. Built for Business Growth.**

Apex Technology is a subscription-based digital services platform for a Philippine web/marketing agency. It combines a marketing website (services, pricing, portfolio, blog) with a full customer portal and an internal admin system for managing leads, subscriptions, projects, billing, and support — all built on Next.js and Supabase.

## Overview

The platform serves three audiences from a single codebase:

- **Public visitors** — browse services and pricing (in PHP), read the blog and portfolio, and submit inquiries.
- **Customers** — register, subscribe to a service plan, track project delivery, exchange messages and files with the team, approve deliverables, pay invoices, and raise support tickets.
- **Staff/Admin** — manage the leads pipeline, customers, service catalog, subscriptions, projects/tasks, invoices/payments, support tickets, and public content (portfolio, testimonials, blog, FAQs), all gated by a role/permission system.

## Features

- **Marketing site** — services, pricing plans, portfolio, blog, FAQs, and a contact/quote form that creates leads.
- **Customer dashboard** — projects, milestones, tasks, files/deliverables, approvals & revision requests, project messaging, invoices, payments, subscriptions, support tickets, and onboarding forms.
- **Admin dashboard** — leads, customers, services & plans, subscriptions, projects, tasks, files, tickets, invoices, payments, portfolio, testimonials, blog, FAQs, site settings, team/roles, and an audit log.
- **Authentication** — Supabase Auth (email/password) with email verification, password reset, and invite-based staff onboarding.
- **Role-based access control (RBAC)** — five roles (`customer`, `employee`, `project_manager`, `administrator`, `owner`) mapped to granular permissions, enforced in both the UI and the database via Row Level Security.
- **Demo mode** — the app renders gracefully with sample data when Supabase environment variables are not configured, so the UI can be reviewed without a live backend.
- **PHP-first billing** — plans, subscriptions, invoices, and payments are modeled in Philippine Peso with support for local payment methods (GCash, Maya, bank transfer).

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 15](https://nextjs.org) (App Router, Server Components, Route Handlers) |
| UI library | [React 19](https://react.dev) |
| Language | [TypeScript](https://www.typescriptlang.org) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com) |
| Components | [shadcn/ui](https://ui.shadcn.com) on [Radix UI](https://www.radix-ui.com) primitives + `class-variance-authority` |
| Backend / Database | [Supabase](https://supabase.com) (PostgreSQL, Auth, Storage) |
| Server state | [TanStack Query](https://tanstack.com/query) |
| Schema validation | [Zod](https://zod.dev) |
| Forms | [React Hook Form](https://react-hook-form.com) + `@hookform/resolvers` |
| Animation | [Framer Motion](https://www.framer.com/motion) |
| Charts | [Recharts](https://recharts.org) |
| Testing | [Vitest](https://vitest.dev) (unit), [Playwright](https://playwright.dev) (e2e, planned) |
| Hosting | [Vercel](https://vercel.com) |

## Requirements

- **Node.js 20+** (Next.js 15 requires Node 18.18+ at minimum; Node 20 LTS is recommended and used in CI/deployment)
- npm (ships with Node) — the project uses `package-lock.json`
- A [Supabase](https://supabase.com) project (free tier is sufficient for development)

## Installation

```bash
git clone <repository-url> apex-technology
cd apex-technology
npm install
```

## Environment Setup

Copy the example environment file and fill in your own values:

```bash
cp .env.example .env.local
```

At minimum, set the Supabase variables to run against a real backend:

```bash
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_SITE_NAME=Apex Technology

NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

`SUPABASE_SERVICE_ROLE_KEY` must **never** be exposed to the browser — it is only read on the server (API routes, server actions, scripts). Optional integrations (Resend, Stripe, PayMongo, OpenAI, analytics) are pre-wired as stubs and can be enabled later by adding their keys — see `.env.example` for the full list.

If Supabase variables are left empty, the app falls back to a **demo mode** with static sample data so the UI remains browsable — see `lib/supabase/is-configured.ts`.

## Local Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The app hot-reloads on file changes.

See [docs/LOCAL_DEVELOPMENT.md](docs/LOCAL_DEVELOPMENT.md) for a complete local setup walkthrough, including common Windows-specific issues.

## Database Setup

The full schema (tables, enums, indexes, RLS policies, storage buckets, and seed data) lives in one migration file:

```
supabase/migrations/001_initial_schema.sql
```

Follow the step-by-step guide in [docs/SUPABASE_SETUP.md](docs/SUPABASE_SETUP.md) to create a Supabase project, run the migration, configure storage buckets and auth redirect URLs, and promote your first admin account. Table-by-table documentation lives in [docs/DATABASE.md](docs/DATABASE.md).

## Build

```bash
npm run build
npm run start
```

`npm run build` produces an optimized production build; `npm run start` serves it locally on port 3000 for a final smoke test before deploying.

## Deployment

The app is designed to deploy on **Vercel** with a Supabase backend. See [docs/VERCEL_DEPLOYMENT.md](docs/VERCEL_DEPLOYMENT.md) for the full 9-step deployment guide (build verification, GitHub push, Vercel import, environment variables, Supabase redirect URLs, custom domain, and a production verification checklist). Before your first production launch, work through [docs/PRODUCTION_CHECKLIST.md](docs/PRODUCTION_CHECKLIST.md).

## Useful Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start the Next.js development server with hot reload |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build locally |
| `npm run lint` | Run ESLint (`eslint-config-next`) across the project |
| `npm run type-check` | Run the TypeScript compiler in no-emit mode (`tsc --noEmit`) |
| `npm run test` | Run unit tests once with Vitest |
| `npm run test:watch` | Run unit tests in watch mode |
| `npm run test:e2e` | Run end-to-end tests with Playwright |

## Project Structure

```
app/(public)     Marketing site: home, about, services, pricing, portfolio, blog, FAQ, contact
app/(auth)       Login, register, forgot/reset password, verify email, invite acceptance
app/(customer)   Customer dashboard: projects, files, messages, invoices, tickets, settings
app/(admin)      Staff/admin dashboard: leads, customers, services, projects, billing, content
app/api          Route handlers: health check, contact/lead capture
app/auth/callback  Supabase auth code exchange (email links, verification, OAuth)
components/ui    shadcn/ui-style primitives (button, dialog, input, table, etc.)
components/layout  Site header/footer and dashboard shell/sidebar/topbar
components/public   Marketing page sections (hero, pricing, portfolio, testimonials)
components/shared   Cross-cutting UI (providers, page header, empty/loading states)
lib/supabase     Browser, server, admin, and middleware Supabase clients
lib/auth         Session resolution helpers
lib/permissions  RBAC permission checks
lib/validations  Zod schemas for forms and API input
lib/utilities    Formatting, class-name, and status helpers
lib/constants    Site config, navigation, services, permissions
lib/seo          Structured data / SEO helpers
lib/demo         Static sample data used in demo mode
services/integrations  Stubs for Stripe, PayMongo, Resend/email, OpenAI, analytics
supabase/migrations    SQL schema migrations
tests/unit       Vitest unit tests
```

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for a detailed breakdown.

## Documentation Index

| Document | Purpose |
|---|---|
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | System architecture, auth flow, RBAC, storage, future integrations |
| [docs/SUPABASE_SETUP.md](docs/SUPABASE_SETUP.md) | Supabase project setup and migration walkthrough |
| [docs/DATABASE.md](docs/DATABASE.md) | Table reference, relationships, roles, RLS, indexing |
| [docs/LOCAL_DEVELOPMENT.md](docs/LOCAL_DEVELOPMENT.md) | Local dev environment setup and troubleshooting |
| [docs/VERCEL_DEPLOYMENT.md](docs/VERCEL_DEPLOYMENT.md) | Step-by-step production deployment guide |
| [docs/ADMIN_GUIDE.md](docs/ADMIN_GUIDE.md) | How staff/admins use the internal dashboard |
| [docs/CUSTOMER_GUIDE.md](docs/CUSTOMER_GUIDE.md) | How customers use the customer portal |
| [docs/SECURITY.md](docs/SECURITY.md) | Security practices and hardening notes |
| [docs/API.md](docs/API.md) | Internal API route reference |
| [docs/PRODUCTION_CHECKLIST.md](docs/PRODUCTION_CHECKLIST.md) | Pre-launch verification checklist |
| [docs/TESTING.md](docs/TESTING.md) | Unit and end-to-end testing approach |

## Troubleshooting

| Symptom | Likely Cause / Fix |
|---|---|
| Blank data / demo content everywhere | Supabase env vars are missing — set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `.env.local` |
| `Missing Supabase admin credentials` error | `SUPABASE_SERVICE_ROLE_KEY` not set; required for admin-only server operations |
| Redirect loop between `/login` and `/dashboard` | Auth cookies out of sync — clear cookies for `localhost:3000`, confirm the Supabase URL/anon key match your project |
| Login succeeds but user is redirected to `/forbidden` | The account's role does not permit `/admin` access — check `profiles.role_id` in Supabase |
| `npm run type-check` fails after pulling changes | Run `npm install` again — a dependency or generated type (`types/database.ts`) may be out of date |
| Styles look unstyled/broken | Ensure `@tailwindcss/postcss` is installed and `npm run dev` was restarted after editing `globals.css` |
| File upload fails with a permissions error | Confirm the relevant storage bucket exists and the RLS/storage policies in `supabase/migrations/001_initial_schema.sql` were applied — see [docs/SUPABASE_SETUP.md](docs/SUPABASE_SETUP.md) |

## Security Notes

- Never commit `.env.local` or any file containing real credentials — only `.env.example` is tracked.
- `SUPABASE_SERVICE_ROLE_KEY` bypasses Row Level Security and must only be used in trusted server-side code (`lib/supabase/admin.ts`), never in client components or exposed via `NEXT_PUBLIC_*` variables.
- All tables are protected by Row Level Security; access is enforced at the database layer, not just in the UI. See [docs/SECURITY.md](docs/SECURITY.md) and [docs/DATABASE.md](docs/DATABASE.md) for details.
- Report suspected security issues privately to the project maintainers rather than filing a public issue.

## License

Proprietary — © Apex Technology. All rights reserved.
