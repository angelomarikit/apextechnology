-- Customer service / task requests for the simplified customer portal.
-- Staff (employee, project_manager, admin, owner) manage these in the admin portal.

do $$
begin
  if not exists (select 1 from pg_type where typname = 'service_request_type_enum') then
    create type public.service_request_type_enum as enum (
      'new_service',
      'task',
      'change',
      'support_related',
      'other'
    );
  end if;

  if not exists (select 1 from pg_type where typname = 'service_request_status_enum') then
    create type public.service_request_status_enum as enum (
      'submitted',
      'in_review',
      'accepted',
      'in_progress',
      'completed',
      'cancelled'
    );
  end if;
end
$$;

create sequence if not exists public.service_request_number_seq start with 1;

create or replace function public.generate_service_request_number()
returns text
language plpgsql
as $$
declare
  v_next bigint;
begin
  v_next := nextval('public.service_request_number_seq');
  return 'REQ-' || to_char(now(), 'YYYY') || '-' || lpad(v_next::text, 6, '0');
end;
$$;

create table if not exists public.service_requests (
  id              uuid primary key default gen_random_uuid(),
  request_number  text not null unique default public.generate_service_request_number(),
  customer_id     uuid not null references public.customers(id) on delete cascade,
  subscription_id uuid references public.subscriptions(id) on delete set null,
  service_name    text,
  request_type    public.service_request_type_enum not null default 'task',
  title           text not null,
  description     text not null,
  priority        public.ticket_priority_enum not null default 'medium',
  status          public.service_request_status_enum not null default 'submitted',
  assigned_to     uuid references public.profiles(id) on delete set null,
  staff_notes     text,
  resolved_at     timestamptz,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

comment on table public.service_requests is
  'Customer-submitted service and task requests handled by staff / managers.';

create index if not exists idx_service_requests_customer_id
  on public.service_requests(customer_id);
create index if not exists idx_service_requests_status
  on public.service_requests(status);
create index if not exists idx_service_requests_assigned_to
  on public.service_requests(assigned_to);
create index if not exists idx_service_requests_created_at
  on public.service_requests(created_at desc);

drop trigger if exists set_service_requests_updated_at on public.service_requests;
create trigger set_service_requests_updated_at
  before update on public.service_requests
  for each row
  execute function public.set_updated_at();

create or replace function public.is_staff()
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
      and r.slug in ('employee', 'project_manager', 'administrator', 'owner')
  );
$$;

comment on function public.is_staff() is
  'True if the current user is employee, project_manager, administrator, or owner.';

alter table public.service_requests enable row level security;

drop policy if exists "service_requests_select_own" on public.service_requests;
create policy "service_requests_select_own" on public.service_requests
  for select to authenticated
  using (public.is_customer_owner(customer_id));

drop policy if exists "service_requests_select_staff" on public.service_requests;
create policy "service_requests_select_staff" on public.service_requests
  for select to authenticated
  using (public.is_staff());

drop policy if exists "service_requests_insert_own" on public.service_requests;
create policy "service_requests_insert_own" on public.service_requests
  for insert to authenticated
  with check (public.is_customer_owner(customer_id));

drop policy if exists "service_requests_update_own_cancel" on public.service_requests;
create policy "service_requests_update_own_cancel" on public.service_requests
  for update to authenticated
  using (
    public.is_customer_owner(customer_id)
    and status in ('submitted', 'in_review')
  )
  with check (
    public.is_customer_owner(customer_id)
    and status in ('submitted', 'in_review', 'cancelled')
  );

drop policy if exists "service_requests_update_staff" on public.service_requests;
create policy "service_requests_update_staff" on public.service_requests
  for update to authenticated
  using (public.is_staff())
  with check (public.is_staff());

drop policy if exists "service_requests_delete_staff" on public.service_requests;
create policy "service_requests_delete_staff" on public.service_requests
  for delete to authenticated
  using (public.is_admin());
