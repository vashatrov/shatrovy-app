\set ON_ERROR_STOP on
begin;
insert into auth.users(id,email) values
 ('d3333333-1111-4111-8111-111111111111','journal-a@example.invalid'),
 ('d3333333-2222-4222-8222-222222222222','journal-b@example.invalid'),
 ('d3333333-3333-4333-8333-333333333333','journal-c@example.invalid');
insert into public.households(id,name) values
 ('d3333333-aaaa-4aaa-8aaa-aaaaaaaaaaaa','Test household'),
 ('d3333333-bbbb-4bbb-8bbb-bbbbbbbbbbbb','Other household');
insert into public.household_members(household_id,user_id) values
 ('d3333333-aaaa-4aaa-8aaa-aaaaaaaaaaaa','d3333333-1111-4111-8111-111111111111'),
 ('d3333333-aaaa-4aaa-8aaa-aaaaaaaaaaaa','d3333333-2222-4222-8222-222222222222'),
 ('d3333333-bbbb-4bbb-8bbb-bbbbbbbbbbbb','d3333333-3333-4333-8333-333333333333');
insert into public.private_dashboards(owner_id) values
 ('d3333333-1111-4111-8111-111111111111'),
 ('d3333333-3333-4333-8333-333333333333');
set local role authenticated;
select set_config('request.jwt.claims','{"sub":"d3333333-1111-4111-8111-111111111111","role":"authenticated"}',true);
insert into public.private_health_entries(id,kind,entry_day,fields)
values ('d3333333-4444-4444-8444-444444444444','run','2026-12-01','{"km":3}');
do $$
begin
 if (select count(*) from public.private_health_entries) <> 1 then raise exception 'Owner cannot see their entry'; end if;
 update public.private_health_entries set fields='{"km":4}' where id='d3333333-4444-4444-8444-444444444444' and revision=0;
 if not found or (select revision from public.private_health_entries) <> 1 then raise exception 'Owner update failed'; end if;
 update public.private_health_entries set fields='{"km":5}' where id='d3333333-4444-4444-8444-444444444444' and revision=0;
 if found then raise exception 'Stale revision overwrote entry'; end if;
end $$;
select set_config('request.jwt.claims','{"sub":"d3333333-2222-4222-8222-222222222222","role":"authenticated"}',true);
do $$
begin
 if (select count(*) from public.private_health_entries) <> 0 then raise exception 'Partner read private journal'; end if;
 update public.private_health_entries set fields='{"km":8}' where id='d3333333-4444-4444-8444-444444444444';
 if found then raise exception 'Partner changed private journal'; end if;
 begin
  insert into public.private_health_entries(kind,entry_day,fields) values ('run','2026-12-01','{"km":8}');
  raise exception 'Unprovisioned partner created a journal entry';
 exception when insufficient_privilege then null;
 end;
end $$;
select set_config('request.jwt.claims','{"sub":"d3333333-3333-4333-8333-333333333333","role":"authenticated"}',true);
do $$
begin
 if (select count(*) from public.private_health_entries) <> 0 then raise exception 'Other authorized dashboard read private journal'; end if;
 update public.private_health_entries set fields='{"km":9}' where id='d3333333-4444-4444-8444-444444444444';
 if found then raise exception 'Other owner updated first user journal'; end if;
 begin
  insert into public.private_health_entries(owner_id,kind,entry_day,fields) values ('d3333333-1111-4111-8111-111111111111','run','2026-12-01','{"km":9}');
  raise exception 'Other user spoofed owner';
 exception when insufficient_privilege then null;
 end;
end $$;
reset role;
set local role anon;
do $$
begin
 begin
  perform count(*) from public.private_health_entries;
  raise exception 'Unauthenticated journal access';
 exception when insufficient_privilege then null;
 end;
end $$;
rollback;
