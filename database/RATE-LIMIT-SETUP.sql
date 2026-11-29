-- Shared rate-limit counters for the owner public website.
-- Serverless hosts (Vercel) run many short-lived instances, so in-memory counters
-- are not shared. Each call counts every rule atomically in one round trip.
-- Keys are SHA-256 hashes made by the app, so no client IPs are stored.
begin;

create table if not exists public.guest_rate_limits (
  key text primary key,
  count integer not null,
  reset_at timestamptz not null
);
create index if not exists guest_rate_limits_reset_at_idx on public.guest_rate_limits (reset_at);

alter table public.guest_rate_limits enable row level security;
revoke all on public.guest_rate_limits from public, anon, authenticated;
grant all on public.guest_rate_limits to service_role;

-- Returns true when every rule still has room. Every rule is counted, so none can be probed alone.
create or replace function public.guest_rate_limit_allow(p_keys text[], p_limits integer[], p_window_ms integer[])
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  i integer;
  current_count integer;
  ok boolean := true;
begin
  if coalesce(array_length(p_keys, 1), 0) = 0 or array_length(p_keys, 1) > 10
     or array_length(p_keys, 1) <> array_length(p_limits, 1)
     or array_length(p_keys, 1) <> array_length(p_window_ms, 1) then
    raise exception 'invalid rate-limit rules';
  end if;

  for i in 1 .. array_length(p_keys, 1) loop
    insert into public.guest_rate_limits as r (key, count, reset_at)
    values (p_keys[i], 1, now() + make_interval(secs => p_window_ms[i] / 1000.0))
    on conflict (key) do update set
      count = case when r.reset_at <= now() then 1 else r.count + 1 end,
      reset_at = case when r.reset_at <= now() then excluded.reset_at else r.reset_at end
    returning r.count into current_count;
    if current_count > p_limits[i] then ok := false; end if;
  end loop;

  -- Occasional cleanup keeps the table small without a scheduled job.
  if random() < 0.01 then
    delete from public.guest_rate_limits where reset_at < now() - interval '1 minute';
  end if;

  return ok;
end $$;

revoke all on function public.guest_rate_limit_allow(text[], integer[], integer[]) from public, anon, authenticated;
grant execute on function public.guest_rate_limit_allow(text[], integer[], integer[]) to service_role;

commit;
