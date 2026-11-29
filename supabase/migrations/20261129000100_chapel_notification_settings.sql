create table if not exists public.chapel_notification_settings (
  id integer primary key check (id = 1),
  email text not null,
  updated_at timestamptz not null default now(),
  constraint chapel_notification_email_valid check (position('@' in email) > 1)
);
alter table public.chapel_notification_settings enable row level security;
revoke all on public.chapel_notification_settings from anon, authenticated;
