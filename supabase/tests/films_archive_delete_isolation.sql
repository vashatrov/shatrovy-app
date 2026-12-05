begin;
insert into auth.users(id,email) values
  ('10000000-0000-0000-0000-000000000001','archive-a@test.invalid'),
  ('10000000-0000-0000-0000-000000000002','archive-b@test.invalid');
insert into public.households(id,name) values
  ('20000000-0000-0000-0000-000000000001','Archive A'),
  ('20000000-0000-0000-0000-000000000002','Archive B');
insert into public.household_members(household_id,user_id) values
  ('20000000-0000-0000-0000-000000000001','10000000-0000-0000-0000-000000000001'),
  ('20000000-0000-0000-0000-000000000002','10000000-0000-0000-0000-000000000002');
insert into public.entries(id,household_id,section,title,payload,created_by,updated_by,archived_at) values
  ('30000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000001','films','Архив','{"status":"watched"}',
   '10000000-0000-0000-0000-000000000001','10000000-0000-0000-0000-000000000001',now()),
  ('30000000-0000-0000-0000-000000000002','20000000-0000-0000-0000-000000000001','films','Активный','{"status":"watchlist"}',
   '10000000-0000-0000-0000-000000000001','10000000-0000-0000-0000-000000000001',null);
insert into public.film_personal_reviews(household_id,entry_id,user_id,rating) values
  ('20000000-0000-0000-0000-000000000001','30000000-0000-0000-0000-000000000001','10000000-0000-0000-0000-000000000001',8);
set local role authenticated;
select set_config('request.jwt.claims', '{"sub":"10000000-0000-0000-0000-000000000002"}', true);
do $$
begin
  begin
    perform public.film_delete_archived('20000000-0000-0000-0000-000000000001','30000000-0000-0000-0000-000000000001',1);
    raise exception 'Another household deleted a film';
  exception when insufficient_privilege then null;
  end;
end $$;
select set_config('request.jwt.claims', '{"sub":"10000000-0000-0000-0000-000000000001"}', true);
do $$
begin
  begin
    perform public.film_delete_archived('20000000-0000-0000-0000-000000000001','30000000-0000-0000-0000-000000000002',1);
    raise exception 'Active film was deleted';
  exception when serialization_failure then null;
  end;
end $$;
select public.film_delete_archived('20000000-0000-0000-0000-000000000001','30000000-0000-0000-0000-000000000001',1);
do $$ begin
  if (select count(*) from public.entries) <> 1 or exists (select 1 from public.film_personal_reviews) then
    raise exception 'Wrong archived film deletion outcome';
  end if;
end $$;
rollback;
