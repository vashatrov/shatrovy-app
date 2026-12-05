begin;
insert into auth.users (id, email) values
  ('10000000-0000-0000-0000-000000000001', 'storage-a@test.invalid'),
  ('10000000-0000-0000-0000-000000000002', 'storage-b@test.invalid'),
  ('10000000-0000-0000-0000-000000000003', 'storage-partner@test.invalid');
insert into public.households (id, name) values
  ('20000000-0000-0000-0000-000000000001', 'Storage A'),
  ('20000000-0000-0000-0000-000000000002', 'Storage B');
insert into public.household_members (household_id, user_id) values
  ('20000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000001'),
  ('20000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000002'),
  ('20000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000003');

set local role authenticated;
select set_config('request.jwt.claims', '{"sub":"10000000-0000-0000-0000-000000000001"}', true);
insert into public.storage_place_types (id,household_id,name)
values ('30000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000001','Шкаф');
insert into public.storage_places (id,household_id,name,type_id)
values ('40000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000001','Шкаф','30000000-0000-0000-0000-000000000001'),
       ('40000000-0000-0000-0000-000000000002','20000000-0000-0000-0000-000000000001','Полка','30000000-0000-0000-0000-000000000001');
insert into public.storage_items (id,household_id,title,current_place_id,destination_place_id,updated_by,placed_on)
values ('50000000-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000001','Чемодан',
  '40000000-0000-0000-0000-000000000001', '40000000-0000-0000-0000-000000000002',
  '10000000-0000-0000-0000-000000000002', '2000-01-01');

do $$
begin
  if not exists (select 1 from public.storage_items where updated_by = auth.uid()
    and placed_on = timezone('Europe/Moscow',now())::date) then
    raise exception 'Author or placement date was supplied by the client';
  end if;
end $$;

select set_config('request.jwt.claims', '{"sub":"10000000-0000-0000-0000-000000000003"}', true);
update public.storage_items set owner_user_id = auth.uid();
do $$ begin
  if not exists (select 1 from public.storage_items where owner_user_id = auth.uid() and updated_by = auth.uid()) then
    raise exception 'Second family member could not edit shared item';
  end if;
end $$;

select set_config('request.jwt.claims', '{"sub":"10000000-0000-0000-0000-000000000002"}', true);
do $$
begin
  if exists (select 1 from public.storage_items) or exists (select 1 from public.storage_places) then raise exception 'Foreign data visible'; end if;
  update public.storage_items set title = 'Запрещено';
  if found then raise exception 'Foreign item changed'; end if;
  delete from public.storage_places;
  if found then raise exception 'Foreign place deleted'; end if;
end $$;

select set_config('request.jwt.claims', '{"sub":"10000000-0000-0000-0000-000000000001"}', true);
update public.storage_places set archived_at = now() where id = '40000000-0000-0000-0000-000000000002';
do $$
begin
  begin
    update public.storage_items set current_place_id = destination_place_id, destination_place_id = null;
    raise exception 'Archived destination accepted';
  exception when raise_exception then
    if sqlerrm <> 'Место недоступно для размещения' then raise; end if;
  end;
end $$;
delete from public.storage_places where id = '40000000-0000-0000-0000-000000000002';
do $$
begin
  if not exists (select 1 from public.storage_items where destination_place_id is null and current_place_id is not null) then
    raise exception 'Planned move was not cleared';
  end if;
  delete from public.storage_items;
  if found then raise exception 'Active item deleted'; end if;
end $$;
update public.storage_items set archived_at = now();
delete from public.storage_items;
do $$ begin
  if exists (select 1 from public.storage_items) then raise exception 'Archived item was not deleted'; end if;
end $$;
rollback;
