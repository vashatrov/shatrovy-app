\set ON_ERROR_STOP on
begin;

insert into auth.users(id,email) values
 ('d3110000-0000-4000-8000-000000000001','food-a@example.invalid'),
 ('d3110000-0000-4000-8000-000000000002','food-b@example.invalid'),
 ('d3110000-0000-4000-8000-000000000003','food-c@example.invalid');
insert into public.households(id,name) values
 ('d3110000-0000-4000-8000-000000000011','Same household'),
 ('d3110000-0000-4000-8000-000000000012','Other household');
insert into public.household_members(household_id,user_id) values
 ('d3110000-0000-4000-8000-000000000011','d3110000-0000-4000-8000-000000000001'),
 ('d3110000-0000-4000-8000-000000000011','d3110000-0000-4000-8000-000000000002'),
 ('d3110000-0000-4000-8000-000000000012','d3110000-0000-4000-8000-000000000003');
insert into public.private_dashboards(owner_id) select id from auth.users where id::text like 'd3110000%';
insert into public.private_health_entries(id, owner_id, kind, entry_day, fields, revision) values
 ('d3110000-0000-4000-8000-000000000021','d3110000-0000-4000-8000-000000000001','food','2030-01-03','{"meal":"Lunch","time":"12:00"}',2),
 ('d3110000-0000-4000-8000-000000000022','d3110000-0000-4000-8000-000000000001','food','2030-01-03','{"meal":"Snack","time":"11:00"}',0),
 ('d3110000-0000-4000-8000-000000000023','d3110000-0000-4000-8000-000000000001','sleep','2030-01-03','{"bed":"23:30","wake":"07:30"}',0),
 ('d3110000-0000-4000-8000-000000000024','d3110000-0000-4000-8000-000000000002','food','2030-01-03','{"meal":"Partner","time":"12:00"}',0);
insert into public.private_food_reminders(owner_id,meal_id,due_at) values
 ('d3110000-0000-4000-8000-000000000001','d3110000-0000-4000-8000-000000000021','2030-01-03T13:00:00Z'),
 ('d3110000-0000-4000-8000-000000000002','d3110000-0000-4000-8000-000000000024','2030-01-03T13:00:00Z');

set local role authenticated;
select set_config('request.jwt.claims','{"sub":"d3110000-0000-4000-8000-000000000002","role":"authenticated"}',true);
do $$ begin
  delete from public.private_health_entries where id='d3110000-0000-4000-8000-000000000021';
  if found then raise exception 'Partner deleted a private food record'; end if;
end $$;
select set_config('request.jwt.claims','{"sub":"d3110000-0000-4000-8000-000000000003","role":"authenticated"}',true);
do $$ begin
  delete from public.private_health_entries where id='d3110000-0000-4000-8000-000000000021';
  if found then raise exception 'Another household deleted a private food record'; end if;
end $$;
select set_config('request.jwt.claims','{"sub":"d3110000-0000-4000-8000-000000000001","role":"authenticated"}',true);
do $$ begin
  delete from public.private_health_entries where id='d3110000-0000-4000-8000-000000000023';
  if found then raise exception 'Owner deleted a non-food record'; end if;
  delete from public.private_health_entries where id='d3110000-0000-4000-8000-000000000021' and revision=1;
  if found then raise exception 'An old revision deleted an updated record'; end if;
  delete from public.private_health_entries where id='d3110000-0000-4000-8000-000000000022';
  if not found or not exists(select from public.private_food_reminders) then
    raise exception 'Deleting another meal cancelled the active reminder';
  end if;
  delete from public.private_health_entries where id='d3110000-0000-4000-8000-000000000021' and revision=2;
  if not found or exists(select from public.private_food_reminders) then
    raise exception 'Own food delete failed or its reminder survived';
  end if;
end $$;
reset role;
set local role anon;
do $$ begin
  begin
    delete from public.private_health_entries where id='d3110000-0000-4000-8000-000000000024';
    raise exception 'Anonymous delete permission';
  exception when insufficient_privilege then null;
  end;
end $$;
reset role;
do $$ begin
  if not exists(select from public.private_health_entries where id='d3110000-0000-4000-8000-000000000023')
     or not exists(select from public.private_health_entries where id='d3110000-0000-4000-8000-000000000024')
     or not exists(select from public.private_food_reminders where meal_id='d3110000-0000-4000-8000-000000000024') then
    raise exception 'Other entries or timers changed';
  end if;
end $$;
rollback;
