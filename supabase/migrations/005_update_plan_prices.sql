-- Update seeded plan prices to match public pricing (Aug 2026).
-- Landing Page 1,999 · Ecommerce 7,999 · SEO 4,499
-- Website Maintenance / Custom Development → custom (quote-based)

update public.service_plans
set price = 1999,
    billing_cycle = 'monthly',
    updated_at = now()
where slug = 'landing-page';

update public.service_plans
set price = 7999,
    billing_cycle = 'monthly',
    updated_at = now()
where slug = 'ecommerce-website';

update public.service_plans
set price = 4499,
    billing_cycle = 'monthly',
    updated_at = now()
where slug = 'seo-optimization';

update public.service_plans
set price = 0,
    description = 'Custom pricing for backups, updates, security monitoring, and minor changes — depends on request.',
    updated_at = now()
where slug = 'maintenance-support';

insert into public.service_plans (
  service_id,
  name,
  slug,
  description,
  price,
  billing_cycle,
  is_featured,
  sort_order
)
select
  s.id,
  'Custom Development',
  'custom-development',
  'Custom features, integrations, and application work. Pricing depends on request.',
  0,
  'one_time',
  false,
  99
from public.services s
where s.slug = 'website-development'
  and not exists (
    select 1 from public.service_plans p where p.slug = 'custom-development'
  )
limit 1;
