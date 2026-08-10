# Admin Guide

This guide covers day-to-day use of the Apex Technology staff dashboard (`/admin`) for administrators, project managers, and other staff roles.

## Logging In

1. Go to `/login` and sign in with your staff account credentials.
2. Staff accounts are provisioned by an existing administrator (see [SUPABASE_SETUP.md](SUPABASE_SETUP.md#8-create-your-first-admin) for creating the very first admin, and **Admin → Team** for inviting subsequent staff).
3. After login you're redirected to `/dashboard` by default; navigate to `/admin` to access the staff dashboard. If your account's role is `customer`, `/admin` redirects to `/forbidden`.
4. Access to specific admin sections and actions is governed by your role's permissions (`view_dashboard`, `manage_customers`, `manage_projects`, etc.) — see [DATABASE.md](DATABASE.md#roles--permissions) for the full matrix. Sections you don't have permission for are hidden from navigation or shown read-only.

## Managing Users (Team)

**Admin → Team** — requires `manage_users` (administrators and owners by default).

- Invite new staff by email; they receive an invite link to set their password.
- Assign `employee_role` (developer, designer, marketing specialist, social media manager, SEO specialist, support, finance, project manager, administrator, owner) and the corresponding `role_id` (which controls permissions).
- Deactivate a staff account by setting `status` to `inactive` or `suspended` rather than deleting it, to preserve historical `created_by`/`assigned_to` references on projects, tasks, and tickets.

## Managing Customers

**Admin → Customers** — requires `manage_customers`.

- View all customer accounts: contact/billing details, industry, company, and linked profile.
- Open a customer to see their full history: subscriptions, projects, invoices, and support tickets in one place.
- Update billing address, tax ID, or notes as needed.
- Customers are created automatically when someone registers (via the `handle_new_user()` database trigger) — you generally don't create them manually except when converting a lead.

## Managing Leads

**Admin → Leads** — requires `manage_customers`.

- Every contact form and quote request submission lands here with `status = new`.
- Move leads through the pipeline: `new → contacted → qualified → proposal_sent → negotiation → won / lost`.
- Assign a lead to a staff member (`assigned_to`) for follow-up.
- When a lead converts, link it to the resulting customer via `converted_customer_id` so the original inquiry stays traceable.

## Managing Services & Plans

**Admin → Services** and **Admin → Plans** — requires `manage_services` / `manage_plans`.

- Services are the top-level catalog entries shown on the public `/services` page (e.g., Website Development, SEO Services).
- Each service has one or more plans (`service_plans`) with PHP pricing, a billing cycle (one-time, monthly, quarterly, yearly), and a feature list (`plan_features`) shown as bullet points on the pricing page.
- Use `is_featured` to highlight a recommended plan, and `sort_order` to control display order.
- Set `status` to `inactive`/`archived` to retire a plan without deleting historical subscriptions tied to it (subscriptions reference the plan with `on delete restrict`, so a plan with active subscriptions cannot be deleted outright).

## Managing Subscriptions

**Admin → Subscriptions** — requires `manage_subscriptions`.

- View and update every customer's active/past subscriptions: status, billing cycle, price (captured independently of the plan's current price), and renewal dates.
- Add or remove subscription add-ons (extra revisions, rush delivery, etc.).
- Cancel a subscription by setting `status = cancelled`, recording `cancelled_at` and a `cancellation_reason` for reporting.

## Managing Projects

**Admin → Projects** — requires `manage_projects`.

- Create a project for a customer, optionally linked to their subscription.
- Add team members (`project_members`) so staff gain visibility and messaging access scoped to that project.
- Break work into milestones and tasks, assign tasks to staff, and track `status`/`priority`/`due_date`.
- Update overall `progress_percent` and `status` (`not_started → in_progress → in_review → completed`, with `on_hold`/`cancelled` as needed) — customers see this status on their own dashboard.

## Managing Tickets

**Admin → Tickets** — requires `manage_tickets`.

- View all open/in-progress support tickets across customers, filterable by status and priority.
- Reply to a ticket; use `is_internal_note` for staff-only notes that customers never see.
- Assign tickets to specific staff (`assigned_to`) and update `status` through `open → in_progress → waiting_customer → resolved → closed`.

## Managing Invoices

**Admin → Invoices** — requires `manage_invoices`.

- Create invoices for a customer, optionally tied to a subscription and/or project.
- Invoice numbers (`INV-YYYY-000001`) are generated automatically — you don't need to assign them manually.
- Add line items (`invoice_items`) with quantity and unit price; totals (`subtotal`, `tax_amount`, `discount_amount`, `total_amount`) are all in PHP.
- Track status through `draft → sent → paid` (or `partially_paid`/`overdue`/`void`/`refunded` as applicable).

## Managing Payments

**Admin → Payments** — requires `manage_payments`.

- Record payments received against an invoice, including the method (`gcash`, `paymaya`, `bank_transfer`, `credit_card`, `cash`, `other`) and an external `transaction_ref` for reconciliation.
- Mark a payment `completed` once confirmed; use `failed`/`refunded` for exceptions.
- Once payment integrations (Stripe, PayMongo) are connected, successful webhook events should create these records automatically — see [ARCHITECTURE.md](ARCHITECTURE.md#10-future-integrations).

## Managing Content

**Admin → Content**, **Portfolio**, and **Blog** — requires `manage_content`.

- **Portfolio**: add case studies (`portfolio_projects`) with a cover image, gallery, client name, linked service, and external project URL. Set `status = published` to make it publicly visible; use `is_featured` to pin it on the homepage/portfolio landing page.
- **Testimonials**: add customer quotes, optionally linked to a customer record and/or a specific portfolio project, with a 1–5 star `rating`.
- **Blog**: manage `blog_categories` and `blog_posts`. Posts stay `draft` until you set `status = published` and a `published_at` date; `view_count` increments automatically as the public reads posts.
- **FAQs** and **Site Settings**: manage the public FAQ list and global settings (contact details, social links, default SEO metadata, maintenance mode) shown across the marketing site.

## Reports & Audit Logs

- **Admin → Reports** (requires `view_reports`) — aggregate views over leads, subscriptions, projects, and revenue.
- **Admin → Audit Logs** (requires `view_audit_logs`) — an immutable record of sensitive actions (who changed what, when, with before/after snapshots) for compliance and troubleshooting. See [SECURITY.md](SECURITY.md#audit-logs).
