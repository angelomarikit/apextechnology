-- PayMongo checkout + saved payment methods for the customer portal.

alter table public.customers
  add column if not exists paymongo_customer_id text;

create index if not exists idx_customers_paymongo_customer_id
  on public.customers(paymongo_customer_id);

do $$
begin
  if not exists (select 1 from pg_type where typname = 'checkout_status_enum') then
    create type public.checkout_status_enum as enum (
      'pending',
      'paid',
      'failed',
      'expired',
      'cancelled'
    );
  end if;
end
$$;

alter table public.service_requests
  add column if not exists payment_status text not null default 'unpaid',
  add column if not exists amount_centavos integer,
  add column if not exists currency text not null default 'PHP',
  add column if not exists checkout_session_id text,
  add column if not exists paid_at timestamptz;

create index if not exists idx_service_requests_checkout_session_id
  on public.service_requests(checkout_session_id);

create table if not exists public.payment_checkouts (
  id                  uuid primary key default gen_random_uuid(),
  customer_id         uuid not null references public.customers(id) on delete cascade,
  service_request_id  uuid references public.service_requests(id) on delete set null,
  invoice_id          uuid references public.invoices(id) on delete set null,
  checkout_session_id text not null unique,
  reference_number    text not null,
  amount_centavos     integer not null check (amount_centavos >= 0),
  currency            text not null default 'PHP',
  status              public.checkout_status_enum not null default 'pending',
  checkout_url        text,
  description         text,
  metadata            jsonb not null default '{}'::jsonb,
  paid_at             timestamptz,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

comment on table public.payment_checkouts is
  'PayMongo hosted checkout sessions linked to requests or invoices.';

create index if not exists idx_payment_checkouts_customer_id
  on public.payment_checkouts(customer_id);
create index if not exists idx_payment_checkouts_status
  on public.payment_checkouts(status);
create index if not exists idx_payment_checkouts_reference
  on public.payment_checkouts(reference_number);

drop trigger if exists set_payment_checkouts_updated_at on public.payment_checkouts;
create trigger set_payment_checkouts_updated_at
  before update on public.payment_checkouts
  for each row
  execute function public.set_updated_at();

create table if not exists public.customer_payment_methods (
  id                         uuid primary key default gen_random_uuid(),
  customer_id                uuid not null references public.customers(id) on delete cascade,
  paymongo_customer_id       text not null,
  paymongo_payment_method_id text not null,
  type                       text not null default 'card',
  brand                      text,
  last4                      text,
  exp_month                  integer,
  exp_year                   integer,
  is_default                 boolean not null default false,
  status                     text not null default 'active',
  created_at                 timestamptz not null default now(),
  updated_at                 timestamptz not null default now(),
  unique (customer_id, paymongo_payment_method_id)
);

comment on table public.customer_payment_methods is
  'Vaulted PayMongo payment methods shown in customer settings.';

create index if not exists idx_customer_payment_methods_customer_id
  on public.customer_payment_methods(customer_id);

drop trigger if exists set_customer_payment_methods_updated_at on public.customer_payment_methods;
create trigger set_customer_payment_methods_updated_at
  before update on public.customer_payment_methods
  for each row
  execute function public.set_updated_at();

alter table public.payment_checkouts enable row level security;
alter table public.customer_payment_methods enable row level security;

drop policy if exists "payment_checkouts_select_own" on public.payment_checkouts;
create policy "payment_checkouts_select_own" on public.payment_checkouts
  for select to authenticated
  using (public.is_customer_owner(customer_id));

drop policy if exists "payment_checkouts_select_staff" on public.payment_checkouts;
create policy "payment_checkouts_select_staff" on public.payment_checkouts
  for select to authenticated
  using (public.is_staff());

drop policy if exists "customer_payment_methods_select_own" on public.customer_payment_methods;
create policy "customer_payment_methods_select_own" on public.customer_payment_methods
  for select to authenticated
  using (public.is_customer_owner(customer_id));

drop policy if exists "customer_payment_methods_select_staff" on public.customer_payment_methods;
create policy "customer_payment_methods_select_staff" on public.customer_payment_methods
  for select to authenticated
  using (public.is_staff());

drop policy if exists "customer_payment_methods_delete_own" on public.customer_payment_methods;
create policy "customer_payment_methods_delete_own" on public.customer_payment_methods
  for delete to authenticated
  using (public.is_customer_owner(customer_id));
