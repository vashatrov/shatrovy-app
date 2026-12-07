begin;
insert into auth.users (id,email) values
 ('10000000-0000-0000-0000-000000000011','deeds-owner@test.invalid'),
 ('10000000-0000-0000-0000-000000000012','deeds-partner@test.invalid'),
 ('10000000-0000-0000-0000-000000000013','deeds-other@test.invalid'),
 ('10000000-0000-0000-0000-000000000014','deeds-disabled@test.invalid');
insert into public.households(id,name) values
 ('20000000-0000-0000-0000-000000000011','Pilot family'),
 ('20000000-0000-0000-0000-000000000012','Unrelated family');
insert into public.household_members(household_id,user_id) values
 ('20000000-0000-0000-0000-000000000011','10000000-0000-0000-0000-000000000011'),
 ('20000000-0000-0000-0000-000000000011','10000000-0000-0000-0000-000000000012'),
 ('20000000-0000-0000-0000-000000000012','10000000-0000-0000-0000-000000000013');
insert into public.private_deeds_pilots(owner_id,enabled,state) values
 ('10000000-0000-0000-0000-000000000011',true,'{"tasks":[{"id":1}]}'),
 ('10000000-0000-0000-0000-000000000014',false,'{}');
set local role authenticated;
select set_config('request.jwt.claim.sub','10000000-0000-0000-0000-000000000011',true);
select set_config('request.jwt.claims','{"sub":"10000000-0000-0000-0000-000000000011"}',true);
do $$
begin
 if (select count(*) from public.private_deeds_pilots) <> 1 then raise exception 'Owner read failed'; end if;
 if public.save_private_deeds_pilot(0,'{"tasks":[{"id":1,"status":3,"steps":[{"done":true}]}]}') is distinct from 1 then raise exception 'Owner save failed'; end if;
 if public.save_private_deeds_pilot(0,'{}') is not null then raise exception 'Stale write accepted'; end if;
 if not exists (select 1 from public.private_deeds_pilots where revision=1 and state #>> '{tasks,0,status}' = '3') then raise exception 'Updated revision not persisted'; end if;
 begin
  update public.private_deeds_pilots set state = '{}' where owner_id = auth.uid();
  raise exception 'Direct update allowed';
 exception when insufficient_privilege then null;
 end;
end $$;
do $$
declare subject uuid;
begin
 foreach subject in array array['10000000-0000-0000-0000-000000000012'::uuid,'10000000-0000-0000-0000-000000000013'::uuid,'10000000-0000-0000-0000-000000000014'::uuid] loop
  perform set_config('request.jwt.claim.sub',subject::text,true);
  perform set_config('request.jwt.claims',jsonb_build_object('sub',subject)::text,true);
  if exists (select 1 from public.private_deeds_pilots) then raise exception 'Other account can read'; end if;
  if public.save_private_deeds_pilot(1,'{}') is not null then raise exception 'Other account can write'; end if;
 end loop;
end $$;
set local role anon;
do $$
begin
 begin
  perform public.save_private_deeds_pilot(1,'{}');
  raise exception 'Anonymous execution allowed';
 exception when insufficient_privilege then null;
 end;
end $$;
rollback;
