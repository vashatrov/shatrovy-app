\set ON_ERROR_STOP on
begin;
insert into auth.users(id,email) values
 ('a57c0000-0000-4000-8000-000000000001','reminders-a@example.invalid'),
 ('a57c0000-0000-4000-8000-000000000002','reminders-b@example.invalid'),
 ('a57c0000-0000-4000-8000-000000000003','reminders-c@example.invalid');
insert into public.households(id,name) values
 ('a57c0000-0000-4000-8000-000000000011','Same household'),
 ('a57c0000-0000-4000-8000-000000000012','Other household');
insert into public.household_members(household_id,user_id) values
 ('a57c0000-0000-4000-8000-000000000011','a57c0000-0000-4000-8000-000000000001'),
 ('a57c0000-0000-4000-8000-000000000011','a57c0000-0000-4000-8000-000000000002'),
 ('a57c0000-0000-4000-8000-000000000012','a57c0000-0000-4000-8000-000000000003');
insert into public.private_dashboards(owner_id) select id from auth.users where id::text like 'a57c0000%';

set local role authenticated;
select set_config('request.jwt.claims','{"sub":"a57c0000-0000-4000-8000-000000000001","role":"authenticated"}',true);
insert into public.private_health_reminder_settings(subscription)
values(jsonb_build_object('endpoint','https://web.push.apple.com/test-fixture',
  'keys', jsonb_build_object('auth',repeat('A',22),'p256dh',repeat('A',87))));
insert into public.private_health_entries(id,kind,entry_day,fields)
values ('a57c0000-0000-4000-8000-000000000021','food',
 ((now() - interval '1 hour') at time zone 'Europe/Moscow')::date,
 jsonb_build_object('meal','Earlier','time',to_char((now()-interval '1 hour') at time zone 'Europe/Moscow','HH24:MI')));
select public.schedule_private_food_reminder('a57c0000-0000-4000-8000-000000000021');
do $$
begin
 if (select due_at from public.private_food_reminders) is distinct from date_trunc('minute',now())+interval '3 hours' then raise exception 'Meal deadline ignores meal time'; end if;
 if not exists(select from public.private_health_reminder_settings where sleep_enabled and weight_enabled and sleep_time='13:00' and weight_time='13:00') then raise exception 'Incorrect defaults'; end if;
 begin
  perform public.claim_private_health_pushes(now());
  raise exception 'Client can claim pushes';
 exception when insufficient_privilege then null;
 end;
end $$;

select set_config('request.jwt.claims','{"sub":"a57c0000-0000-4000-8000-000000000002","role":"authenticated"}',true);
do $$
begin
 if exists(select from public.private_health_reminder_settings) or exists(select from public.private_food_reminders) then raise exception 'Partner read private data'; end if;
 update public.private_health_reminder_settings set weight_enabled=false;
 if found then raise exception 'Partner changed owner settings'; end if;
 delete from public.private_food_reminders;
 if found then raise exception 'Partner cancelled owner food reminder'; end if;
 begin
  insert into public.private_food_reminders(meal_id,due_at) values ('a57c0000-0000-4000-8000-000000000021',now());
  raise exception 'Partner used a foreign meal';
 exception when insufficient_privilege then null;
 end;
end $$;
select set_config('request.jwt.claims','{"sub":"a57c0000-0000-4000-8000-000000000003","role":"authenticated"}',true);
do $$ begin
 if exists(select from public.private_health_reminder_settings) or exists(select from public.private_food_reminders) then
  raise exception 'Another household read private data'; end if;
end $$;

select set_config('request.jwt.claims','{"sub":"a57c0000-0000-4000-8000-000000000001","role":"authenticated"}',true);
insert into public.private_health_entries(id,kind,entry_day,fields) values
 ('a57c0000-0000-4000-8000-000000000022','food',
 ((now()-interval '2 hours') at time zone 'Europe/Moscow')::date,
 jsonb_build_object('meal','Older','time',to_char((now()-interval '2 hours') at time zone 'Europe/Moscow','HH24:MI')));
do $$ begin
 if not exists(select from public.private_food_reminders) then raise exception 'Backdated meal cancelled future reminder'; end if;
end $$;
insert into public.private_health_entries(id,kind,entry_day,fields) values
 ('a57c0000-0000-4000-8000-000000000023','food',
 ((now()-interval '30 minutes') at time zone 'Europe/Moscow')::date,
 jsonb_build_object('meal','Newer','time',to_char((now()-interval '30 minutes') at time zone 'Europe/Moscow','HH24:MI')));
do $$ begin
 if exists(select from public.private_food_reminders) then raise exception 'New meal did not cancel older timer'; end if;
end $$;
insert into public.private_health_entries(kind,entry_day,fields) values ('sleep','2030-01-03','{"bed":"23:30","wake":"07:30"}');
reset role;

set local role service_role;
do $$
declare uid uuid := 'a57c0000-0000-4000-8000-000000000001';
begin
 if exists(select from public.claim_private_health_pushes('2030-01-03 09:59:59+00') q where q.owner_id=uid) then
  raise exception 'Daily notification ran before 13:00 MSK'; end if;
 if (select array_agg(q.kind order by q.kind) from public.claim_private_health_pushes('2030-01-03 10:00:00+00') q where q.owner_id=uid)
    is distinct from array['weight'] then raise exception 'Did not suppress logged sleep only'; end if;
 if exists(select from public.claim_private_health_pushes('2030-01-03 10:02:00+00') q where q.owner_id=uid) then
  raise exception 'Once-per-day deduplication failed'; end if;
end $$;
reset role;

set local role authenticated;
select set_config('request.jwt.claims','{"sub":"a57c0000-0000-4000-8000-000000000001","role":"authenticated"}',true);
update public.private_health_reminder_settings set sleep_enabled=false,weight_time='15:42';
reset role;
set local role service_role;
do $$
declare uid uuid := 'a57c0000-0000-4000-8000-000000000001';
begin
 if exists(select from public.claim_private_health_pushes('2030-01-04 10:00:00+00') q where q.owner_id=uid) then
  raise exception 'Disabled category or old time still scheduled'; end if;
 if (select array_agg(q.kind order by q.kind) from public.claim_private_health_pushes('2030-01-04 12:42:00+00') q where q.owner_id=uid)
    is distinct from array['weight'] then raise exception 'Custom time ignored'; end if;
end $$;
reset role;
set local role anon;
do $$
begin
  begin
    perform count(*) from public.private_health_reminder_settings;
    raise exception 'Anonymous read access';
  exception when insufficient_privilege then null;
  end;
end $$;
rollback;
