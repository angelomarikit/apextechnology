-- Store computed service configuration quotes on customer requests

alter table public.service_requests
  add column if not exists quote_json jsonb not null default '{}'::jsonb;

comment on column public.service_requests.quote_json is
  'Selected configurator options and computed total used for PayMongo checkout.';
