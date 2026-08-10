# Supabase Setup Guide

This guide walks through provisioning a Supabase backend for Apex Technology from scratch: creating the project, running the schema migration, configuring storage and auth, and promoting your first admin account.

## 1. Create a Supabase Project

1. Go to [supabase.com/dashboard](https://supabase.com/dashboard) and sign in.
2. Click **New Project**.
3. Choose an organization, then set:
   - **Name**: `apex-technology` (or `apex-technology-dev` / `-staging` / `-prod` if you run multiple environments).
   - **Database password**: generate a strong password and store it in a password manager — you will need it for direct database connections, but not for normal app operation.
   - **Region**: pick the region closest to your users (e.g., Singapore for the Philippines).
   - **Pricing plan**: the Free tier is sufficient for development.
4. Click **Create new project** and wait for provisioning to finish (typically 1–2 minutes).

## 2. Find Your API Credentials Safely

Once the project is ready:

1. Go to **Project Settings → API**.
2. Copy the following into your local `.env.local` (never into a committed file):

| Supabase field | Environment variable |
|---|---|
| Project URL | `NEXT_PUBLIC_SUPABASE_URL` |
| `anon` `public` key | `NEXT_PUBLIC_SUPABASE_ANON_KEY` |
| `service_role` `secret` key | `SUPABASE_SERVICE_ROLE_KEY` |

**Safety notes:**

- The `anon` key is safe to expose in the browser — it is designed to be public and is restricted entirely by Row Level Security.
- The `service_role` key **bypasses all RLS policies**. Treat it like a root database password:
  - Only ever put it in `.env.local` (gitignored) or your hosting provider's encrypted environment variable store (e.g., Vercel).
  - Never prefix it with `NEXT_PUBLIC_`.
  - Never log it, echo it in CI output, or paste it into chat/tickets.
  - Rotate it immediately (Project Settings → API → "Roll" on the service role key) if you ever suspect it has leaked.

## 3. Run the SQL Migration

The entire schema — extensions, enum types, tables, indexes, triggers, RLS policies, storage buckets/policies, and seed data — is in a single idempotent-ish file:

```
supabase/migrations/001_initial_schema.sql
```

**Option A — SQL Editor (simplest):**

1. In the Supabase dashboard, open **SQL Editor**.
2. Click **New query**.
3. Open `supabase/migrations/001_initial_schema.sql` locally, copy its full contents, and paste them into the editor.
4. Click **Run**. The script should complete without errors and report success for each statement block.

**Option B — Supabase CLI:**

```bash
npm install -g supabase
supabase login
supabase link --project-ref <your-project-ref>
supabase db push
```

The migration uses `create table if not exists`, `create index if not exists`, `on conflict do nothing`, and existence checks around enum/type creation, so it can safely be re-run against the same database without duplicating data or failing on already-applied statements.

After running it, verify in **Table Editor** that you see tables such as `profiles`, `customers`, `services`, `service_plans`, `subscriptions`, `projects`, `invoices`, and `audit_logs` (34 tables in total).

## 4. Storage Buckets

The migration automatically creates all required buckets via `insert into storage.buckets`, so no manual bucket creation is needed. Confirm they exist under **Storage** in the dashboard:

| Bucket | Public | Contents |
|---|---|---|
| `avatars` | Yes | User profile photos |
| `customer-assets` | No | Customer-uploaded briefs/brand assets |
| `project-files` | No | In-progress project working files |
| `deliverables` | No | Final approved deliverables |
| `ticket-attachments` | No | Support ticket attachments |
| `blog-images` | Yes | Blog cover/inline images |
| `portfolio-images` | Yes | Portfolio case study images |

Storage access policies (who can upload/read/delete in each bucket) are also created by the migration, scoped by the owning `profile_id`, `customer_id`, `project_id`, or `ticket_id` as the first folder segment in the object path (e.g. `project-files/<project_id>/wireframe.fig`). If you ever need to inspect or adjust them, go to **Storage → Policies**.

## 5. Configure Auth Redirect URLs

1. Go to **Authentication → URL Configuration**.
2. Set **Site URL** to your primary app URL:
   - Local development: `http://localhost:3000`
   - Production: `https://yourdomain.com`
3. Add every URL your app runs on to **Redirect URLs** (used by email links and OAuth callbacks), for example:
   ```
   http://localhost:3000/auth/callback
   https://yourdomain.com/auth/callback
   https://your-project.vercel.app/auth/callback
   ```
4. Save changes. Without this step, email verification and password-reset links will redirect to the wrong host or fail with a redirect error.

## 6. Enable Email Auth

1. Go to **Authentication → Providers**.
2. Confirm **Email** is enabled (it is enabled by default).
3. Under **Authentication → Emails**, review the templates for **Confirm signup**, **Reset password**, and **Invite user** — the default Supabase templates work out of the box, but you should update the sender name/branding once you're ready to go live (or connect a custom SMTP/Resend integration for higher deliverability — see `services/integrations/email.ts`).
4. Decide whether to require email confirmation before login:
   - **Authentication → Providers → Email → Confirm email**: keep this **on** for production so unverified addresses can't access the customer dashboard.
5. For local development, Supabase's built-in email testing (**Authentication → Logs**, or the **Inbucket** viewer on self-hosted instances) lets you see confirmation links without a real mailbox.

## 7. Verify Row Level Security

RLS is enabled on every table by the migration (`SECTION 19`). To confirm:

1. Go to **Authentication → Policies** (or **Table Editor** → select a table → **RLS** tab).
2. Each table should show **RLS enabled** with one or more policies listed (e.g., `profiles` should show `profiles_select_self`, `profiles_select_admin`, `profiles_select_project_peers`, `profiles_insert_admin`, `profiles_update_self`, `profiles_update_admin`, `profiles_delete_admin`).
3. Sanity-check with the SQL Editor as an anonymous/authenticated test:
   ```sql
   select * from public.leads; -- should return 0 rows without a valid staff session
   ```
4. If a table shows **RLS disabled**, re-run the relevant `alter table ... enable row level security;` statement from the migration.

See [DATABASE.md](DATABASE.md#row-level-security-overview) for the full policy model.

## 8. Create Your First Admin

New sign-ups are always provisioned as `account_type = 'customer'` with the `customer` role by the `handle_new_user()` trigger — there is no public "become an admin" flow, by design. To create your first administrator:

1. **Register a normal account** through the app at `/register` (or invite yourself via Supabase Auth), using the email address you want to administer the platform with.
2. In the Supabase dashboard, open **SQL Editor** and run:
   ```sql
   update public.profiles
   set
     account_type  = 'employee',
     role_id       = (select id from public.roles where slug = 'owner'),
     employee_role = 'owner'
   where email = 'you@yourdomain.com';
   ```
   Use `role_id = (select id from public.roles where slug = 'administrator')` and `employee_role = 'administrator'` instead if you want a full administrator without the "owner" designation.
3. Sign out and back in (or refresh your session) so the middleware picks up the new role.
4. Visit `/admin` — you should now have access to the full staff dashboard.

From this point on, use **Admin → Team** in the dashboard to invite and assign roles to additional staff instead of editing the database directly.

## 9. Common Errors

| Error / Symptom | Cause | Fix |
|---|---|---|
| `Missing Supabase admin credentials` | `SUPABASE_SERVICE_ROLE_KEY` (or the URL) is missing at runtime | Add it to `.env.local` (dev) or your hosting provider's environment variables (production), then restart the server |
| App shows demo/sample data instead of real data | `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` are unset — `isSupabaseConfigured()` returns `false` | Set both variables and restart `npm run dev` |
| `new row violates row-level security policy` on insert | The authenticated role doesn't have an RLS policy permitting that insert | Confirm the user's role/permissions, or check that you're using the correct client (`server.ts`/`client.ts` vs. `admin.ts`) for the operation |
| Auth email links redirect to `localhost` in production | **Site URL** in Supabase still points at localhost | Update **Authentication → URL Configuration → Site URL** and **Redirect URLs** for your production domain |
| `invalid claim: missing sub claim` / session errors after deploy | Supabase URL/anon key in the deployed environment don't match the project used to issue the session | Ensure Vercel environment variables match the Supabase project exactly, and that cookies were cleared after switching projects |
| File upload succeeds but is invisible to the customer | Object was uploaded to the wrong path (first folder segment must equal the owning `customer_id`/`project_id`) | Check the upload code writes to `<bucket>/<owning_id>/<filename>`, matching the storage policy's `storage.foldername(name)[1]` check |
| Migration re-run reports duplicate key errors | You have already run *part* of the migration and edited data manually, breaking an `on conflict` assumption | Restore from a Supabase backup/snapshot, or manually resolve the specific conflicting row before re-running |
| Can't sign in immediately after registering | Email confirmation is required and the link hasn't been clicked yet | Check the inbox (and spam folder) for the confirmation email, or temporarily disable "Confirm email" for local testing |
