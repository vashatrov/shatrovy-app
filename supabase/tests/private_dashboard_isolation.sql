begin;
insert into auth.users (id, email) values
  ('10000000-0000-0000-0000-000000000001', 'dashboard-owner@test.invalid'),
  ('10000000-0000-0000-0000-000000000002', 'dashboard-partner@test.invalid'),
  ('10000000-0000-0000-0000-000000000003', 'dashboard-other@test.invalid');
insert into public.households (id, name) values
  ('20000000-0000-0000-0000-000000000001', 'Dashboard family'),
  ('20000000-0000-0000-0000-000000000002', 'Unrelated family');
insert into public.household_members (household_id, user_id) values
  ('20000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000001'),
  ('20000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000002'),
  ('20000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000003');
insert into public.private_dashboards (owner_id, snapshot) values
  ('10000000-0000-0000-0000-000000000001', '{"tasks":["private fixture"]}');

set local role authenticated;
select set_config('request.jwt.claim.sub', '10000000-0000-0000-0000-000000000001', true);
select set_config('request.jwt.claims', '{"sub":"10000000-0000-0000-0000-000000000001"}', true);
do $$
begin
  if (select count(*) from public.private_dashboards) <> 1 then raise exception 'Owner cannot read'; end if;
  update public.private_dashboards set state = '{"days":{}}' where revision = 0;
  if not found then raise exception 'Owner cannot write'; end if;
  update public.private_dashboards set state = '{"stale":true}' where revision = 0;
  if found then raise exception 'Stale revision overwritten'; end if;
  if not exists (select 1 from public.private_dashboards where revision = 1 and state = '{"days":{}}') then
    raise exception 'Version or state incorrect';
  end if;
  begin
    update public.private_dashboards set snapshot = '{}';
    raise exception 'Snapshot editable by client';
  exception when insufficient_privilege then null;
  end;
end $$;

do $$
declare subject uuid;
begin
  foreach subject in array array['10000000-0000-0000-0000-000000000002'::uuid, '10000000-0000-0000-0000-000000000003'::uuid] loop
    perform set_config('request.jwt.claim.sub', subject::text, true);
    perform set_config('request.jwt.claims', jsonb_build_object('sub', subject)::text, true);
    if exists (select 1 from public.private_dashboards) then raise exception 'Other account can read'; end if;
    update public.private_dashboards set state = '{}';
    if found then raise exception 'Other account can write'; end if;
    begin
      insert into public.private_dashboards(owner_id) values (subject);
      raise exception 'Other account can provision itself';
    exception when insufficient_privilege then null;
    end;
  end loop;
end $$;

set local role anon;
do $$
begin
  begin
    perform 1 from public.private_dashboards;
    raise exception 'Anonymous access allowed';
  exception when insufficient_privilege then null;
  end;
end $$;
rollback;
