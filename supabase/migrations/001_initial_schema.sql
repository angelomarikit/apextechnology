-- ============================================================================
-- APEX TECHNOLOGY — INITIAL DATABASE SCHEMA
-- ============================================================================
-- Migration : 001_initial_schema.sql
-- Platform  : Supabase / PostgreSQL
-- Purpose   : Complete schema for a subscription-based digital services
--             platform: marketing site, lead capture, customer accounts,
--             subscriptions/billing, project delivery & collaboration,
--             support, and content management.
--
-- This file is idempotent-ish (uses IF NOT EXISTS / OR REPLACE / DROP..CREATE
-- where safe) so it can be re-run against a fresh database. Run this in the
-- Supabase SQL Editor, or via `supabase db push` / the CLI migration runner.
-- ============================================================================


-- ============================================================================
-- SECTION 1: EXTENSIONS
-- ============================================================================
-- pgcrypto  -> gen_random_uuid() for UUID primary keys
-- uuid-ossp -> alternative uuid generation (uuid_generate_v4()), kept for
--              compatibility with tooling that expects it
-- pg_trgm   -> trigram indexes to speed up ILIKE / fuzzy search on text
--              fields (emails, names, titles, etc.)
create extension if not exists "pgcrypto";
create extension if not exists "uuid-ossp";
create extension if not exists "pg_trgm";


-- ============================================================================
-- SECTION 2: ENUM TYPES
-- ============================================================================
-- Grouping statuses into enums keeps data consistent and self-documenting.
-- Using DO blocks with existence checks so this migration can be re-run.

do $$
begin
  if not exists (select 1 from pg_type where typname = 'account_type_enum') then
    create type public.account_type_enum as enum ('customer', 'employee');
  end if;

  if not exists (select 1 from pg_type where typname = 'employee_role_enum') then
    create type public.employee_role_enum as enum (
      'owner',
      'administrator',
      'project_manager',
      'developer',
      'designer',
      'marketing_specialist',
      'social_media_manager',
      'seo_specialist',
      'support',
      'finance'
    );
  end if;

  if not exists (select 1 from pg_type where typname = 'account_status_enum') then
    create type public.account_status_enum as enum ('active', 'inactive', 'suspended');
  end if;

  if not exists (select 1 from pg_type where typname = 'record_status_enum') then
    create type public.record_status_enum as enum ('active', 'inactive', 'archived');
  end if;

  if not exists (select 1 from pg_type where typname = 'content_status_enum') then
    create type public.content_status_enum as enum ('draft', 'published', 'archived');
  end if;

  if not exists (select 1 from pg_type where typname = 'billing_cycle_enum') then
    create type public.billing_cycle_enum as enum ('one_time', 'monthly', 'quarterly', 'yearly');
  end if;

  if not exists (select 1 from pg_type where typname = 'subscription_status_enum') then
    create type public.subscription_status_enum as enum (
      'trialing', 'active', 'past_due', 'paused', 'cancelled', 'expired'
    );
  end if;

  if not exists (select 1 from pg_type where typname = 'lead_status_enum') then
    create type public.lead_status_enum as enum (
      'new', 'contacted', 'qualified', 'proposal_sent', 'negotiation', 'won', 'lost'
    );
  end if;

  if not exists (select 1 from pg_type where typname = 'project_status_enum') then
    create type public.project_status_enum as enum (
      'not_started', 'in_progress', 'on_hold', 'in_review', 'completed', 'cancelled'
    );
  end if;

  if not exists (select 1 from pg_type where typname = 'milestone_status_enum') then
    create type public.milestone_status_enum as enum (
      'pending', 'in_progress', 'completed', 'delayed'
    );
  end if;

  if not exists (select 1 from pg_type where typname = 'task_status_enum') then
    create type public.task_status_enum as enum (
      'todo', 'in_progress', 'in_review', 'done', 'blocked'
    );
  end if;

  if not exists (select 1 from pg_type where typname = 'task_priority_enum') then
    create type public.task_priority_enum as enum ('low', 'medium', 'high', 'urgent');
  end if;

  if not exists (select 1 from pg_type where typname = 'approval_status_enum') then
    create type public.approval_status_enum as enum (
      'pending', 'approved', 'rejected', 'revision_requested'
    );
  end if;

  if not exists (select 1 from pg_type where typname = 'ticket_status_enum') then
    create type public.ticket_status_enum as enum (
      'open', 'in_progress', 'waiting_customer', 'resolved', 'closed'
    );
  end if;

  if not exists (select 1 from pg_type where typname = 'ticket_priority_enum') then
    create type public.ticket_priority_enum as enum ('low', 'medium', 'high', 'urgent');
  end if;

  if not exists (select 1 from pg_type where typname = 'invoice_status_enum') then
    create type public.invoice_status_enum as enum (
      'draft', 'sent', 'paid', 'partially_paid', 'overdue', 'void', 'refunded'
    );
  end if;

  if not exists (select 1 from pg_type where typname = 'payment_status_enum') then
    create type public.payment_status_enum as enum ('pending', 'completed', 'failed', 'refunded');
  end if;

  if not exists (select 1 from pg_type where typname = 'payment_method_enum') then
    create type public.payment_method_enum as enum (
      'gcash', 'paymaya', 'bank_transfer', 'credit_card', 'cash', 'other'
    );
  end if;

  if not exists (select 1 from pg_type where typname = 'notification_type_enum') then
    create type public.notification_type_enum as enum ('info', 'success', 'warning', 'error');
  end if;
end
$$;


-- ============================================================================
-- SECTION 3: ACCESS CONTROL — roles, permissions, role_permissions
-- ============================================================================

create table if not exists public.roles (
  id           uuid primary key default gen_random_uuid(),
  name         text not null unique,
  slug         text not null unique,
  description  text,
  is_system    boolean not null default false,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);
comment on table public.roles is 'High-level permission roles: customer, employee, project_manager, administrator, owner.';

create table if not exists public.permissions (
  id           uuid primary key default gen_random_uuid(),
  name         text not null unique,
  description  text,
  created_at   timestamptz not null default now()
);
comment on table public.permissions is 'Granular permission keys checked via has_permission().';

create table if not exists public.role_permissions (
  id             uuid primary key default gen_random_uuid(),
  role_id        uuid not null references public.roles(id) on delete cascade,
  permission_id  uuid not null references public.permissions(id) on delete cascade,
  created_at     timestamptz not null default now(),
  constraint role_permissions_unique unique (role_id, permission_id)
);
comment on table public.role_permissions is 'Maps roles to the permissions they carry.';


-- ============================================================================
-- SECTION 4: PROFILES & CUSTOMERS
-- ============================================================================

-- profiles extends auth.users 1:1. Created automatically by the
-- handle_new_user() trigger defined later in this file.
create table if not exists public.profiles (
  id              uuid primary key references auth.users(id) on delete cascade,
  account_type    public.account_type_enum not null default 'customer',
  role_id         uuid references public.roles(id) on delete set null,
  employee_role   public.employee_role_enum,
  first_name      text,
  last_name       text,
  display_name    text,
  email           text not null unique,
  phone           text,
  avatar_url      text,
  company_name    text,
  job_title       text,
  timezone        text not null default 'Asia/Manila',
  status          public.account_status_enum not null default 'active',
  last_login_at   timestamptz,
  created_by      uuid references public.profiles(id) on delete set null,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);
comment on table public.profiles is 'Extends auth.users with app-level profile, role, and employee metadata.';

-- customers represents the billable account for a profile of account_type
-- 'customer'. One profile -> at most one customer record.
create table if not exists public.customers (
  id              uuid primary key default gen_random_uuid(),
  profile_id      uuid not null unique references public.profiles(id) on delete cascade,
  company_name    text,
  industry        text,
  website          text,
  billing_email   text,
  billing_address text,
  city            text,
  province        text,
  postal_code     text,
  country         text not null default 'Philippines',
  tax_id          text,
  notes           text,
  status          public.account_status_enum not null default 'active',
  created_by      uuid references public.profiles(id) on delete set null,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);
comment on table public.customers is 'Billable customer account, one per customer-type profile.';


-- ============================================================================
-- SECTION 5: SERVICES CATALOG — services, service_plans, plan_features
-- ============================================================================

create table if not exists public.services (
  id           uuid primary key default gen_random_uuid(),
  name         text not null,
  slug         text not null unique,
  description  text,
  icon         text,
  category     text,
  status       public.record_status_enum not null default 'active',
  sort_order   int not null default 0,
  created_by   uuid references public.profiles(id) on delete set null,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);
comment on table public.services is 'Top-level digital service offerings shown on the marketing site.';

create table if not exists public.service_plans (
  id             uuid primary key default gen_random_uuid(),
  service_id     uuid not null references public.services(id) on delete cascade,
  name           text not null,
  slug           text not null unique,
  description    text,
  price          numeric(12,2) not null check (price >= 0),
  currency       text not null default 'PHP',
  billing_cycle  public.billing_cycle_enum not null default 'one_time',
  is_featured    boolean not null default false,
  status         public.record_status_enum not null default 'active',
  sort_order     int not null default 0,
  created_by     uuid references public.profiles(id) on delete set null,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);
comment on table public.service_plans is 'Pricing plans/tiers under a service, e.g. Landing Page vs Ecommerce.';

create table if not exists public.plan_features (
  id             uuid primary key default gen_random_uuid(),
  plan_id        uuid not null references public.service_plans(id) on delete cascade,
  feature_text   text not null,
  is_highlighted boolean not null default false,
  sort_order     int not null default 0,
  created_at     timestamptz not null default now()
);
comment on table public.plan_features is 'Bullet-point feature list displayed for each service plan.';


-- ============================================================================
-- SECTION 6: LEADS
-- ============================================================================

create table if not exists public.leads (
  id                    uuid primary key default gen_random_uuid(),
  full_name             text not null,
  email                 text not null,
  phone                 text,
  company_name          text,
  service_id            uuid references public.services(id) on delete set null,
  message               text,
  source                text,
  status                public.lead_status_enum not null default 'new',
  assigned_to           uuid references public.profiles(id) on delete set null,
  converted_customer_id uuid references public.customers(id) on delete set null,
  created_by            uuid references public.profiles(id) on delete set null,
  created_at            timestamptz not null default now(),
  updated_at            timestamptz not null default now()
);
comment on table public.leads is 'Inbound inquiries captured from contact/quote forms, prior to becoming customers.';


-- ============================================================================
-- SECTION 7: SUBSCRIPTIONS
-- ============================================================================

