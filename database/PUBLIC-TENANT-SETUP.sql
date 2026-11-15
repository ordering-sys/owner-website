-- Optional per-restaurant public profile and private Wi-Fi settings.
-- First apply admin-dashboard/database/PLATFORM-SETUP.sql and TENANT-PREPARE.sql.
begin;
do $$
begin
  if to_regclass('public.platform_restaurants') is null then
    raise exception 'Platform restaurant table is missing'
      using hint = 'Apply admin-dashboard/database/PLATFORM-SETUP.sql and TENANT-PREPARE.sql in this Supabase project before PUBLIC-TENANT-SETUP.sql.';
  end if;
end $$;
alter table public.platform_restaurants add column if not exists public_description text;
alter table public.platform_restaurants add column if not exists public_about_quote text;
alter table public.platform_restaurants add column if not exists public_address text;
alter table public.platform_restaurants add column if not exists public_phone text;
alter table public.platform_restaurants add column if not exists public_email text;
alter table public.platform_restaurants add column if not exists public_hours text;
alter table public.platform_restaurants add column if not exists public_accent_color text;
alter table public.platform_restaurants add column if not exists public_glass_color text;
alter table public.platform_restaurants add column if not exists guest_wifi_ssid text;
alter table public.platform_restaurants add column if not exists guest_wifi_password text;
alter table public.platform_restaurants add column if not exists telegram_chat_id text;
alter table public.platform_restaurants enable row level security;
revoke all on public.platform_restaurants from public, anon, authenticated;
grant all on public.platform_restaurants to service_role;
commit;
