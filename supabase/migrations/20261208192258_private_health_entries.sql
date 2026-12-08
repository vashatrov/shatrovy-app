create table public.private_health_entries (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  kind text not null check (kind in ('weight','sleep','run','food')),
  entry_day date not null,
  fields jsonb not null
    check (jsonb_typeof(fields) = 'object' and octet_length(fields::text) <= 32768),
  source_id uuid,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  revision integer not null default 0,
  unique (owner_id, source_id)
);
create index private_health_entries_owner_day
  on public.private_health_entries(owner_id, entry_day desc, created_at desc, id desc);

alter table public.private_health_entries enable row level security;
revoke all on public.private_health_entries from public, anon, authenticated;
grant select on public.private_health_entries to authenticated;
grant insert (id,kind,entry_day,fields), update (entry_day,fields)
  on public.private_health_entries to authenticated;
grant select,insert,update on public.private_health_entries to service_role;

create policy "Journal owner can read" on public.private_health_entries
  for select to authenticated using (
    owner_id = (select auth.uid())
    and exists (select 1 from public.private_dashboards d where d.owner_id = (select auth.uid()))
  );
create policy "Journal owner can insert" on public.private_health_entries
  for insert to authenticated with check (
    owner_id = (select auth.uid())
    and exists (select 1 from public.private_dashboards d where d.owner_id = (select auth.uid()))
  );
create policy "Journal owner can update" on public.private_health_entries
  for update to authenticated using (
    owner_id = (select auth.uid())
    and exists (select 1 from public.private_dashboards d where d.owner_id = (select auth.uid()))
  ) with check (
    owner_id = (select auth.uid())
    and exists (select 1 from public.private_dashboards d where d.owner_id = (select auth.uid()))
  );

create function public.bump_private_health_revision()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.revision := old.revision + 1;
  new.updated_at := pg_catalog.now();
  return new;
end;
$$;
revoke all on function public.bump_private_health_revision() from public,anon,authenticated;
create trigger bump_private_health_revision
  before update on public.private_health_entries
  for each row execute function public.bump_private_health_revision();