create table if not exists public.subscriptions (
  id                  uuid primary key default gen_random_uuid(),
  customer_id         uuid not null references public.customers(id) on delete cascade,
  plan_id             uuid not null references public.service_plans(id) on delete restrict,
  status              public.subscription_status_enum not null default 'active',
  billing_cycle       public.billing_cycle_enum not null default 'monthly',
  price               numeric(12,2) not null check (price >= 0),
  currency            text not null default 'PHP',
  start_date          date not null default current_date,
  end_date            date,
  next_billing_date   date,
  cancelled_at        timestamptz,
  cancellation_reason text,
  created_by          uuid references public.profiles(id) on delete set null,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);
comment on table public.subscriptions is 'A customer''s subscription to a service plan.';

create table if not exists public.subscription_addons (
  id              uuid primary key default gen_random_uuid(),
  subscription_id uuid not null references public.subscriptions(id) on delete cascade,
  name            text not null,
  description     text,
  price           numeric(12,2) not null default 0 check (price >= 0),
  status          public.record_status_enum not null default 'active',
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);
comment on table public.subscription_addons is 'Optional add-ons attached to a subscription (e.g. extra revisions, rush delivery).';


-- ============================================================================
-- SECTION 8: PROJECTS & COLLABORATION
-- ============================================================================

create table if not exists public.projects (
  id               uuid primary key default gen_random_uuid(),
  customer_id      uuid not null references public.customers(id) on delete cascade,
  subscription_id  uuid references public.subscriptions(id) on delete set null,
  name             text not null,
  slug             text not null unique,
  description      text,
  status           public.project_status_enum not null default 'not_started',
  start_date       date,
  due_date         date,
  completed_at     timestamptz,
  progress_percent int not null default 0 check (progress_percent between 0 and 100),
  created_by       uuid references public.profiles(id) on delete set null,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);
comment on table public.projects is 'A delivery engagement for a customer, optionally tied to a subscription.';

create table if not exists public.project_members (
  id             uuid primary key default gen_random_uuid(),
  project_id     uuid not null references public.projects(id) on delete cascade,
  profile_id     uuid not null references public.profiles(id) on delete cascade,
  role_on_project text,
  added_by       uuid references public.profiles(id) on delete set null,
  created_at     timestamptz not null default now(),
  constraint project_members_unique unique (project_id, profile_id)
);
comment on table public.project_members is 'Employees (and optionally the customer contact) with access to a project.';

