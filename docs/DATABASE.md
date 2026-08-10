# Database Reference

The schema is defined in `supabase/migrations/001_initial_schema.sql` and runs on PostgreSQL via Supabase. It uses `pgcrypto` (UUID generation), `uuid-ossp` (compatibility), and `pg_trgm` (fuzzy text search) extensions, 18 enum types for consistent status values, 34 tables, security-definer helper functions, `updated_at` triggers, Row Level Security on every table, and seed data for roles/permissions/site settings/service catalog.

## Table of Contents

- [Access Control](#access-control)
- [Identity](#identity)
- [Service Catalog](#service-catalog)
- [Sales](#sales)
- [Billing](#billing)
- [Delivery / Projects](#delivery--projects)
- [Support](#support)
- [Engagement](#engagement)
- [Marketing Content](#marketing-content)
- [Governance](#governance)
- [Relationships](#relationships)
- [Status Definitions (Enums)](#status-definitions-enums)
- [Roles & Permissions](#roles--permissions)
- [Row Level Security Overview](#row-level-security-overview)
- [Indexing](#indexing)
- [Migration Process](#migration-process)
- [Backups](#backups)

## Access Control

### `roles`
High-level permission roles: `customer`, `employee`, `project_manager`, `administrator`, `owner`. Seeded as system roles (`is_system = true`); `slug` is the stable key referenced by application code.

### `permissions`
Granular permission keys (e.g. `manage_customers`, `manage_invoices`) checked via the `has_permission()` database function and mirrored in `lib/constants/permissions.ts`.

### `role_permissions`
Join table mapping `role_id` ↔ `permission_id` (unique per pair). Defines which permissions each role carries.

## Identity

### `profiles`
Extends `auth.users` 1:1 (`id` is a foreign key to `auth.users.id`, cascading on delete). Created automatically by the `handle_new_user()` trigger on signup. Holds `account_type` (`customer` or `employee`), `role_id`, `employee_role` (populated only for staff), name/contact fields, `avatar_url`, `company_name`/`job_title` (staff), `timezone` (defaults to `Asia/Manila`), and `status` (`active`/`inactive`/`suspended`).

### `customers`
The billable account for a profile of `account_type = 'customer'` — one profile has at most one customer record (`profile_id` is unique). Holds billing contact/address fields, `country` (defaults to `Philippines`), `tax_id`, and `status`.

## Service Catalog

### `services`
Top-level digital service offerings shown on the marketing site (e.g., Website Development, Social Media Management, SEO Services, Website Maintenance). Has `slug`, `category`, `status` (`active`/`inactive`/`archived`), and `sort_order`.

### `service_plans`
Pricing plans/tiers under a service (e.g., Landing Page vs. Business Website vs. Ecommerce). `price` is `numeric(12,2)` with `currency` defaulting to `'PHP'`, and `billing_cycle` (`one_time`/`monthly`/`quarterly`/`yearly`). `is_featured` flags the plan highlighted on the pricing page.

### `plan_features`
Bullet-point feature list displayed for each service plan, with `is_highlighted` and `sort_order`.

## Sales

### `leads`
Inbound inquiries captured from the contact/quote form, prior to becoming customers. Tracks `service_id`, `source` (e.g. `website_contact_form`), `status` (pipeline stage), `assigned_to` (staff member), and `converted_customer_id` once a lead becomes a paying customer.

## Billing

### `subscriptions`
A customer's subscription to a `service_plan`. Tracks `status` (`trialing`/`active`/`past_due`/`paused`/`cancelled`/`expired`), `billing_cycle`, `price`/`currency` (captured at time of subscribing, independent of later plan price changes), `start_date`, `end_date`, `next_billing_date`, and cancellation metadata.

### `subscription_addons`
Optional add-ons attached to a subscription (e.g., extra revisions, rush delivery), each with its own `price` and `status`.

### `invoices`
Billing invoices issued to customers. `invoice_number` is auto-generated (`INV-YYYY-000001` format) via the `generate_invoice_number()` function and a dedicated sequence. Tracks `status` (`draft`/`sent`/`paid`/`partially_paid`/`overdue`/`void`/`refunded`), `subtotal`/`tax_amount`/`discount_amount`/`total_amount` (all `numeric(12,2)`, `currency` defaults to `'PHP'`), `issue_date`, `due_date`, and `paid_at`. Can optionally reference a `subscription_id` and/or `project_id`.

### `invoice_items`
Line items that make up an invoice: `description`, `quantity`, `unit_price`, `amount`, `sort_order`.

### `payments`
Payments received against invoices. `method` is one of `gcash`/`paymaya`/`bank_transfer`/`credit_card`/`cash`/`other` — reflecting Philippine payment norms — and `status` is `pending`/`completed`/`failed`/`refunded`. `transaction_ref` stores the external processor/reference number.

## Delivery / Projects

### `projects`
A delivery engagement for a customer, optionally tied to a `subscription_id`. Tracks `status` (`not_started`/`in_progress`/`on_hold`/`in_review`/`completed`/`cancelled`), `start_date`/`due_date`/`completed_at`, and `progress_percent` (0–100, enforced by a check constraint).

### `project_members`
Employees (and optionally the customer contact) with access to a project, with an optional free-text `role_on_project`. Unique per `(project_id, profile_id)`. This table is also the basis for the `is_project_member()` RLS helper function.

### `milestones`
Major checkpoints within a project timeline: `name`, `due_date`, `status` (`pending`/`in_progress`/`completed`/`delayed`), `sort_order`, `completed_at`.

### `tasks`
Individual work items within a project, optionally grouped under a `milestone_id`. Tracks `status` (`todo`/`in_progress`/`in_review`/`done`/`blocked`), `priority` (`low`/`medium`/`high`/`urgent`), `assigned_to`, and `due_date`.

### `task_comments`
Internal discussion thread on a task — staff-only collaboration, not shown to customers.

### `project_messages`
Client-facing chat/messages within a project, visible to project participants (customer + assigned staff). `is_system_message` flags automated messages (e.g., status change notices) versus human-authored ones.

### `message_attachments`
Files attached to a project message (`file_name`, `file_url`, `file_size`, `mime_type`).

### `files`
Deliverables, assets, and other files tied to a project. Tracks `category` (free text), `version` (incrementing per re-upload), and `is_final` (marks the approved/delivered version). Backed by the `project-files` and `deliverables` storage buckets.

### `approvals`
Client sign-off requests for deliverables/milestones. `status` is `pending`/`approved`/`rejected`/`revision_requested`. Can reference a specific `milestone_id` and/or `file_id`.

### `revision_requests`
Customer-requested changes against an approval/deliverable. Can reference the originating `approval_id`. Uses the same `approval_status_enum` for its `status`.

## Support

### `support_tickets`
Customer support requests, optionally scoped to a `project_id`. Tracks `status` (`open`/`in_progress`/`waiting_customer`/`resolved`/`closed`), `priority` (`low`/`medium`/`high`/`urgent`), and `assigned_to`.

### `ticket_replies`
Reply thread on a support ticket. `is_internal_note` marks staff-only notes that are hidden from the customer's view.

## Engagement

### `notifications`
In-app notifications for a single `profile_id`. `type` is `info`/`success`/`warning`/`error`; `is_read`/`read_at` track dismissal state; `link_url` optionally deep-links into the dashboard.

### `onboarding_forms`
Configurable intake form definitions, optionally tied to a `service_id`. The `schema` column (`jsonb`) describes the form's fields, allowing new onboarding questionnaires to be added without a schema migration.

### `onboarding_responses`
Customer-submitted answers to an onboarding form (`responses` as `jsonb`), optionally linked to a specific `project_id`.

## Marketing Content

### `portfolio_projects`
Public case-study / portfolio showcase entries. Includes `cover_image_url`, `gallery_urls` (text array), `project_url`, `is_featured`, and `status` (`draft`/`published`/`archived`).

### `testimonials`
Public customer testimonials/reviews, optionally linked to a `customer_id` and/or `portfolio_project_id`. `rating` is constrained to 1–5.

### `blog_categories`
Categories used to group blog posts.

### `blog_posts`
Public blog articles with `excerpt`, `content`, `cover_image_url`, `status` (`draft`/`published`/`archived`), `published_at`, and `view_count`.

### `faqs`
Frequently asked questions shown on the marketing site, grouped by free-text `category`.

### `site_settings`
Key/value store (`key` unique, `value` as `jsonb`) for global site configuration — brand name/tagline, contact details, default currency/timezone, social links, maintenance mode flag, and default SEO metadata. Seeded with Apex Technology's defaults.

## Governance

### `audit_logs`
Immutable trail of sensitive actions across the platform: `action`, `table_name`, `record_id`, `old_data`/`new_data` (`jsonb` snapshots), `ip_address`, `user_agent`, tied to the acting `profile_id`.

## Relationships

```
auth.users 1─1 profiles 1─1 customers 1─* subscriptions *─1 service_plans *─1 services
                  │                │                                          │
                  │                └─* projects ─* project_members            └─* plan_features
                  │                     │  │  │
                  │                     │  │  └─* milestones ─* tasks ─* task_comments
                  │                     │  └─* project_messages ─* message_attachments
                  │                     └─* files ─* approvals ─* revision_requests
                  │                └─* support_tickets ─* ticket_replies
                  │                └─* invoices ─* invoice_items
                  │                └─* payments
                  └─* notifications
                  └─* audit_logs

leads *─1 services, leads *─1 profiles (assigned_to), leads *─1 customers (converted_customer_id)
onboarding_forms *─1 services, onboarding_responses *─1 onboarding_forms, *─1 customers, *─1 projects
portfolio_projects *─1 services, testimonials *─1 customers *─1 portfolio_projects
blog_posts *─1 blog_categories, *─1 profiles (author_id)
roles *─* permissions (via role_permissions), profiles *─1 roles
```

Nearly every table also carries a `created_by` (and sometimes `updated_by`/`reviewed_by`/`assigned_to`) foreign key back to `profiles`, recording which staff member performed the action; these use `on delete set null` so historical records survive staff account removal.

## Status Definitions (Enums)

| Enum | Values |
|---|---|
| `account_type_enum` | `customer`, `employee` |
| `employee_role_enum` | `owner`, `administrator`, `project_manager`, `developer`, `designer`, `marketing_specialist`, `social_media_manager`, `seo_specialist`, `support`, `finance` |
| `account_status_enum` | `active`, `inactive`, `suspended` |
| `record_status_enum` | `active`, `inactive`, `archived` |
| `content_status_enum` | `draft`, `published`, `archived` |
| `billing_cycle_enum` | `one_time`, `monthly`, `quarterly`, `yearly` |
| `subscription_status_enum` | `trialing`, `active`, `past_due`, `paused`, `cancelled`, `expired` |
| `lead_status_enum` | `new`, `contacted`, `qualified`, `proposal_sent`, `negotiation`, `won`, `lost` |
| `project_status_enum` | `not_started`, `in_progress`, `on_hold`, `in_review`, `completed`, `cancelled` |
| `milestone_status_enum` | `pending`, `in_progress`, `completed`, `delayed` |
| `task_status_enum` | `todo`, `in_progress`, `in_review`, `done`, `blocked` |
| `task_priority_enum` | `low`, `medium`, `high`, `urgent` |
| `approval_status_enum` | `pending`, `approved`, `rejected`, `revision_requested` |
| `ticket_status_enum` | `open`, `in_progress`, `waiting_customer`, `resolved`, `closed` |
| `ticket_priority_enum` | `low`, `medium`, `high`, `urgent` |
| `invoice_status_enum` | `draft`, `sent`, `paid`, `partially_paid`, `overdue`, `void`, `refunded` |
| `payment_status_enum` | `pending`, `completed`, `failed`, `refunded` |
| `payment_method_enum` | `gcash`, `paymaya`, `bank_transfer`, `credit_card`, `cash`, `other` |
| `notification_type_enum` | `info`, `success`, `warning`, `error` |

`employee_role_enum` records a staff member's day-to-day job function (e.g., `developer`, `designer`, `finance`) for organizational/reporting purposes; it is distinct from `roles.slug`, which drives permission grants.

## Roles & Permissions

| Role (`roles.slug`) | Description | Default Permissions |
|---|---|---|
| `customer` | Client / paying customer account | `view_dashboard` |
| `employee` | Generic staff role (developers, designers, marketing, support, finance, etc.) | `view_dashboard`, `manage_tasks`, `manage_files`, `manage_messages`, `manage_tickets`, `manage_content`, `manage_invoices`, `manage_payments`, `view_reports` |
| `project_manager` | Manages client projects, timelines, and delivery | `view_dashboard`, `manage_customers`, `manage_projects`, `manage_tasks`, `manage_files`, `manage_messages`, `manage_tickets`, `view_reports` |
| `administrator` | Full administrative access | All permissions |
| `owner` | Business owner, unrestricted access | All permissions |

Full permission list (`permissions.name`): `view_dashboard`, `manage_users`, `manage_customers`, `manage_services`, `manage_plans`, `manage_subscriptions`, `manage_projects`, `manage_tasks`, `manage_files`, `manage_messages`, `manage_tickets`, `manage_invoices`, `manage_payments`, `manage_content`, `manage_settings`, `view_reports`, `view_audit_logs`.

Roles and permissions are seeded by the migration and mirrored in `lib/constants/permissions.ts` for application-layer checks (`lib/permissions/check.ts`). To change what a role can do, update both the `role_permissions` seed/data in Supabase **and** `ROLE_PERMISSIONS` in `lib/constants/permissions.ts` so the UI and the database stay consistent.

## Row Level Security Overview

Every table has RLS enabled (`SECTION 19` of the migration). Policies are built from a small set of SECURITY DEFINER helper functions that run with elevated privileges internally (so they can safely read `profiles`/`roles`/`role_permissions` without recursive RLS issues) while remaining locked to a fixed `search_path`:

| Function | Purpose |
|---|---|
| `current_profile_id()` | Returns `auth.uid()` — the caller's profile id |
| `current_user_role()` | Returns the caller's role slug (`customer`, `employee`, etc.) |
| `has_permission(text)` | True if the caller's role carries the named permission |
| `is_admin()` | True for `administrator` or `owner` roles |
| `is_project_member(uuid)` | True if the caller is a member of the given project |
| `is_customer_owner(uuid)` | True if the caller's profile owns the given customer account |

General policy pattern per table (illustrated by `customers`):

- **Self/owner access** — customers can `select`/`update` their own row (`profile_id = auth.uid()`).
- **Staff access** — `is_admin()` or a specific permission (e.g., `has_permission('manage_customers')`) grants broader `select`/`all` access.
- **Project-scoped access** — for delivery tables, staff who are `is_project_member(project_id)` can see related customer/project data even without a blanket `manage_*` permission.
- **Lookup tables** (`roles`, `permissions`, `role_permissions`) are readable by any authenticated user (needed to render role names in the UI) but writable only by admins/`manage_users` holders.

Storage objects follow the same model: policies check `bucket_id` and compare the first folder segment of the object path (`storage.foldername(name)[1]`) against the caller's own id or an admin/permission check.

Because these checks live in the database, they apply uniformly whether a request comes from a Server Component, a Route Handler, the browser client, or a raw REST/GraphQL call against the Supabase API — there is no way to bypass them from the client side. Only `lib/supabase/admin.ts` (using the service role key) bypasses RLS, and it is restricted to trusted server code.

## Indexing

The migration explicitly indexes:

- **Every foreign key column** (Postgres does not auto-index FKs), e.g. `idx_projects_customer_id`, `idx_tasks_assigned_to`, `idx_invoices_subscription_id`.
- **Frequently filtered/sorted columns**, primarily `status` and `created_at` on high-traffic tables (`leads`, `subscriptions`, `projects`, `tasks`, `support_tickets`, `invoices`, `payments`, `blog_posts`).
- **Trigram (`pg_trgm`) GIN indexes** for fuzzy `ILIKE`/search on free-text fields: `profiles.email`/`display_name`, `customers.company_name`, `services.name`, `leads.email`/`full_name`, `portfolio_projects.title`, `blog_posts.title`, `faqs.question`.

When adding new query patterns (e.g., a new admin filter or report), check this list first — most common access patterns are already covered, but a new filter on an unindexed column should get its own `create index if not exists` in a new migration rather than being added ad hoc.

## Migration Process

- Migrations live in `supabase/migrations/`, numbered sequentially (`001_initial_schema.sql`, `002_...`, etc.).
- Apply migrations via the Supabase SQL Editor (paste and run) or the Supabase CLI (`supabase db push` after `supabase link`).
- Write new migrations to be **idempotent where practical** — use `create table if not exists`, `create index if not exists`, `on conflict ... do nothing`, and `do $$ ... if not exists ... $$` blocks for enum/type creation — so they can be safely re-applied in a fresh environment (e.g., when spinning up a new staging project).
- Never edit an already-applied migration file that other environments have run; add a new numbered migration for schema changes instead, so every environment's history stays reproducible.
- After adding a migration, update [DATABASE.md](DATABASE.md) (this file) so the documented schema stays in sync with reality.

## Backups

- Supabase automatically takes daily backups on paid plans (Point-in-Time Recovery is available on Pro+ for finer-grained restore); the Free tier retains backups for a shorter, fixed window — confirm current retention under **Project Settings → Database → Backups** before relying on it.
- Before running any destructive migration or bulk data operation in production, take a manual backup/snapshot from the dashboard, or export critical tables:
  ```bash
  supabase db dump --file backup-$(date +%Y%m%d).sql
  ```
- Store exported dumps encrypted and outside the repository (they contain customer PII and billing data) — see [SECURITY.md](SECURITY.md#backups).
- Periodically test restoring a backup into a scratch project to confirm the backup/restore process actually works, not just that backups exist.
