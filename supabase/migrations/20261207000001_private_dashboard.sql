create table public.private_dashboards (
  owner_id uuid primary key references auth.users(id) on delete cascade,
  snapshot jsonb not null default '{}'::jsonb check (jsonb_typeof(snapshot) = 'object'),
  state jsonb not null default '{}'::jsonb check (jsonb_typeof(state) = 'object' and octet_length(state::text) <= 1048576),
  revision integer not null default 0
);

alter table public.private_dashboards enable row level security;
revoke all on public.private_dashboards from public, anon, authenticated;
grant select on public.private_dashboards to authenticated;
grant update (state) on public.private_dashboards to authenticated;
grant select, insert, update on public.private_dashboards to service_role;

create policy "Dashboard owner can read"
  on public.private_dashboards for select to authenticated
  using ((select auth.uid()) = owner_id);
create policy "Dashboard owner can update"
  on public.private_dashboards for update to authenticated
  using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);

create function public.bump_private_dashboard_revision()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.revision := old.revision + 1;
  return new;
end;
$$;
revoke all on function public.bump_private_dashboard_revision() from public, anon, authenticated;

create trigger bump_private_dashboard_revision
  before update on public.private_dashboards
  for each row execute function public.bump_private_dashboard_revision();
