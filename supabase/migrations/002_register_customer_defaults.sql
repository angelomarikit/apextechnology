-- Ensure public registration always provisions a customer account.
-- Staff / admin / owner roles are assigned manually via SQL or admin tools.

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_customer_role_id uuid;
  v_display_name     text;
  v_company_name     text;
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

  v_company_name := coalesce(
    new.raw_user_meta_data->>'company_name',
    new.raw_user_meta_data->>'business_name'
  );

  insert into public.profiles (
    id,
    account_type,
    role_id,
    first_name,
    last_name,
    display_name,
    email,
    company_name
  )
  values (
    new.id,
    'customer',
    v_customer_role_id,
    coalesce(new.raw_user_meta_data->>'first_name', v_display_name),
    new.raw_user_meta_data->>'last_name',
    v_display_name,
    new.email,
    v_company_name
  )
  on conflict (id) do update
    set
      account_type = 'customer',
      role_id = coalesce(public.profiles.role_id, excluded.role_id),
      display_name = coalesce(public.profiles.display_name, excluded.display_name),
      company_name = coalesce(public.profiles.company_name, excluded.company_name);

  insert into public.customers (profile_id, company_name, billing_email)
  values (
    new.id,
    v_company_name,
    new.email
  )
  on conflict (profile_id) do nothing;

  return new;
end;
$$;

comment on function public.handle_new_user() is
  'Always provisions a customer profile + customers row. Elevate staff roles manually.';
