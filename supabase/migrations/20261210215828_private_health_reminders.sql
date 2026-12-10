-- Private delivery settings. Nothing is scheduled until a device explicitly subscribes.
create table public.private_health_reminder_settings (
  owner_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  sleep_enabled boolean not null default true,
  sleep_time time(0) not null default '13:00' check (sleep_time < '24:00' and extract(second from sleep_time) = 0),
  weight_enabled boolean not null default true,
  weight_time time(0) not null default '13:00' check (weight_time < '24:00' and extract(second from weight_time) = 0),
  subscription jsonb check (subscription is null or
    (jsonb_typeof(subscription) = 'object' and octet_length(subscription::text) < 4096 and
     coalesce(subscription->>'endpoint','') ~ '^https://([a-z0-9-]+[.])*push[.]apple[.]com/' and
     coalesce(subscription#>>'{keys,p256dh}','') ~ '^[A-Za-z0-9_-]{87}$' and
     coalesce(subscription#>>'{keys,auth}','') ~ '^[A-Za-z0-9_-]{22}$')),
  subscribed_at timestamptz not null default now()
);
create unique index private_health_reminder_endpoint on public.private_health_reminder_settings((subscription->>'endpoint')) where subscription is not null;
create table public.private_food_reminders (
  owner_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  meal_id uuid not null references public.private_health_entries(id) on delete cascade,
  due_at timestamptz not null
);
create index private_food_reminders_due on public.private_food_reminders(due_at);
create table public.private_reminder_dispatches (
  owner_id uuid not null references auth.users(id) on delete cascade,
  kind text not null check (kind in ('sleep','weight')),
  entry_day date not null,
  primary key (owner_id, kind, entry_day)
);
alter table public.private_health_reminder_settings enable row level security;
alter table public.private_food_reminders enable row level security;
alter table public.private_reminder_dispatches enable row level security;
revoke all on public.private_health_reminder_settings,public.private_food_reminders,public.private_reminder_dispatches from public,anon,authenticated;
grant select on public.private_health_reminder_settings to authenticated;
grant insert (sleep_enabled,sleep_time,weight_enabled,weight_time,subscription,subscribed_at),
  update (sleep_enabled,sleep_time,weight_enabled,weight_time,subscription,subscribed_at)
  on public.private_health_reminder_settings to authenticated;
grant select,delete on public.private_food_reminders to authenticated;
grant insert (meal_id,due_at),update (meal_id,due_at) on public.private_food_reminders to authenticated;
grant select,update on public.private_health_reminder_settings to service_role;
grant select,delete on public.private_food_reminders to service_role;
grant select,insert,delete on public.private_reminder_dispatches to service_role;
create policy "Journal owner manages own settings" on public.private_health_reminder_settings
  for all to authenticated
  using (owner_id = (select auth.uid()) and exists(select from public.private_dashboards d where d.owner_id = (select auth.uid())))
  with check (owner_id = (select auth.uid()) and exists(select from public.private_dashboards d where d.owner_id = (select auth.uid())));
create policy "Journal owner manages own food reminder" on public.private_food_reminders
  for all to authenticated
  using (owner_id = (select auth.uid()) and exists(select from public.private_dashboards d where d.owner_id = (select auth.uid())))
  with check (owner_id = (select auth.uid()) and exists(
    select from public.private_health_entries h
    where h.id = meal_id and h.owner_id = (select auth.uid()) and h.kind = 'food'
      and case when h.fields->>'time' ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'
        then due_at = ((h.entry_day + (h.fields->>'time')::time) at time zone 'Europe/Moscow') + interval '4 hours'
        else false end
  ));
create function public.schedule_private_food_reminder(p_meal uuid)
returns public.private_food_reminders language plpgsql security invoker set search_path = '' as $$
declare
  meal_at timestamptz;
  result public.private_food_reminders;
begin
  if not exists(select from public.private_health_reminder_settings
    where owner_id = (select auth.uid()) and subscription is not null) then
    raise exception 'notifications_disabled';
  end if;
  select (h.entry_day + (h.fields->>'time')::time) at time zone 'Europe/Moscow' into meal_at
    from public.private_health_entries h where id = p_meal and owner_id = (select auth.uid())
      and kind = 'food' and fields->>'time' ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$';
  if meal_at is null or meal_at > now() or meal_at + interval '4 hours' <= now() then
    raise exception 'not_current_meal';
  end if;
  if exists(select from public.private_health_entries h where h.owner_id = (select auth.uid())
    and h.kind = 'food' and case when h.fields->>'time' ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$' then
      ((h.entry_day + (h.fields->>'time')::time) at time zone 'Europe/Moscow') between meal_at + interval '1 second' and now()
    else false end) then raise exception 'not_latest_meal'; end if;
  insert into public.private_food_reminders(meal_id,due_at) values(p_meal,meal_at + interval '4 hours')
  on conflict(owner_id) do update set meal_id=excluded.meal_id,due_at=excluded.due_at
  returning * into result;
  return result;
end;
$$;
revoke all on function public.schedule_private_food_reminder(uuid) from public,anon;
grant execute on function public.schedule_private_food_reminder(uuid) to authenticated;
create function public.invalidate_private_food_reminder()
returns trigger language plpgsql security invoker set search_path = '' as $$
declare meal_at timestamptz;
begin
  if new.fields->>'time' ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$' then
    meal_at := (new.entry_day + (new.fields->>'time')::time) at time zone 'Europe/Moscow';
  end if;
  if tg_op = 'UPDATE' then
    if old.entry_day = new.entry_day and old.fields->>'time' is not distinct from new.fields->>'time' then return new; end if;
    delete from public.private_food_reminders r where r.owner_id = new.owner_id and r.meal_id = new.id
      and (meal_at is null or r.due_at is distinct from meal_at + interval '4 hours');
  end if;
  if meal_at <= now() then
    delete from public.private_food_reminders r where r.owner_id = new.owner_id and r.due_at < meal_at + interval '4 hours';
  end if;
  return new;
end;
$$;
revoke all on function public.invalidate_private_food_reminder() from public,anon,authenticated;
create trigger invalidate_food_reminder after insert or update on public.private_health_entries
  for each row when (new.kind = 'food') execute function public.invalidate_private_food_reminder();

-- Returned rows contain only delivery parameters, never health measurements.
-- A reminder is claimed once. Do not retry ambiguous pushes to avoid duplicates.
create function public.claim_private_health_pushes(p_at timestamptz default now())
returns table(kind text, owner_id uuid, subscription jsonb)
language sql security invoker set search_path = '' as $$
  with date_settings as (
    select (p_at at time zone 'Europe/Moscow')::date as d
  ), candidates as (
    select s.owner_id, c.k, dt.d, ((dt.d + c.t) at time zone 'Europe/Moscow') as due
    from public.private_health_reminder_settings s cross join date_settings dt
    cross join lateral (values('sleep',s.sleep_enabled,s.sleep_time),('weight',s.weight_enabled,s.weight_time)) c(k,enabled,t)
    where s.subscription is not null and c.enabled
       and exists(select from public.private_dashboards pd where pd.owner_id = s.owner_id)
       and not exists(select from public.private_health_entries h where h.owner_id = s.owner_id and h.kind = c.k and h.entry_day = dt.d
          and (c.k <> 'weight' or jsonb_typeof(h.fields->'weight') = 'number'))
  ), daily as (
    insert into public.private_reminder_dispatches(owner_id,kind,entry_day)
    select c.owner_id,c.k,c.d from candidates c
    where c.due between p_at - interval '12 minutes' and p_at
    on conflict do nothing returning private_reminder_dispatches.owner_id,private_reminder_dispatches.kind
  ), meals as (
    delete from public.private_food_reminders r using public.private_health_reminder_settings s
    where r.owner_id = s.owner_id and s.subscription is not null
       and r.due_at <= p_at and exists(select from public.private_dashboards pd where pd.owner_id = s.owner_id)
    returning r.owner_id,r.due_at
  ), work as (
    select d.owner_id, d.kind from daily d
    union all
    select m.owner_id,'food' from meals m where m.due_at >= p_at - interval '12 minutes'
  )
  select w.kind,w.owner_id,s.subscription from work w
  join public.private_health_reminder_settings s on s.owner_id=w.owner_id;
$$;
revoke all on function public.claim_private_health_pushes(timestamptz) from public,anon,authenticated;
grant execute on function public.claim_private_health_pushes(timestamptz) to service_role;