create table if not exists public.milestones (
  id            uuid primary key default gen_random_uuid(),
  project_id    uuid not null references public.projects(id) on delete cascade,
  name          text not null,
  description   text,
  due_date      date,
  status        public.milestone_status_enum not null default 'pending',
  sort_order    int not null default 0,
  completed_at  timestamptz,
  created_by    uuid references public.profiles(id) on delete set null,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
comment on table public.milestones is 'Major checkpoints within a project timeline.';

create table if not exists public.tasks (
  id            uuid primary key default gen_random_uuid(),
  project_id    uuid not null references public.projects(id) on delete cascade,
  milestone_id  uuid references public.milestones(id) on delete set null,
  title         text not null,
  description   text,
  status        public.task_status_enum not null default 'todo',
  priority      public.task_priority_enum not null default 'medium',
  assigned_to   uuid references public.profiles(id) on delete set null,
  due_date      date,
  completed_at  timestamptz,
  created_by    uuid references public.profiles(id) on delete set null,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
comment on table public.tasks is 'Individual work items within a project, optionally grouped under a milestone.';

create table if not exists public.task_comments (
  id          uuid primary key default gen_random_uuid(),
  task_id     uuid not null references public.tasks(id) on delete cascade,
  author_id   uuid references public.profiles(id) on delete set null,
  comment     text not null,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
comment on table public.task_comments is 'Internal discussion thread on a task.';

create table if not exists public.project_messages (
  id                 uuid primary key default gen_random_uuid(),
  project_id         uuid not null references public.projects(id) on delete cascade,
  sender_id          uuid references public.profiles(id) on delete set null,
  message            text,
  is_system_message  boolean not null default false,
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);
comment on table public.project_messages is 'Client-facing chat/messages within a project, visible to project participants.';

create table if not exists public.message_attachments (
  id          uuid primary key default gen_random_uuid(),
  message_id  uuid not null references public.project_messages(id) on delete cascade,
  file_name   text not null,
  file_url    text not null,
  file_size   bigint,
  mime_type   text,
  created_at  timestamptz not null default now()
);
comment on table public.message_attachments is 'Files attached to a project message.';

create table if not exists public.files (
  id            uuid primary key default gen_random_uuid(),
  project_id    uuid not null references public.projects(id) on delete cascade,
  uploaded_by   uuid references public.profiles(id) on delete set null,
  file_name     text not null,
  file_path     text not null,
  file_url      text,
  file_size     bigint,
  mime_type     text,
  category      text,
  version       int not null default 1,
  is_final      boolean not null default false,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
comment on table public.files is 'Deliverables, assets, and other files tied to a project.';

create table if not exists public.approvals (
  id            uuid primary key default gen_random_uuid(),
  project_id    uuid not null references public.projects(id) on delete cascade,
  milestone_id  uuid references public.milestones(id) on delete set null,
  file_id       uuid references public.files(id) on delete set null,
  title         text not null,
  description   text,
  status        public.approval_status_enum not null default 'pending',
  requested_by  uuid references public.profiles(id) on delete set null,
  reviewed_by   uuid references public.profiles(id) on delete set null,
  reviewed_at   timestamptz,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
comment on table public.approvals is 'Client sign-off requests for deliverables/milestones.';

create table if not exists public.revision_requests (
  id            uuid primary key default gen_random_uuid(),
  approval_id   uuid references public.approvals(id) on delete cascade,
  project_id    uuid not null references public.projects(id) on delete cascade,
  requested_by  uuid references public.profiles(id) on delete set null,
  description   text not null,
  status        public.approval_status_enum not null default 'pending',
  resolved_at   timestamptz,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
comment on table public.revision_requests is 'Customer-requested changes against an approval/deliverable.';


-- ============================================================================
-- SECTION 9: SUPPORT — support_tickets, ticket_replies
-- ============================================================================

create table if not exists public.support_tickets (
  id            uuid primary key default gen_random_uuid(),
  customer_id   uuid not null references public.customers(id) on delete cascade,
  project_id    uuid references public.projects(id) on delete set null,
  subject       text not null,
  description   text,
  status        public.ticket_status_enum not null default 'open',
  priority      public.ticket_priority_enum not null default 'medium',
  assigned_to   uuid references public.profiles(id) on delete set null,
  resolved_at   timestamptz,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
comment on table public.support_tickets is 'Customer support requests.';

create table if not exists public.ticket_replies (
  id               uuid primary key default gen_random_uuid(),
  ticket_id        uuid not null references public.support_tickets(id) on delete cascade,
  author_id        uuid references public.profiles(id) on delete set null,
  message          text not null,
  is_internal_note boolean not null default false,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);
comment on table public.ticket_replies is 'Reply thread on a support ticket; internal notes are hidden from customers.';


-- ============================================================================
-- SECTION 10: BILLING — invoices, invoice_items, payments
-- ============================================================================

-- Sequence + helper used to auto-generate human-friendly invoice numbers.
create sequence if not exists public.invoice_number_seq start with 1;

create or replace function public.generate_invoice_number()
returns text
language plpgsql
as $$
declare
  v_next bigint;
begin
  v_next := nextval('public.invoice_number_seq');
  return 'INV-' || to_char(now(), 'YYYY') || '-' || lpad(v_next::text, 6, '0');
end;
$$;

create table if not exists public.invoices (
  id               uuid primary key default gen_random_uuid(),
  customer_id      uuid not null references public.customers(id) on delete cascade,
  subscription_id  uuid references public.subscriptions(id) on delete set null,
  project_id       uuid references public.projects(id) on delete set null,
  invoice_number   text not null unique default public.generate_invoice_number(),
  status           public.invoice_status_enum not null default 'draft',
  subtotal         numeric(12,2) not null default 0 check (subtotal >= 0),
  tax_amount       numeric(12,2) not null default 0 check (tax_amount >= 0),
  discount_amount  numeric(12,2) not null default 0 check (discount_amount >= 0),
  total_amount     numeric(12,2) not null default 0 check (total_amount >= 0),
  currency         text not null default 'PHP',
  issue_date       date not null default current_date,
  due_date         date,
  paid_at          timestamptz,
  notes            text,
  created_by       uuid references public.profiles(id) on delete set null,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);
comment on table public.invoices is 'Billing invoices issued to customers.';

create table if not exists public.invoice_items (
  id           uuid primary key default gen_random_uuid(),
  invoice_id   uuid not null references public.invoices(id) on delete cascade,
  description  text not null,
  quantity     numeric(10,2) not null default 1 check (quantity > 0),
  unit_price   numeric(12,2) not null default 0 check (unit_price >= 0),
  amount       numeric(12,2) not null default 0 check (amount >= 0),
  sort_order   int not null default 0,
  created_at   timestamptz not null default now()
);
comment on table public.invoice_items is 'Line items that make up an invoice.';

create table if not exists public.payments (
  id              uuid primary key default gen_random_uuid(),
  invoice_id      uuid references public.invoices(id) on delete set null,
  customer_id     uuid not null references public.customers(id) on delete cascade,
  amount          numeric(12,2) not null check (amount >= 0),
  currency        text not null default 'PHP',
  method          public.payment_method_enum not null default 'gcash',
  status          public.payment_status_enum not null default 'pending',
  transaction_ref text,
  paid_at         timestamptz,
  notes           text,
  created_by      uuid references public.profiles(id) on delete set null,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);
comment on table public.payments is 'Payments received against invoices.';


-- ============================================================================
-- SECTION 11: NOTIFICATIONS
-- ============================================================================

create table if not exists public.notifications (
  id          uuid primary key default gen_random_uuid(),
  profile_id  uuid not null references public.profiles(id) on delete cascade,
  type        public.notification_type_enum not null default 'info',
  title       text not null,
  message     text,
  link_url    text,
  is_read     boolean not null default false,
  read_at     timestamptz,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
comment on table public.notifications is 'In-app notifications for a profile.';


-- ============================================================================
-- SECTION 12: ONBOARDING — onboarding_forms, onboarding_responses
-- ============================================================================

create table if not exists public.onboarding_forms (
  id          uuid primary key default gen_random_uuid(),
  service_id  uuid references public.services(id) on delete set null,
  title       text not null,
  description text,
  schema      jsonb not null default '[]'::jsonb,
  status      public.record_status_enum not null default 'active',
  created_by  uuid references public.profiles(id) on delete set null,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
comment on table public.onboarding_forms is 'Configurable intake form definitions (schema describes fields as JSON).';

create table if not exists public.onboarding_responses (
  id            uuid primary key default gen_random_uuid(),
  form_id       uuid not null references public.onboarding_forms(id) on delete cascade,
  customer_id   uuid not null references public.customers(id) on delete cascade,
  project_id    uuid references public.projects(id) on delete set null,
  responses     jsonb not null default '{}'::jsonb,
  submitted_at  timestamptz default now(),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
comment on table public.onboarding_responses is 'Customer-submitted answers to an onboarding form.';


-- ============================================================================
-- SECTION 13: MARKETING CONTENT
-- ============================================================================

create table if not exists public.portfolio_projects (
  id            uuid primary key default gen_random_uuid(),
  title         text not null,
  slug          text not null unique,
  client_name   text,
  service_id    uuid references public.services(id) on delete set null,
  description   text,
  cover_image_url text,
  gallery_urls  text[] not null default '{}',
  project_url   text,
  is_featured   boolean not null default false,
  status        public.content_status_enum not null default 'draft',
  sort_order    int not null default 0,
  created_by    uuid references public.profiles(id) on delete set null,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
comment on table public.portfolio_projects is 'Public case-study / portfolio showcase entries.';

create table if not exists public.testimonials (
  id                    uuid primary key default gen_random_uuid(),
  customer_id           uuid references public.customers(id) on delete set null,
  portfolio_project_id  uuid references public.portfolio_projects(id) on delete set null,
  client_name           text not null,
  client_title          text,
  client_company        text,
  avatar_url            text,
  rating                int check (rating between 1 and 5),
  content               text not null,
  is_featured           boolean not null default false,
  status                public.record_status_enum not null default 'active',
  created_by            uuid references public.profiles(id) on delete set null,
  created_at            timestamptz not null default now(),
  updated_at            timestamptz not null default now()
);
comment on table public.testimonials is 'Public customer testimonials/reviews.';

create table if not exists public.blog_categories (
  id           uuid primary key default gen_random_uuid(),
  name         text not null,
  slug         text not null unique,
  description  text,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);
comment on table public.blog_categories is 'Categories used to group blog posts.';

create table if not exists public.blog_posts (
  id              uuid primary key default gen_random_uuid(),
  category_id     uuid references public.blog_categories(id) on delete set null,
  author_id       uuid references public.profiles(id) on delete set null,
  title           text not null,
  slug            text not null unique,
  excerpt         text,
  content         text,
  cover_image_url text,
  status          public.content_status_enum not null default 'draft',
  published_at    timestamptz,
  view_count      int not null default 0,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);
comment on table public.blog_posts is 'Public blog articles.';

create table if not exists public.faqs (
  id          uuid primary key default gen_random_uuid(),
  category    text,
  question    text not null,
  answer      text not null,
  sort_order  int not null default 0,
  status      public.record_status_enum not null default 'active',
  created_by  uuid references public.profiles(id) on delete set null,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
comment on table public.faqs is 'Frequently asked questions shown on the marketing site.';

create table if not exists public.site_settings (
  id          uuid primary key default gen_random_uuid(),
  key         text not null unique,
  value       jsonb,
  description text,
  updated_by  uuid references public.profiles(id) on delete set null,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
comment on table public.site_settings is 'Key/value store for global site configuration.';


-- ============================================================================
-- SECTION 14: AUDIT LOGS
-- ============================================================================

create table if not exists public.audit_logs (
  id          uuid primary key default gen_random_uuid(),
  profile_id  uuid references public.profiles(id) on delete set null,
  action      text not null,
  table_name  text,
  record_id   uuid,
  old_data    jsonb,
  new_data    jsonb,
  ip_address  text,
  user_agent  text,
  created_at  timestamptz not null default now()
);
comment on table public.audit_logs is 'Immutable trail of sensitive actions across the platform.';


-- ============================================================================
-- SECTION 15: INDEXES
-- ============================================================================
-- Foreign keys are NOT automatically indexed by Postgres, so we add explicit
-- btree indexes on every FK column, plus indexes on status/created_at columns
-- that are frequently filtered/sorted on, and trigram indexes for text search.

-- roles / permissions
create index if not exists idx_role_permissions_role_id on public.role_permissions(role_id);
create index if not exists idx_role_permissions_permission_id on public.role_permissions(permission_id);

-- profiles
create index if not exists idx_profiles_role_id on public.profiles(role_id);
create index if not exists idx_profiles_account_type on public.profiles(account_type);
create index if not exists idx_profiles_status on public.profiles(status);
create index if not exists idx_profiles_created_at on public.profiles(created_at);
create index if not exists idx_profiles_email_trgm on public.profiles using gin (email gin_trgm_ops);
create index if not exists idx_profiles_display_name_trgm on public.profiles using gin (display_name gin_trgm_ops);

-- customers
create index if not exists idx_customers_profile_id on public.customers(profile_id);
create index if not exists idx_customers_status on public.customers(status);
create index if not exists idx_customers_created_at on public.customers(created_at);
create index if not exists idx_customers_company_name_trgm on public.customers using gin (company_name gin_trgm_ops);

-- services / plans / features
create index if not exists idx_services_status on public.services(status);
create index if not exists idx_services_slug on public.services(slug);
create index if not exists idx_services_name_trgm on public.services using gin (name gin_trgm_ops);
create index if not exists idx_service_plans_service_id on public.service_plans(service_id);
create index if not exists idx_service_plans_status on public.service_plans(status);
create index if not exists idx_plan_features_plan_id on public.plan_features(plan_id);

-- leads
create index if not exists idx_leads_status on public.leads(status);
create index if not exists idx_leads_service_id on public.leads(service_id);
create index if not exists idx_leads_assigned_to on public.leads(assigned_to);
create index if not exists idx_leads_converted_customer_id on public.leads(converted_customer_id);
create index if not exists idx_leads_created_at on public.leads(created_at);
create index if not exists idx_leads_email_trgm on public.leads using gin (email gin_trgm_ops);
create index if not exists idx_leads_full_name_trgm on public.leads using gin (full_name gin_trgm_ops);

-- subscriptions / addons
create index if not exists idx_subscriptions_customer_id on public.subscriptions(customer_id);
create index if not exists idx_subscriptions_plan_id on public.subscriptions(plan_id);
create index if not exists idx_subscriptions_status on public.subscriptions(status);
create index if not exists idx_subscriptions_created_at on public.subscriptions(created_at);
create index if not exists idx_subscription_addons_subscription_id on public.subscription_addons(subscription_id);

-- projects / collaboration
create index if not exists idx_projects_customer_id on public.projects(customer_id);
create index if not exists idx_projects_subscription_id on public.projects(subscription_id);
create index if not exists idx_projects_status on public.projects(status);
create index if not exists idx_projects_created_at on public.projects(created_at);
create index if not exists idx_project_members_project_id on public.project_members(project_id);
create index if not exists idx_project_members_profile_id on public.project_members(profile_id);
create index if not exists idx_milestones_project_id on public.milestones(project_id);
create index if not exists idx_milestones_status on public.milestones(status);
create index if not exists idx_tasks_project_id on public.tasks(project_id);
create index if not exists idx_tasks_milestone_id on public.tasks(milestone_id);
create index if not exists idx_tasks_assigned_to on public.tasks(assigned_to);
create index if not exists idx_tasks_status on public.tasks(status);
create index if not exists idx_tasks_created_at on public.tasks(created_at);
create index if not exists idx_task_comments_task_id on public.task_comments(task_id);
create index if not exists idx_task_comments_author_id on public.task_comments(author_id);
create index if not exists idx_project_messages_project_id on public.project_messages(project_id);
create index if not exists idx_project_messages_sender_id on public.project_messages(sender_id);
create index if not exists idx_project_messages_created_at on public.project_messages(created_at);
create index if not exists idx_message_attachments_message_id on public.message_attachments(message_id);
create index if not exists idx_files_project_id on public.files(project_id);
create index if not exists idx_files_uploaded_by on public.files(uploaded_by);
create index if not exists idx_files_created_at on public.files(created_at);
create index if not exists idx_approvals_project_id on public.approvals(project_id);
create index if not exists idx_approvals_status on public.approvals(status);
create index if not exists idx_revision_requests_project_id on public.revision_requests(project_id);
create index if not exists idx_revision_requests_approval_id on public.revision_requests(approval_id);
create index if not exists idx_revision_requests_status on public.revision_requests(status);

-- support
create index if not exists idx_support_tickets_customer_id on public.support_tickets(customer_id);
create index if not exists idx_support_tickets_project_id on public.support_tickets(project_id);
create index if not exists idx_support_tickets_assigned_to on public.support_tickets(assigned_to);
create index if not exists idx_support_tickets_status on public.support_tickets(status);
create index if not exists idx_support_tickets_created_at on public.support_tickets(created_at);
create index if not exists idx_ticket_replies_ticket_id on public.ticket_replies(ticket_id);
create index if not exists idx_ticket_replies_author_id on public.ticket_replies(author_id);

-- billing
create index if not exists idx_invoices_customer_id on public.invoices(customer_id);
create index if not exists idx_invoices_subscription_id on public.invoices(subscription_id);
create index if not exists idx_invoices_project_id on public.invoices(project_id);
create index if not exists idx_invoices_status on public.invoices(status);
create index if not exists idx_invoices_created_at on public.invoices(created_at);
create index if not exists idx_invoice_items_invoice_id on public.invoice_items(invoice_id);
create index if not exists idx_payments_invoice_id on public.payments(invoice_id);
create index if not exists idx_payments_customer_id on public.payments(customer_id);
create index if not exists idx_payments_status on public.payments(status);
create index if not exists idx_payments_created_at on public.payments(created_at);

-- notifications
create index if not exists idx_notifications_profile_id on public.notifications(profile_id);
create index if not exists idx_notifications_is_read on public.notifications(is_read);
create index if not exists idx_notifications_created_at on public.notifications(created_at);

-- onboarding
create index if not exists idx_onboarding_forms_service_id on public.onboarding_forms(service_id);
create index if not exists idx_onboarding_responses_form_id on public.onboarding_responses(form_id);
create index if not exists idx_onboarding_responses_customer_id on public.onboarding_responses(customer_id);
create index if not exists idx_onboarding_responses_project_id on public.onboarding_responses(project_id);

-- marketing content
create index if not exists idx_portfolio_projects_service_id on public.portfolio_projects(service_id);
create index if not exists idx_portfolio_projects_status on public.portfolio_projects(status);
create index if not exists idx_portfolio_projects_title_trgm on public.portfolio_projects using gin (title gin_trgm_ops);
create index if not exists idx_testimonials_customer_id on public.testimonials(customer_id);
create index if not exists idx_testimonials_portfolio_project_id on public.testimonials(portfolio_project_id);
create index if not exists idx_testimonials_status on public.testimonials(status);
create index if not exists idx_blog_posts_category_id on public.blog_posts(category_id);
create index if not exists idx_blog_posts_author_id on public.blog_posts(author_id);
create index if not exists idx_blog_posts_status on public.blog_posts(status);
create index if not exists idx_blog_posts_published_at on public.blog_posts(published_at);
create index if not exists idx_blog_posts_title_trgm on public.blog_posts using gin (title gin_trgm_ops);
create index if not exists idx_faqs_status on public.faqs(status);
create index if not exists idx_faqs_question_trgm on public.faqs using gin (question gin_trgm_ops);

-- audit logs
create index if not exists idx_audit_logs_profile_id on public.audit_logs(profile_id);
create index if not exists idx_audit_logs_table_name on public.audit_logs(table_name);
create index if not exists idx_audit_logs_record_id on public.audit_logs(record_id);
create index if not exists idx_audit_logs_created_at on public.audit_logs(created_at);


-- ============================================================================
-- SECTION 16: updated_at TRIGGER FUNCTION + TRIGGERS
-- ============================================================================

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;
comment on function public.set_updated_at() is 'Generic trigger function that stamps updated_at = now() on UPDATE.';

-- Apply the trigger to every table that has an updated_at column.
do $$
declare
  t text;
  tables text[] := array[
    'roles', 'profiles', 'customers',
    'services', 'service_plans',
    'leads', 'subscriptions', 'subscription_addons',
    'projects', 'milestones', 'tasks', 'task_comments',
    'project_messages', 'files', 'approvals', 'revision_requests',
    'support_tickets', 'ticket_replies',
    'invoices', 'payments',
    'notifications',
    'onboarding_forms', 'onboarding_responses',
    'portfolio_projects', 'testimonials', 'blog_categories', 'blog_posts',
    'faqs', 'site_settings'
  ];
begin
  foreach t in array tables loop
    execute format(
      'drop trigger if exists trg_set_updated_at on public.%I;
       create trigger trg_set_updated_at
       before update on public.%I
       for each row execute function public.set_updated_at();',
      t, t
    );
  end loop;
end;
$$;


-- ============================================================================
-- SECTION 17: HELPER / SECURITY-DEFINER FUNCTIONS
-- ============================================================================
-- These are SECURITY DEFINER with a locked-down search_path so they run with
-- the privileges of the function owner (bypassing RLS on lookup tables like
-- profiles/roles/permissions) while remaining safe from search_path hijacking.
-- They are the building blocks used throughout the RLS policies below.

-- current_profile_id(): the profiles.id of the currently authenticated user.
-- profiles.id == auth.users.id, so this is simply auth.uid().
create or replace function public.current_profile_id()
returns uuid
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select auth.uid();
$$;
comment on function public.current_profile_id() is 'Returns the profile id (= auth.uid()) of the current session.';

-- current_user_role(): the slug of the caller's role (customer, employee,
-- project_manager, administrator, owner), or null if unauthenticated.
create or replace function public.current_user_role()
returns text
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select r.slug
  from public.profiles p
  join public.roles r on r.id = p.role_id
  where p.id = auth.uid();
$$;
comment on function public.current_user_role() is 'Returns the role slug of the current user.';

-- has_permission(): does the caller's role carry the given permission?
create or replace function public.has_permission(permission_name text)
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1
    from public.profiles p
    join public.role_permissions rp on rp.role_id = p.role_id
    join public.permissions perm on perm.id = rp.permission_id
    where p.id = auth.uid()
      and perm.name = permission_name
  );
$$;
comment on function public.has_permission(text) is 'Checks whether the current user''s role has the given permission.';

-- is_admin(): true for administrator or owner roles.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1
    from public.profiles p
    join public.roles r on r.id = p.role_id
    where p.id = auth.uid()
      and r.slug in ('administrator', 'owner')
  );
$$;
comment on function public.is_admin() is 'True if the current user is an administrator or owner.';

-- is_project_member(): true if the current user is a member of the project.
create or replace function public.is_project_member(project_uuid uuid)
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1
    from public.project_members pm
    where pm.project_id = project_uuid
      and pm.profile_id = auth.uid()
  );
$$;
comment on function public.is_project_member(uuid) is 'True if the current user is a member of the given project.';

-- is_customer_owner(): true if the current user's profile owns the customer.
create or replace function public.is_customer_owner(customer_uuid uuid)
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1
    from public.customers c
    where c.id = customer_uuid
      and c.profile_id = auth.uid()
  );
$$;
comment on function public.is_customer_owner(uuid) is 'True if the current user owns the given customer account.';


-- ============================================================================
-- SECTION 18: AUTH TRIGGER — new auth.users row -> profile + customer
-- ============================================================================
-- Every new Supabase Auth user automatically gets:
--   1. a public.profiles row (account_type = 'customer', role = 'customer')
--   2. a public.customers row linked to that profile
-- Additional metadata (first/last name, company) can be passed via
-- supabase.auth.signUp({ options: { data: { ... } } }) and will be picked up
-- from raw_user_meta_data.

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_customer_role_id uuid;
  v_display_name     text;
begin
  select id into v_customer_role_id
  from public.roles
  where slug = 'customer'
  limit 1;

  v_display_name := coalesce(
    new.raw_user_meta_data->>'full_name',
    new.raw_user_meta_data->>'display_name',
    split_part(new.email, '@', 1)
  );

  insert into public.profiles (
    id, account_type, role_id, first_name, last_name, display_name, email
  )
  values (
    new.id,
    'customer',
    v_customer_role_id,
    coalesce(new.raw_user_meta_data->>'first_name', v_display_name),
    new.raw_user_meta_data->>'last_name',
    v_display_name,
    new.email
  )
  on conflict (id) do nothing;

  insert into public.customers (profile_id, company_name, billing_email)
  values (
    new.id,
    new.raw_user_meta_data->>'company_name',
    new.email
  )
  on conflict (profile_id) do nothing;

  return new;
end;
$$;
comment on function public.handle_new_user() is 'Provisions a profile + customer record whenever a new auth.users row is created.';

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();


-- ============================================================================
-- SECTION 19: ROW LEVEL SECURITY — ENABLE ON ALL TABLES
-- ============================================================================

alter table public.roles                 enable row level security;
alter table public.permissions            enable row level security;
alter table public.role_permissions       enable row level security;
alter table public.profiles               enable row level security;
alter table public.customers              enable row level security;
alter table public.services               enable row level security;
alter table public.service_plans          enable row level security;
alter table public.plan_features          enable row level security;
alter table public.leads                  enable row level security;
alter table public.subscriptions          enable row level security;
alter table public.subscription_addons    enable row level security;
alter table public.projects               enable row level security;
alter table public.project_members        enable row level security;
alter table public.milestones             enable row level security;
alter table public.tasks                  enable row level security;
alter table public.task_comments          enable row level security;
alter table public.project_messages       enable row level security;
alter table public.message_attachments    enable row level security;
alter table public.files                  enable row level security;
alter table public.approvals              enable row level security;
alter table public.revision_requests      enable row level security;
alter table public.support_tickets        enable row level security;
alter table public.ticket_replies         enable row level security;
alter table public.invoices               enable row level security;
alter table public.invoice_items          enable row level security;
alter table public.payments               enable row level security;
alter table public.notifications          enable row level security;
alter table public.onboarding_forms       enable row level security;
alter table public.onboarding_responses   enable row level security;
alter table public.portfolio_projects     enable row level security;
alter table public.testimonials           enable row level security;
alter table public.blog_categories        enable row level security;
alter table public.blog_posts             enable row level security;
alter table public.faqs                   enable row level security;
alter table public.site_settings          enable row level security;
alter table public.audit_logs             enable row level security;


-- ============================================================================
-- SECTION 20: RLS POLICIES
-- ============================================================================

-- ---------------------------------------------------------------------------
-- roles / permissions / role_permissions
-- Readable by any authenticated user (needed for UI role displays); only
-- admins (or holders of manage_users) can modify.
-- ---------------------------------------------------------------------------
create policy "roles_select_authenticated" on public.roles
  for select to authenticated using (true);
create policy "roles_write_admin" on public.roles
  for all to authenticated
  using (public.is_admin() or public.has_permission('manage_users'))
  with check (public.is_admin() or public.has_permission('manage_users'));

create policy "permissions_select_authenticated" on public.permissions
  for select to authenticated using (true);
create policy "permissions_write_admin" on public.permissions
  for all to authenticated
  using (public.is_admin() or public.has_permission('manage_users'))
  with check (public.is_admin() or public.has_permission('manage_users'));

create policy "role_permissions_select_authenticated" on public.role_permissions
  for select to authenticated using (true);
create policy "role_permissions_write_admin" on public.role_permissions
  for all to authenticated
  using (public.is_admin() or public.has_permission('manage_users'))
  with check (public.is_admin() or public.has_permission('manage_users'));

-- ---------------------------------------------------------------------------
-- profiles
-- Self access always allowed; admins/manage_users see & manage everyone;
-- project teammates can see each other's basic profile for collaboration.
-- ---------------------------------------------------------------------------
create policy "profiles_select_self" on public.profiles
  for select to authenticated
  using (id = auth.uid());

create policy "profiles_select_admin" on public.profiles
  for select to authenticated
  using (public.is_admin() or public.has_permission('manage_users'));

create policy "profiles_select_project_peers" on public.profiles
  for select to authenticated
  using (
    exists (
      select 1
      from public.project_members my_pm
      join public.project_members peer_pm on peer_pm.project_id = my_pm.project_id
      where my_pm.profile_id = auth.uid()
        and peer_pm.profile_id = public.profiles.id
    )
  );

create policy "profiles_insert_admin" on public.profiles
  for insert to authenticated
  with check (public.is_admin() or public.has_permission('manage_users'));

create policy "profiles_update_self" on public.profiles
  for update to authenticated
  using (id = auth.uid())
  with check (id = auth.uid());

create policy "profiles_update_admin" on public.profiles
  for update to authenticated
  using (public.is_admin() or public.has_permission('manage_users'))
  with check (public.is_admin() or public.has_permission('manage_users'));

create policy "profiles_delete_admin" on public.profiles
  for delete to authenticated
  using (public.is_admin());

-- ---------------------------------------------------------------------------
-- customers
-- ---------------------------------------------------------------------------
create policy "customers_select_own" on public.customers
  for select to authenticated
  using (profile_id = auth.uid());

create policy "customers_select_staff" on public.customers
  for select to authenticated
  using (
    public.is_admin()
    or public.has_permission('manage_customers')
    or exists (
      select 1 from public.projects pr
      where pr.customer_id = public.customers.id
        and public.is_project_member(pr.id)
    )
  );

create policy "customers_update_own" on public.customers
  for update to authenticated
  using (profile_id = auth.uid())
  with check (profile_id = auth.uid());

create policy "customers_write_staff" on public.customers
  for all to authenticated
  using (public.is_admin() or public.has_permission('manage_customers'))
  with check (public.is_admin() or public.has_permission('manage_customers'));

-- ---------------------------------------------------------------------------
-- services / service_plans / plan_features
-- Public marketing catalog: readable by anyone (incl. anonymous visitors),
-- writable only by admins / catalog managers.
-- ---------------------------------------------------------------------------
create policy "services_select_public" on public.services
  for select to anon, authenticated
  using (status = 'active');
create policy "services_select_staff_all" on public.services
  for select to authenticated
  using (public.is_admin() or public.has_permission('manage_services'));
create policy "services_write_staff" on public.services
  for all to authenticated
  using (public.is_admin() or public.has_permission('manage_services'))
  with check (public.is_admin() or public.has_permission('manage_services'));

create policy "service_plans_select_public" on public.service_plans
  for select to anon, authenticated
  using (status = 'active');
create policy "service_plans_select_staff_all" on public.service_plans
  for select to authenticated
  using (public.is_admin() or public.has_permission('manage_plans'));
create policy "service_plans_write_staff" on public.service_plans
  for all to authenticated
  using (public.is_admin() or public.has_permission('manage_plans'))
  with check (public.is_admin() or public.has_permission('manage_plans'));

create policy "plan_features_select_public" on public.plan_features
  for select to anon, authenticated
  using (true);
create policy "plan_features_write_staff" on public.plan_features
  for all to authenticated
  using (public.is_admin() or public.has_permission('manage_plans'))
  with check (public.is_admin() or public.has_permission('manage_plans'));

-- ---------------------------------------------------------------------------
-- leads — internal only, never exposed to customers
-- ---------------------------------------------------------------------------
create policy "leads_select_staff" on public.leads
  for select to authenticated
  using (public.is_admin() or public.has_permission('manage_customers'));
create policy "leads_insert_public" on public.leads
  for insert to anon, authenticated
  with check (true);
create policy "leads_write_staff" on public.leads
  for update to authenticated
  using (public.is_admin() or public.has_permission('manage_customers'))
  with check (public.is_admin() or public.has_permission('manage_customers'));
create policy "leads_delete_staff" on public.leads
  for delete to authenticated
  using (public.is_admin() or public.has_permission('manage_customers'));

-- ---------------------------------------------------------------------------
-- subscriptions / subscription_addons
-- ---------------------------------------------------------------------------
create policy "subscriptions_select_own" on public.subscriptions
  for select to authenticated
  using (public.is_customer_owner(customer_id));
create policy "subscriptions_select_staff" on public.subscriptions
  for select to authenticated
  using (public.is_admin() or public.has_permission('manage_subscriptions'));
create policy "subscriptions_write_staff" on public.subscriptions
  for all to authenticated
  using (public.is_admin() or public.has_permission('manage_subscriptions'))
  with check (public.is_admin() or public.has_permission('manage_subscriptions'));

create policy "subscription_addons_select_own" on public.subscription_addons
  for select to authenticated
  using (
    exists (
      select 1 from public.subscriptions s
      where s.id = public.subscription_addons.subscription_id
        and public.is_customer_owner(s.customer_id)
    )
  );
create policy "subscription_addons_select_staff" on public.subscription_addons
  for select to authenticated
  using (public.is_admin() or public.has_permission('manage_subscriptions'));
create policy "subscription_addons_write_staff" on public.subscription_addons
  for all to authenticated
  using (public.is_admin() or public.has_permission('manage_subscriptions'))
  with check (public.is_admin() or public.has_permission('manage_subscriptions'));

-- ---------------------------------------------------------------------------
-- projects / project_members
-- ---------------------------------------------------------------------------
create policy "projects_select_own" on public.projects
  for select to authenticated
  using (public.is_customer_owner(customer_id));
create policy "projects_select_member" on public.projects
  for select to authenticated
  using (public.is_project_member(id));
create policy "projects_select_staff" on public.projects
  for select to authenticated
  using (public.is_admin() or public.has_permission('manage_projects'));
create policy "projects_write_staff" on public.projects
  for all to authenticated
  using (public.is_admin() or public.has_permission('manage_projects'))
  with check (public.is_admin() or public.has_permission('manage_projects'));

create policy "project_members_select" on public.project_members
  for select to authenticated
  using (
    profile_id = auth.uid()
    or public.is_project_member(project_id)
    or public.is_admin()
    or public.has_permission('manage_projects')
    or exists (
      select 1 from public.projects pr
      where pr.id = public.project_members.project_id
        and public.is_customer_owner(pr.customer_id)
    )
  );
create policy "project_members_write_staff" on public.project_members
  for all to authenticated
  using (public.is_admin() or public.has_permission('manage_projects'))
  with check (public.is_admin() or public.has_permission('manage_projects'));

-- ---------------------------------------------------------------------------
-- milestones / tasks / task_comments
-- ---------------------------------------------------------------------------
create policy "milestones_select" on public.milestones
  for select to authenticated
  using (
    public.is_project_member(project_id)
    or public.is_admin()
    or public.has_permission('manage_projects')
    or exists (
      select 1 from public.projects pr
      where pr.id = public.milestones.project_id
        and public.is_customer_owner(pr.customer_id)
    )
  );
create policy "milestones_write_staff" on public.milestones
  for all to authenticated
  using (
    public.is_admin() or public.has_permission('manage_projects')
    or public.is_project_member(project_id)
  )
  with check (
    public.is_admin() or public.has_permission('manage_projects')
    or public.is_project_member(project_id)
  );

create policy "tasks_select" on public.tasks
  for select to authenticated
  using (
    public.is_project_member(project_id)
    or public.is_admin()
    or public.has_permission('manage_tasks')
    or exists (
      select 1 from public.projects pr
      where pr.id = public.tasks.project_id
        and public.is_customer_owner(pr.customer_id)
    )
  );
create policy "tasks_write_staff" on public.tasks
  for all to authenticated
  using (
    public.is_admin() or public.has_permission('manage_tasks')
    or public.is_project_member(project_id)
  )
  with check (
    public.is_admin() or public.has_permission('manage_tasks')
    or public.is_project_member(project_id)
  );

create policy "task_comments_select" on public.task_comments
  for select to authenticated
  using (
    exists (
      select 1 from public.tasks t
      where t.id = public.task_comments.task_id
        and (
          public.is_project_member(t.project_id)
          or public.is_admin()
          or public.has_permission('manage_tasks')
          or exists (
            select 1 from public.projects pr
            where pr.id = t.project_id
              and public.is_customer_owner(pr.customer_id)
          )
        )
    )
  );
create policy "task_comments_insert" on public.task_comments
  for insert to authenticated
  with check (
    author_id = auth.uid()
    and exists (
      select 1 from public.tasks t
      where t.id = public.task_comments.task_id
        and (public.is_project_member(t.project_id) or public.is_admin() or public.has_permission('manage_tasks'))
    )
  );
create policy "task_comments_update_own" on public.task_comments
  for update to authenticated
  using (author_id = auth.uid() or public.is_admin())
  with check (author_id = auth.uid() or public.is_admin());
create policy "task_comments_delete_staff" on public.task_comments
  for delete to authenticated
  using (author_id = auth.uid() or public.is_admin() or public.has_permission('manage_tasks'));

-- ---------------------------------------------------------------------------
-- project_messages / message_attachments — only project participants
-- ---------------------------------------------------------------------------
create policy "project_messages_select" on public.project_messages
  for select to authenticated
  using (
    public.is_project_member(project_id)
    or public.is_admin()
    or public.has_permission('manage_messages')
    or exists (
      select 1 from public.projects pr
      where pr.id = public.project_messages.project_id
        and public.is_customer_owner(pr.customer_id)
    )
  );
create policy "project_messages_insert" on public.project_messages
  for insert to authenticated
  with check (
    sender_id = auth.uid()
    and (
      public.is_project_member(project_id)
      or public.is_admin()
      or public.has_permission('manage_messages')
      or exists (
        select 1 from public.projects pr
        where pr.id = public.project_messages.project_id
          and public.is_customer_owner(pr.customer_id)
      )
    )
  );
create policy "project_messages_update_own" on public.project_messages
  for update to authenticated
  using (sender_id = auth.uid() or public.is_admin())
  with check (sender_id = auth.uid() or public.is_admin());
create policy "project_messages_delete_staff" on public.project_messages
  for delete to authenticated
  using (sender_id = auth.uid() or public.is_admin() or public.has_permission('manage_messages'));

create policy "message_attachments_select" on public.message_attachments
  for select to authenticated
  using (
    exists (
      select 1 from public.project_messages pm
      where pm.id = public.message_attachments.message_id
        and (
          public.is_project_member(pm.project_id)
          or public.is_admin()
          or public.has_permission('manage_messages')
          or exists (
            select 1 from public.projects pr
            where pr.id = pm.project_id
              and public.is_customer_owner(pr.customer_id)
          )
        )
    )
  );
create policy "message_attachments_insert" on public.message_attachments
  for insert to authenticated
  with check (
    exists (
      select 1 from public.project_messages pm
      where pm.id = public.message_attachments.message_id
        and pm.sender_id = auth.uid()
    )
  );
create policy "message_attachments_delete_staff" on public.message_attachments
  for delete to authenticated
  using (public.is_admin() or public.has_permission('manage_messages'));

-- ---------------------------------------------------------------------------
-- files — visibility based on project access
-- ---------------------------------------------------------------------------
create policy "files_select" on public.files
  for select to authenticated
  using (
    public.is_project_member(project_id)
    or public.is_admin()
    or public.has_permission('manage_files')
    or exists (
      select 1 from public.projects pr
      where pr.id = public.files.project_id
        and public.is_customer_owner(pr.customer_id)
    )
  );
create policy "files_write_staff" on public.files
  for all to authenticated
  using (
    public.is_admin() or public.has_permission('manage_files')
    or public.is_project_member(project_id)
  )
  with check (
    public.is_admin() or public.has_permission('manage_files')
    or public.is_project_member(project_id)
  );

-- ---------------------------------------------------------------------------
-- approvals / revision_requests
-- ---------------------------------------------------------------------------
create policy "approvals_select" on public.approvals
  for select to authenticated
  using (
    public.is_project_member(project_id)
    or public.is_admin()
    or public.has_permission('manage_projects')
    or exists (
      select 1 from public.projects pr
      where pr.id = public.approvals.project_id
        and public.is_customer_owner(pr.customer_id)
    )
  );
create policy "approvals_insert_staff" on public.approvals
  for insert to authenticated
  with check (
    public.is_admin() or public.has_permission('manage_projects')
    or public.is_project_member(project_id)
  );
create policy "approvals_update" on public.approvals
  for update to authenticated
  using (
    public.is_admin() or public.has_permission('manage_projects')
    or public.is_project_member(project_id)
    or exists (
      select 1 from public.projects pr
      where pr.id = public.approvals.project_id
        and public.is_customer_owner(pr.customer_id)
    )
  )
  with check (
    public.is_admin() or public.has_permission('manage_projects')
    or public.is_project_member(project_id)
    or exists (
      select 1 from public.projects pr
      where pr.id = public.approvals.project_id
        and public.is_customer_owner(pr.customer_id)
    )
  );
create policy "approvals_delete_staff" on public.approvals
  for delete to authenticated
  using (public.is_admin() or public.has_permission('manage_projects'));

create policy "revision_requests_select" on public.revision_requests
  for select to authenticated
  using (
    public.is_project_member(project_id)
    or public.is_admin()
    or public.has_permission('manage_projects')
    or exists (
      select 1 from public.projects pr
      where pr.id = public.revision_requests.project_id
        and public.is_customer_owner(pr.customer_id)
    )
  );
create policy "revision_requests_insert" on public.revision_requests
  for insert to authenticated
  with check (
    requested_by = auth.uid()
    and (
      public.is_project_member(project_id)
      or public.is_admin()
      or exists (
        select 1 from public.projects pr
        where pr.id = public.revision_requests.project_id
          and public.is_customer_owner(pr.customer_id)
      )
    )
  );
create policy "revision_requests_update_staff" on public.revision_requests
  for update to authenticated
  using (public.is_admin() or public.has_permission('manage_projects') or public.is_project_member(project_id))
  with check (public.is_admin() or public.has_permission('manage_projects') or public.is_project_member(project_id));
create policy "revision_requests_delete_staff" on public.revision_requests
  for delete to authenticated
  using (public.is_admin() or public.has_permission('manage_projects'));

-- ---------------------------------------------------------------------------
-- support_tickets / ticket_replies
-- ---------------------------------------------------------------------------
create policy "support_tickets_select_own" on public.support_tickets
  for select to authenticated
  using (public.is_customer_owner(customer_id));
create policy "support_tickets_select_staff" on public.support_tickets
  for select to authenticated
  using (
    public.is_admin()
    or public.has_permission('manage_tickets')
    or assigned_to = auth.uid()
  );
create policy "support_tickets_insert_own" on public.support_tickets
  for insert to authenticated
  with check (public.is_customer_owner(customer_id) or public.is_admin() or public.has_permission('manage_tickets'));
create policy "support_tickets_update" on public.support_tickets
  for update to authenticated
  using (
    public.is_customer_owner(customer_id)
    or public.is_admin()
    or public.has_permission('manage_tickets')
    or assigned_to = auth.uid()
  )
  with check (
    public.is_customer_owner(customer_id)
    or public.is_admin()
    or public.has_permission('manage_tickets')
    or assigned_to = auth.uid()
  );
create policy "support_tickets_delete_staff" on public.support_tickets
  for delete to authenticated
  using (public.is_admin() or public.has_permission('manage_tickets'));

create policy "ticket_replies_select" on public.ticket_replies
  for select to authenticated
  using (
    (
      not is_internal_note
      and exists (
        select 1 from public.support_tickets st
        where st.id = public.ticket_replies.ticket_id
          and public.is_customer_owner(st.customer_id)
      )
    )
    or public.is_admin()
    or public.has_permission('manage_tickets')
    or exists (
      select 1 from public.support_tickets st
      where st.id = public.ticket_replies.ticket_id
        and st.assigned_to = auth.uid()
    )
  );
create policy "ticket_replies_insert" on public.ticket_replies
  for insert to authenticated
  with check (
    author_id = auth.uid()
    and (
      public.is_admin()
      or public.has_permission('manage_tickets')
      or exists (
        select 1 from public.support_tickets st
        where st.id = public.ticket_replies.ticket_id
          and (public.is_customer_owner(st.customer_id) or st.assigned_to = auth.uid())
      )
    )
  );
create policy "ticket_replies_delete_staff" on public.ticket_replies
  for delete to authenticated
  using (author_id = auth.uid() or public.is_admin() or public.has_permission('manage_tickets'));

-- ---------------------------------------------------------------------------
-- invoices / invoice_items / payments
-- ---------------------------------------------------------------------------
create policy "invoices_select_own" on public.invoices
  for select to authenticated
  using (public.is_customer_owner(customer_id));
create policy "invoices_select_staff" on public.invoices
  for select to authenticated
  using (public.is_admin() or public.has_permission('manage_invoices'));
create policy "invoices_write_staff" on public.invoices
  for all to authenticated
  using (public.is_admin() or public.has_permission('manage_invoices'))
  with check (public.is_admin() or public.has_permission('manage_invoices'));

create policy "invoice_items_select" on public.invoice_items
  for select to authenticated
  using (
    exists (
      select 1 from public.invoices inv
      where inv.id = public.invoice_items.invoice_id
        and (public.is_customer_owner(inv.customer_id) or public.is_admin() or public.has_permission('manage_invoices'))
    )
  );
create policy "invoice_items_write_staff" on public.invoice_items
  for all to authenticated
  using (public.is_admin() or public.has_permission('manage_invoices'))
  with check (public.is_admin() or public.has_permission('manage_invoices'));

create policy "payments_select_own" on public.payments
  for select to authenticated
  using (public.is_customer_owner(customer_id));
create policy "payments_select_staff" on public.payments
  for select to authenticated
  using (public.is_admin() or public.has_permission('manage_payments'));
create policy "payments_write_staff" on public.payments
  for all to authenticated
  using (public.is_admin() or public.has_permission('manage_payments'))
  with check (public.is_admin() or public.has_permission('manage_payments'));

-- ---------------------------------------------------------------------------
-- notifications — strictly own records (system/admin inserts on behalf of
-- users happen through SECURITY DEFINER functions or the service role, which
-- bypass RLS entirely).
-- ---------------------------------------------------------------------------
create policy "notifications_select_own" on public.notifications
  for select to authenticated
  using (profile_id = auth.uid());
create policy "notifications_update_own" on public.notifications
  for update to authenticated
  using (profile_id = auth.uid())
  with check (profile_id = auth.uid());
create policy "notifications_insert_admin" on public.notifications
  for insert to authenticated
  with check (public.is_admin() or profile_id = auth.uid());
create policy "notifications_delete_own" on public.notifications
  for delete to authenticated
  using (profile_id = auth.uid() or public.is_admin());

-- ---------------------------------------------------------------------------
-- onboarding_forms / onboarding_responses
-- ---------------------------------------------------------------------------
create policy "onboarding_forms_select_authenticated" on public.onboarding_forms
  for select to authenticated
  using (status = 'active' or public.is_admin() or public.has_permission('manage_projects'));
create policy "onboarding_forms_write_staff" on public.onboarding_forms
  for all to authenticated
  using (public.is_admin() or public.has_permission('manage_projects'))
  with check (public.is_admin() or public.has_permission('manage_projects'));

create policy "onboarding_responses_select_own" on public.onboarding_responses
  for select to authenticated
  using (public.is_customer_owner(customer_id));
create policy "onboarding_responses_select_staff" on public.onboarding_responses
  for select to authenticated
  using (public.is_admin() or public.has_permission('manage_projects'));
create policy "onboarding_responses_insert_own" on public.onboarding_responses
  for insert to authenticated
  with check (public.is_customer_owner(customer_id) or public.is_admin());
create policy "onboarding_responses_update_own" on public.onboarding_responses
  for update to authenticated
  using (public.is_customer_owner(customer_id) or public.is_admin() or public.has_permission('manage_projects'))
  with check (public.is_customer_owner(customer_id) or public.is_admin() or public.has_permission('manage_projects'));
create policy "onboarding_responses_delete_staff" on public.onboarding_responses
  for delete to authenticated
  using (public.is_admin() or public.has_permission('manage_projects'));

-- ---------------------------------------------------------------------------
-- portfolio_projects / testimonials / blog_categories / blog_posts / faqs
-- Public marketing content: published/active rows visible to everyone;
-- full management restricted to manage_content permission holders.
-- ---------------------------------------------------------------------------
create policy "portfolio_projects_select_public" on public.portfolio_projects
  for select to anon, authenticated
  using (status = 'published');
create policy "portfolio_projects_select_staff_all" on public.portfolio_projects
  for select to authenticated
  using (public.is_admin() or public.has_permission('manage_content'));
create policy "portfolio_projects_write_staff" on public.portfolio_projects
  for all to authenticated
  using (public.is_admin() or public.has_permission('manage_content'))
  with check (public.is_admin() or public.has_permission('manage_content'));

create policy "testimonials_select_public" on public.testimonials
  for select to anon, authenticated
  using (status = 'active');
create policy "testimonials_select_staff_all" on public.testimonials
  for select to authenticated
  using (public.is_admin() or public.has_permission('manage_content'));
create policy "testimonials_write_staff" on public.testimonials
  for all to authenticated
  using (public.is_admin() or public.has_permission('manage_content'))
  with check (public.is_admin() or public.has_permission('manage_content'));

create policy "blog_categories_select_public" on public.blog_categories
  for select to anon, authenticated
  using (true);
create policy "blog_categories_write_staff" on public.blog_categories
  for all to authenticated
  using (public.is_admin() or public.has_permission('manage_content'))
  with check (public.is_admin() or public.has_permission('manage_content'));

create policy "blog_posts_select_public" on public.blog_posts
  for select to anon, authenticated
  using (status = 'published');
create policy "blog_posts_select_staff_all" on public.blog_posts
  for select to authenticated
  using (public.is_admin() or public.has_permission('manage_content'));
create policy "blog_posts_write_staff" on public.blog_posts
  for all to authenticated
  using (public.is_admin() or public.has_permission('manage_content'))
  with check (public.is_admin() or public.has_permission('manage_content'));

create policy "faqs_select_public" on public.faqs
  for select to anon, authenticated
  using (status = 'active');
create policy "faqs_select_staff_all" on public.faqs
  for select to authenticated
  using (public.is_admin() or public.has_permission('manage_content'));
create policy "faqs_write_staff" on public.faqs
  for all to authenticated
  using (public.is_admin() or public.has_permission('manage_content'))
  with check (public.is_admin() or public.has_permission('manage_content'));

-- ---------------------------------------------------------------------------
-- site_settings — publicly readable config, admin-only writes
-- ---------------------------------------------------------------------------
create policy "site_settings_select_public" on public.site_settings
  for select to anon, authenticated
  using (true);
create policy "site_settings_write_staff" on public.site_settings
  for all to authenticated
  using (public.is_admin() or public.has_permission('manage_settings'))
  with check (public.is_admin() or public.has_permission('manage_settings'));

-- ---------------------------------------------------------------------------
-- audit_logs — admins / view_audit_logs only; inserts reserved for staff and
-- SECURITY DEFINER logging functions (which bypass RLS as the table owner).
-- ---------------------------------------------------------------------------
create policy "audit_logs_select_staff" on public.audit_logs
  for select to authenticated
  using (public.is_admin() or public.has_permission('view_audit_logs'));
create policy "audit_logs_insert_staff" on public.audit_logs
  for insert to authenticated
  with check (public.is_admin() or public.has_permission('view_audit_logs') or profile_id = auth.uid());


-- ============================================================================
-- SECTION 21: SEED DATA — roles, permissions, role_permissions
-- ============================================================================

insert into public.roles (name, slug, description, is_system) values
  ('Customer',         'customer',         'Client / paying customer account.', true),
  ('Employee',         'employee',         'Generic staff role for delivery specialists (developers, designers, marketing, support, finance, etc).', true),
  ('Project Manager',  'project_manager',  'Manages client projects, timelines, and delivery.', true),
  ('Administrator',    'administrator',    'Full administrative access to the platform.', true),
  ('Owner',            'owner',            'Business owner with unrestricted access.', true)
on conflict (slug) do nothing;

insert into public.permissions (name, description) values
  ('view_dashboard',     'View the internal dashboard and high-level metrics.'),
  ('manage_users',       'Create, edit, and deactivate staff/user accounts and roles.'),
  ('manage_customers',   'View and manage customer accounts and leads.'),
  ('manage_services',    'Manage the services catalog.'),
  ('manage_plans',       'Manage service plans and plan features.'),
  ('manage_subscriptions','Manage customer subscriptions and add-ons.'),
  ('manage_projects',    'Manage projects, milestones, and project membership.'),
  ('manage_tasks',       'Manage tasks and task comments within projects.'),
  ('manage_files',       'Upload, replace, and delete project files/deliverables.'),
  ('manage_messages',    'Moderate and manage project messages.'),
  ('manage_tickets',     'View and respond to customer support tickets.'),
  ('manage_invoices',    'Create and manage invoices and invoice line items.'),
  ('manage_payments',    'Record and manage payments.'),
  ('manage_content',     'Manage public marketing content (portfolio, testimonials, blog, FAQs).'),
  ('manage_settings',    'Manage global site settings.'),
  ('view_reports',       'View analytics and business reports.'),
  ('view_audit_logs',    'View the platform audit log.')
on conflict (name) do nothing;

-- Map permissions to roles.
do $$
declare
  v_role_id uuid;
begin
  -- customer: only their own dashboard
  select id into v_role_id from public.roles where slug = 'customer';
  insert into public.role_permissions (role_id, permission_id)
  select v_role_id, id from public.permissions where name in ('view_dashboard')
  on conflict do nothing;

  -- employee (developer, designer, marketing specialist, social media manager,
  -- seo specialist, support, finance) — broad day-to-day operational access
  select id into v_role_id from public.roles where slug = 'employee';
  insert into public.role_permissions (role_id, permission_id)
  select v_role_id, id from public.permissions where name in (
    'view_dashboard', 'manage_tasks', 'manage_files', 'manage_messages',
    'manage_tickets', 'manage_content', 'manage_invoices', 'manage_payments',
    'view_reports'
  )
  on conflict do nothing;

  -- project_manager
  select id into v_role_id from public.roles where slug = 'project_manager';
  insert into public.role_permissions (role_id, permission_id)
  select v_role_id, id from public.permissions where name in (
    'view_dashboard', 'manage_customers', 'manage_projects', 'manage_tasks',
    'manage_files', 'manage_messages', 'manage_tickets', 'view_reports'
  )
  on conflict do nothing;

  -- administrator — everything
  select id into v_role_id from public.roles where slug = 'administrator';
  insert into public.role_permissions (role_id, permission_id)
  select v_role_id, id from public.permissions
  on conflict do nothing;

  -- owner — everything
  select id into v_role_id from public.roles where slug = 'owner';
  insert into public.role_permissions (role_id, permission_id)
  select v_role_id, id from public.permissions
  on conflict do nothing;
end;
$$;


-- ============================================================================
-- SECTION 22: SEED DATA — site_settings
-- ============================================================================

insert into public.site_settings (key, value, description) values
  ('site_name',           '"Apex Technology"'::jsonb,                                    'Public-facing brand/site name.'),
  ('site_tagline',        '"Digital solutions built to grow your business."'::jsonb,      'Short marketing tagline.'),
  ('contact_email',       '"hello@apextechnology.ph"'::jsonb,                             'Primary public contact email.'),
  ('support_email',       '"support@apextechnology.ph"'::jsonb,                           'Support/helpdesk email.'),
  ('contact_phone',       '"+63 900 000 0000"'::jsonb,                                    'Primary public contact phone number.'),
  ('business_address',    '"Metro Manila, Philippines"'::jsonb,                           'Registered/business address shown publicly.'),
  ('default_currency',    '"PHP"'::jsonb,                                                 'Default currency used across billing.'),
  ('default_timezone',    '"Asia/Manila"'::jsonb,                                         'Default timezone for scheduling and reports.'),
  ('social_facebook',     '"https://facebook.com/apextechnology"'::jsonb,                 'Facebook page URL.'),
  ('social_instagram',    '"https://instagram.com/apextechnology"'::jsonb,                'Instagram profile URL.'),
  ('social_linkedin',     '"https://linkedin.com/company/apextechnology"'::jsonb,         'LinkedIn company page URL.'),
  ('maintenance_mode',    'false'::jsonb,                                                 'When true, the public site shows a maintenance page.'),
  ('seo_default_title',   '"Apex Technology — Websites, Ecommerce & Digital Marketing"'::jsonb, 'Fallback SEO title.'),
  ('seo_default_description', '"Apex Technology builds websites, online stores, and digital marketing systems for growing businesses in the Philippines."'::jsonb, 'Fallback SEO meta description.'),
  ('business_hours',      '{"mon_fri": "9:00 AM - 6:00 PM", "sat": "9:00 AM - 1:00 PM", "sun": "Closed"}'::jsonb, 'Displayed business hours.')
on conflict (key) do nothing;


-- ============================================================================
-- SECTION 23: SEED DATA — services, service_plans, plan_features
-- ============================================================================

do $$
declare
  v_service_web       uuid;
  v_service_social     uuid;
  v_service_seo        uuid;
  v_service_maintenance uuid;

  v_plan_landing       uuid;
  v_plan_business      uuid;
  v_plan_professional  uuid;
  v_plan_ecommerce     uuid;
  v_plan_social        uuid;
  v_plan_seo           uuid;
  v_plan_maintenance   uuid;
begin
  -- Guard so re-running this migration does not create duplicate catalog data.
  if exists (select 1 from public.services where slug = 'website-development') then
    return;
  end if;

  -- ------------------------------------------------------------------------
  -- Services
  -- ------------------------------------------------------------------------
  insert into public.services (name, slug, description, category, sort_order)
  values ('Website Development', 'website-development', 'Custom-built websites, from simple landing pages to full online stores.', 'web', 1)
  returning id into v_service_web;

  insert into public.services (name, slug, description, category, sort_order)
  values ('Social Media Management', 'social-media-management', 'Done-for-you content, scheduling, and community management.', 'marketing', 2)
  returning id into v_service_social;

  insert into public.services (name, slug, description, category, sort_order)
  values ('SEO Services', 'seo-services', 'Search engine optimization to help customers find you organically.', 'marketing', 3)
  returning id into v_service_seo;

  insert into public.services (name, slug, description, category, sort_order)
  values ('Website Maintenance', 'website-maintenance', 'Ongoing updates, backups, security monitoring, and support.', 'support', 4)
  returning id into v_service_maintenance;

  -- ------------------------------------------------------------------------
  -- Service plans (prices in PHP)
  -- ------------------------------------------------------------------------
  insert into public.service_plans (service_id, name, slug, description, price, billing_cycle, is_featured, sort_order)
  values (v_service_web, 'Landing Page', 'landing-page', 'A single, high-converting page perfect for promotions and campaigns.', 1499, 'one_time', false, 1)
  returning id into v_plan_landing;

  insert into public.service_plans (service_id, name, slug, description, price, billing_cycle, is_featured, sort_order)
  values (v_service_web, 'Business Website', 'business-website', 'A professional multi-page website for small to medium businesses.', 2999, 'one_time', true, 2)
  returning id into v_plan_business;

  insert into public.service_plans (service_id, name, slug, description, price, billing_cycle, is_featured, sort_order)
  values (v_service_web, 'Professional Website', 'professional-website', 'A larger, custom-designed website with CMS and advanced features.', 4999, 'one_time', false, 3)
  returning id into v_plan_professional;

  insert into public.service_plans (service_id, name, slug, description, price, billing_cycle, is_featured, sort_order)
  values (v_service_web, 'Ecommerce Website', 'ecommerce-website', 'A full online store with payments, inventory, and order management.', 6999, 'one_time', false, 4)
  returning id into v_plan_ecommerce;

  insert into public.service_plans (service_id, name, slug, description, price, billing_cycle, is_featured, sort_order)
  values (v_service_social, 'Social Media Management', 'social-media-management-plan', 'Monthly content creation, scheduling, and engagement across your channels.', 4999, 'monthly', true, 1)
  returning id into v_plan_social;

  insert into public.service_plans (service_id, name, slug, description, price, billing_cycle, is_featured, sort_order)
  values (v_service_seo, 'SEO Optimization', 'seo-optimization', 'Monthly SEO management to improve search rankings and organic traffic.', 3999, 'monthly', false, 1)
  returning id into v_plan_seo;

  insert into public.service_plans (service_id, name, slug, description, price, billing_cycle, is_featured, sort_order)
  values (v_service_maintenance, 'Maintenance & Support', 'maintenance-support', 'Monthly backups, updates, security monitoring, and minor changes.', 999, 'monthly', false, 1)
  returning id into v_plan_maintenance;

  -- ------------------------------------------------------------------------
  -- Plan features
  -- ------------------------------------------------------------------------
  insert into public.plan_features (plan_id, feature_text, sort_order) values
    (v_plan_landing, '1 responsive page', 1),
    (v_plan_landing, 'Mobile-friendly design', 2),
    (v_plan_landing, 'Contact form', 3),
    (v_plan_landing, 'Basic on-page SEO setup', 4),
    (v_plan_landing, '1 round of revisions', 5),
    (v_plan_landing, '3-5 business days delivery', 6);

  insert into public.plan_features (plan_id, feature_text, sort_order) values
    (v_plan_business, 'Up to 5 pages', 1),
    (v_plan_business, 'Responsive, mobile-first design', 2),
    (v_plan_business, 'Contact form & Google Maps integration', 3),
    (v_plan_business, 'Basic on-page SEO setup', 4),
    (v_plan_business, '2 rounds of revisions', 5),
    (v_plan_business, '7-10 business days delivery', 6);

  insert into public.plan_features (plan_id, feature_text, sort_order) values
    (v_plan_professional, 'Up to 10 pages', 1),
    (v_plan_professional, 'Custom, brand-specific design', 2),
    (v_plan_professional, 'Content management system (CMS)', 3),
    (v_plan_professional, 'Advanced on-page SEO setup', 4),
    (v_plan_professional, 'Priority support', 5),
    (v_plan_professional, '3 rounds of revisions', 6),
    (v_plan_professional, '10-14 business days delivery', 7);

  insert into public.plan_features (plan_id, feature_text, sort_order) values
    (v_plan_ecommerce, 'Unlimited product listings', 1),
    (v_plan_ecommerce, 'Payment gateway integration', 2),
    (v_plan_ecommerce, 'Shopping cart & secure checkout', 3),
    (v_plan_ecommerce, 'Inventory & order management', 4),
    (v_plan_ecommerce, 'SEO optimization for product pages', 5),
    (v_plan_ecommerce, '4 rounds of revisions', 6),
    (v_plan_ecommerce, '14-21 business days delivery', 7);

  insert into public.plan_features (plan_id, feature_text, sort_order) values
    (v_plan_social, 'Up to 3 platforms managed', 1),
    (v_plan_social, '12 posts per month', 2),
    (v_plan_social, 'Custom content calendar', 3),
    (v_plan_social, 'Community engagement & replies', 4),
    (v_plan_social, 'Monthly performance report', 5);

  insert into public.plan_features (plan_id, feature_text, sort_order) values
    (v_plan_seo, 'Keyword research & strategy', 1),
    (v_plan_seo, 'On-page SEO optimization', 2),
    (v_plan_seo, 'Technical SEO audit', 3),
    (v_plan_seo, 'Link building strategy', 4),
    (v_plan_seo, 'Monthly ranking & traffic report', 5);

  insert into public.plan_features (plan_id, feature_text, sort_order) values
    (v_plan_maintenance, 'Monthly backups', 1),
    (v_plan_maintenance, 'Security monitoring', 2),
    (v_plan_maintenance, 'CMS/plugin updates', 3),
    (v_plan_maintenance, 'Uptime monitoring', 4),
    (v_plan_maintenance, 'Up to 2 hours of support included', 5);
end;
$$;


-- ============================================================================
-- SECTION 24: STORAGE BUCKETS
-- ============================================================================
-- avatars, blog-images, and portfolio-images are public (readable without
-- auth); the rest are private and gated by storage policies below.

insert into storage.buckets (id, name, public)
values
  ('avatars',            'avatars',            true),
  ('customer-assets',    'customer-assets',    false),
  ('project-files',      'project-files',      false),
  ('deliverables',       'deliverables',       false),
  ('ticket-attachments', 'ticket-attachments', false),
  ('blog-images',        'blog-images',        true),
  ('portfolio-images',   'portfolio-images',   true)
on conflict (id) do nothing;


-- ============================================================================
-- SECTION 25: STORAGE POLICIES
-- ============================================================================
-- Convention: object paths are namespaced by an owning id as the first
-- folder segment, e.g. `avatars/{profile_id}/photo.jpg`,
-- `customer-assets/{customer_id}/brief.pdf`,
-- `project-files/{project_id}/wireframe.fig`,
-- `deliverables/{project_id}/final-site.zip`,
-- `ticket-attachments/{ticket_id}/screenshot.png`.
-- storage.foldername(name) returns an array of path segments, so
-- (storage.foldername(name))[1] gives us that owning id as text.

-- ---------------------------------------------------------------------------
-- avatars — public read; owner can manage their own folder
-- ---------------------------------------------------------------------------
create policy "avatars_select_public" on storage.objects
  for select to anon, authenticated
  using (bucket_id = 'avatars');

create policy "avatars_insert_own" on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "avatars_update_own" on storage.objects
  for update to authenticated
  using (
    bucket_id = 'avatars'
    and ((storage.foldername(name))[1] = auth.uid()::text or public.is_admin())
  )
  with check (
    bucket_id = 'avatars'
    and ((storage.foldername(name))[1] = auth.uid()::text or public.is_admin())
  );

create policy "avatars_delete_own" on storage.objects
  for delete to authenticated
  using (
    bucket_id = 'avatars'
    and ((storage.foldername(name))[1] = auth.uid()::text or public.is_admin())
  );

-- ---------------------------------------------------------------------------
-- customer-assets — private, folder = customer_id
-- ---------------------------------------------------------------------------
create policy "customer_assets_select" on storage.objects
  for select to authenticated
  using (
    bucket_id = 'customer-assets'
    and (
      public.is_admin()
      or public.has_permission('manage_customers')
      or public.is_customer_owner(((storage.foldername(name))[1])::uuid)
    )
  );

create policy "customer_assets_insert" on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'customer-assets'
    and (
      public.is_admin()
      or public.has_permission('manage_customers')
      or public.is_customer_owner(((storage.foldername(name))[1])::uuid)
    )
  );

create policy "customer_assets_update" on storage.objects
  for update to authenticated
  using (
    bucket_id = 'customer-assets'
    and (public.is_admin() or public.has_permission('manage_customers') or public.is_customer_owner(((storage.foldername(name))[1])::uuid))
  )
  with check (
    bucket_id = 'customer-assets'
    and (public.is_admin() or public.has_permission('manage_customers') or public.is_customer_owner(((storage.foldername(name))[1])::uuid))
  );

create policy "customer_assets_delete" on storage.objects
  for delete to authenticated
  using (
    bucket_id = 'customer-assets'
    and (public.is_admin() or public.has_permission('manage_customers') or public.is_customer_owner(((storage.foldername(name))[1])::uuid))
  );

-- ---------------------------------------------------------------------------
-- project-files & deliverables — private, folder = project_id
-- ---------------------------------------------------------------------------
create policy "project_files_select" on storage.objects
  for select to authenticated
  using (
    bucket_id in ('project-files', 'deliverables')
    and (
      public.is_admin()
      or public.has_permission('manage_files')
      or public.is_project_member(((storage.foldername(name))[1])::uuid)
      or exists (
        select 1 from public.projects pr
        where pr.id = ((storage.foldername(name))[1])::uuid
          and public.is_customer_owner(pr.customer_id)
      )
    )
  );

create policy "project_files_insert" on storage.objects
  for insert to authenticated
  with check (
    bucket_id in ('project-files', 'deliverables')
    and (
      public.is_admin()
      or public.has_permission('manage_files')
      or public.is_project_member(((storage.foldername(name))[1])::uuid)
    )
  );

create policy "project_files_update" on storage.objects
  for update to authenticated
  using (
    bucket_id in ('project-files', 'deliverables')
    and (public.is_admin() or public.has_permission('manage_files') or public.is_project_member(((storage.foldername(name))[1])::uuid))
  )
  with check (
    bucket_id in ('project-files', 'deliverables')
    and (public.is_admin() or public.has_permission('manage_files') or public.is_project_member(((storage.foldername(name))[1])::uuid))
  );

create policy "project_files_delete" on storage.objects
  for delete to authenticated
  using (
    bucket_id in ('project-files', 'deliverables')
    and (public.is_admin() or public.has_permission('manage_files') or public.is_project_member(((storage.foldername(name))[1])::uuid))
  );

-- ---------------------------------------------------------------------------
-- ticket-attachments — private, folder = ticket_id
-- ---------------------------------------------------------------------------
create policy "ticket_attachments_select" on storage.objects
  for select to authenticated
  using (
    bucket_id = 'ticket-attachments'
    and (
      public.is_admin()
      or public.has_permission('manage_tickets')
      or exists (
        select 1 from public.support_tickets st
        where st.id = ((storage.foldername(name))[1])::uuid
          and (public.is_customer_owner(st.customer_id) or st.assigned_to = auth.uid())
      )
    )
  );

create policy "ticket_attachments_insert" on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'ticket-attachments'
    and (
      public.is_admin()
      or public.has_permission('manage_tickets')
      or exists (
        select 1 from public.support_tickets st
        where st.id = ((storage.foldername(name))[1])::uuid
          and (public.is_customer_owner(st.customer_id) or st.assigned_to = auth.uid())
      )
    )
  );

create policy "ticket_attachments_delete" on storage.objects
  for delete to authenticated
  using (
    bucket_id = 'ticket-attachments'
    and (public.is_admin() or public.has_permission('manage_tickets'))
  );

-- ---------------------------------------------------------------------------
-- blog-images & portfolio-images — public read, staff-only write
-- ---------------------------------------------------------------------------
create policy "content_images_select_public" on storage.objects
  for select to anon, authenticated
  using (bucket_id in ('blog-images', 'portfolio-images'));

create policy "content_images_insert_staff" on storage.objects
  for insert to authenticated
  with check (
    bucket_id in ('blog-images', 'portfolio-images')
    and (public.is_admin() or public.has_permission('manage_content'))
  );

create policy "content_images_update_staff" on storage.objects
  for update to authenticated
  using (
    bucket_id in ('blog-images', 'portfolio-images')
    and (public.is_admin() or public.has_permission('manage_content'))
  )
  with check (
    bucket_id in ('blog-images', 'portfolio-images')
    and (public.is_admin() or public.has_permission('manage_content'))
  );

create policy "content_images_delete_staff" on storage.objects
  for delete to authenticated
  using (
    bucket_id in ('blog-images', 'portfolio-images')
    and (public.is_admin() or public.has_permission('manage_content'))
  );


-- ============================================================================
-- END OF MIGRATION 001_initial_schema.sql
-- ============================================================================
