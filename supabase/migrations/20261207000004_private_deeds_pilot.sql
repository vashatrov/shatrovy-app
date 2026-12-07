-- Opt-in pilot. Provisioning is deliberately separate; this migration enables no account.
create table public.private_deeds_pilots (
  owner_id uuid primary key references auth.users(id) on delete cascade,
  enabled boolean not null default false,
  state jsonb not null default '{}'::jsonb
    check (jsonb_typeof(state) = 'object' and octet_length(state::text) <= 1048576),
  revision integer not null default 0
);

alter table public.private_deeds_pilots enable row level security;
revoke all on public.private_deeds_pilots from public, anon, authenticated;
grant select on public.private_deeds_pilots to authenticated;
grant select, insert, update on public.private_deeds_pilots to service_role;
create policy "Only the enabled pilot owner can read"
  on public.private_deeds_pilots for select to authenticated
  using (enabled and (select auth.uid()) = owner_id);

-- The client merges changes against its original fields, then CAS commits the merged
-- document. A stale revision can never overwrite somebody else's newer change.
create function public.save_private_deeds_pilot(p_expected integer, p_state jsonb)
returns integer language sql security definer set search_path = '' as $$
  update public.private_deeds_pilots
     set state = p_state, revision = revision + 1
   where owner_id = (select auth.uid()) and enabled and revision = p_expected
   returning revision;
$$;
revoke all on function public.save_private_deeds_pilot(integer,jsonb) from public, anon, authenticated;
grant execute on function public.save_private_deeds_pilot(integer,jsonb) to authenticated;
