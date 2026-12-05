-- Поднимает две семьи на тестовых данных и откатывает их через отчёт RESULTS.
do $$
declare
  a uuid := gen_random_uuid();
  b uuid := gen_random_uuid();
  outsider uuid := gen_random_uuid();
  ours uuid := gen_random_uuid();
  theirs uuid := gen_random_uuid();
  active_item uuid := gen_random_uuid();
  h1 uuid;
  h2 uuid;
  ver integer;
  other_ver integer;
  item public.shopping_items;
  cleared uuid[];
begin
  insert into auth.users (id, email, aud, role)
  select id, id::text || '@test.invalid', 'authenticated', 'authenticated'
  from unnest(array[a,b,outsider]) as users(id);
  h1 := private.create_household('Purchase test 1');
  h2 := private.create_household('Purchase test 2');
  perform private.add_household_member(h1, a, 'A');
  perform private.add_household_member(h1, b, 'B');
  perform private.add_household_member(h2, outsider, 'C');

  execute 'set local role authenticated';
  perform set_config('request.jwt.claims', json_build_object('sub', outsider, 'role', 'authenticated')::text, true);
  perform public.shopping_add(theirs, h2, null, 'Чужое', null, null, null, null, false, null);
  perform public.shopping_purchase(theirs);
  select version into strict other_ver from public.shopping_items where id = theirs;

  perform set_config('request.jwt.claims', json_build_object('sub', a, 'role', 'authenticated')::text, true);
  perform public.shopping_add(ours, h1, null, 'Купленное', 'Молочное', null, null, null, false, null);
  perform public.shopping_add(active_item, h1, null, 'Активное', null, null, null, null, false, null);
  perform public.shopping_purchase(ours);
  select version into strict ver from public.shopping_items where id = ours and purchased_visible;
  if exists (select 1 from public.shopping_items where id = theirs) then raise exception 'FAIL: visibility'; end if;
  begin
    perform public.shopping_clear_purchased(h2, jsonb_build_array(jsonb_build_object('id', theirs, 'version', other_ver)));
    raise exception 'FAIL: cleared another household';
  exception when sqlstate 'PT403' then null;
  end;
  begin
    perform public.shopping_return_purchased(theirs, other_ver);
    raise exception 'FAIL: returned another household purchase';
  exception when sqlstate 'PT403' then null;
  end;

  perform set_config('request.jwt.claims', json_build_object('sub', b, 'role', 'authenticated')::text, true);
  item := public.shopping_return_purchased(ours, ver);
  if item.state <> 'active' or item.purchased_visible or item.category_snapshot <> 'Молочное'
    then raise exception 'FAIL: restored item lost its category or state'; end if;
  if not exists (select 1 from public.purchase_history where shopping_item_id = ours and voided_by = b)
    then raise exception 'FAIL: erroneous purchase still in history'; end if;

  perform public.shopping_purchase(ours);
  cleared := public.shopping_clear_purchased(h1, jsonb_build_array(jsonb_build_object('id', ours, 'version', ver)));
  if cardinality(cleared) <> 0 then raise exception 'FAIL: stale snapshot cleared the next purchase'; end if;
  select version into strict ver from public.shopping_items where id = ours and purchased_visible;
  cleared := public.shopping_clear_purchased(h1, jsonb_build_array(
    jsonb_build_object('id', ours, 'version', ver),
    jsonb_build_object('id', theirs, 'version', other_ver)
  ));
  if cleared is distinct from array[ours] then raise exception 'FAIL: wrong rows cleared'; end if;
  if exists (select 1 from public.shopping_items where id = ours and purchased_visible)
     or not exists (select 1 from public.shopping_items where id = active_item and state = 'active')
     or not exists (select 1 from public.purchase_history where shopping_item_id = ours and voided_at is null)
    then raise exception 'FAIL: clear changed the active list or history'; end if;
  begin
    perform public.shopping_return_purchased(ours, ver);
    raise exception 'FAIL: return after clear';
  exception when sqlstate 'PT409' then null;
  end;
  perform set_config('request.jwt.claims', json_build_object('sub', outsider, 'role', 'authenticated')::text, true);
  if not exists (select 1 from public.shopping_items where id = theirs and purchased_visible)
    then raise exception 'FAIL: other household purchase was changed'; end if;
  raise exception 'RESULTS: PASS isolation, shared return, stale versions, clear, history';
end $$;
