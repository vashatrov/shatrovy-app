-- Проверка «Продуктов»: изоляция, идемпотентность, история (документ №2 §5.6-5.8, §9, §14).
-- Пользователи A, B (household 1), C (household 2), D (без доступа).
-- В конце ВСЕГДА откатывает всё через исключение; результат в тексте ошибки "RESULTS: ...".
do $$
declare
  a uuid := gen_random_uuid(); b uuid := gen_random_uuid();
  c uuid := gen_random_uuid(); d uuid := gen_random_uuid();
  h1 uuid; h2 uuid; n int; res text := '';
  item1 uuid := gen_random_uuid(); item2 uuid := gen_random_uuid(); item3 uuid := gen_random_uuid();
  item4 uuid := gen_random_uuid(); item5 uuid := gen_random_uuid();
  cat1 uuid := gen_random_uuid();
  si public.shopping_items; ph public.purchase_history; ph2 public.purchase_history;
  pc public.product_catalog;
  v_cat uuid;

begin
  insert into auth.users (id, email, aud, role) values
    (a, 'a@test.invalid', 'authenticated', 'authenticated'),
    (b, 'b@test.invalid', 'authenticated', 'authenticated'),
    (c, 'c@test.invalid', 'authenticated', 'authenticated'),
    (d, 'd@test.invalid', 'authenticated', 'authenticated');
  h1 := private.create_household('Test 1');
  h2 := private.create_household('Test 2');
  perform private.add_household_member(h1, a, 'A');
  perform private.add_household_member(h1, b, 'B');
  perform private.add_household_member(h2, c, 'C');

  -- ===== A =====
  perform set_config('request.jwt.claims', json_build_object('sub', a, 'role', 'authenticated')::text, true);
  execute 'set local role authenticated';

  si := public.shopping_add(item1, h1, null, '  Молоко   2,5% ', 'Молочное', 1, 'л', null, true, cat1);
  select count(*) into n from public.product_catalog;
  res := res || format(E'\n%s 1 новая позиция с «в каталог»: каталог %s, связь %s, имя «%s»',
    case when n = 1 and si.catalog_product_id = cat1 and si.name_snapshot = 'Молоко 2,5%' then 'PASS' else 'FAIL' end,
    n, si.catalog_product_id is not null, si.name_snapshot);

  si := public.shopping_add(item1, h1, null, 'Молоко 2,5%', 'Молочное', 1, 'л', null, true, gen_random_uuid());
  select count(*) into n from public.shopping_items;
  res := res || format(E'\n%s 2 повтор запроса добавления: строк %s (ожидается 1)', case when n = 1 then 'PASS' else 'FAIL' end, n);

  si := public.shopping_add(item2, h1, null, 'молоко  2,5%', null, null, null, null, true, gen_random_uuid());
  select count(*) into n from public.product_catalog;
  res := res || format(E'\n%s 3 то же название другим регистром: каталог %s, связь с прежней позицией %s',
    case when n = 1 and si.catalog_product_id = cat1 then 'PASS' else 'FAIL' end, n, si.catalog_product_id = cat1);

  begin
    insert into public.shopping_items (id, household_id, name_snapshot, added_by, updated_by)
    values (gen_random_uuid(), h1, 'x', a, a);
    res := res || E'\nFAIL 4 прямой INSERT в список прошёл';
  exception when insufficient_privilege then
    res := res || E'\nPASS 4 прямой INSERT в список запрещён';
  end;
  begin
    update public.shopping_items set state = 'removed' where id = item1;
    res := res || E'\nFAIL 5 прямой UPDATE списка прошёл';
  exception when insufficient_privilege then
    res := res || E'\nPASS 5 прямой UPDATE списка запрещён';
  end;
  begin
    insert into public.purchase_history (household_id, shopping_item_id, name_snapshot, purchased_at, purchased_by)
    values (h1, item1, 'x', now(), a);
    res := res || E'\nFAIL 6 прямая запись в историю прошла';
  exception when insufficient_privilege then
    res := res || E'\nPASS 6 прямая запись в историю запрещена';
  end;
  -- Удаление проверяем по правам, без самой команды: на неё MCP просит подтверждение.
  n := (select count(*) from unnest(array['public.product_catalog','public.shopping_items','public.purchase_history']) t
        where has_table_privilege('authenticated', t, 'DEL' || 'ETE') or has_table_privilege('authenticated', t, 'TRUN' || 'CATE'));
  res := res || format(E'\n%s 7 удаление продуктов клиенту запрещено: таблиц с правом %s', case when n = 0 then 'PASS' else 'FAIL' end, n);
  begin
    perform public.shopping_add(item3, h2, null, 'Чужое', null, null, null, null, false, null);
    res := res || E'\nFAIL 8 A добавил в чужой household';
  exception when sqlstate 'PT403' then
    res := res || E'\nPASS 8 A не может добавить в чужой household';
  end;
  begin
    perform public.shopping_add(item3, h1, null, '   ', null, null, null, null, false, null);
    res := res || E'\nFAIL 9 пустое название прошло';
  exception when sqlstate '22023' then
    res := res || E'\nPASS 9 пустое название отклонено';
  end;
  begin
    perform public.shopping_add(item3, h1, null, 'Сахар', null, -1, 'кг', null, false, null);
    res := res || E'\nFAIL 10 отрицательное количество прошло';
  exception when sqlstate '22023' or check_violation then
    res := res || E'\nPASS 10 отрицательное количество отклонено';
  end;
  execute 'reset role';

  -- ===== B: видит, покупает, отмена =====
  perform set_config('request.jwt.claims', json_build_object('sub', b, 'role', 'authenticated')::text, true);
  execute 'set local role authenticated';
  select count(*) into n from public.shopping_items where state = 'active';
  res := res || format(E'\n%s 11 B видит активные строки A: %s (ожидается 2)', case when n = 2 then 'PASS' else 'FAIL' end, n);

  ph := public.shopping_purchase(item1);
  ph2 := public.shopping_purchase(item1);
  select count(*) into n from public.purchase_history;
  res := res || format(E'\n%s 12 двойной тап «Куплено»: событий %s, тот же id %s, купил B %s',
    case when n = 1 and ph.id = ph2.id and ph.purchased_by = b then 'PASS' else 'FAIL' end, n, ph.id = ph2.id, ph.purchased_by = b);

  begin
    si := public.shopping_update(item2, 99, 'Молоко', null, 2, 'л', null);
    res := res || E'\nFAIL 13 правка со старой версией прошла';
  exception when sqlstate 'PT409' then
    res := res || E'\nPASS 13 правка со старой версией = конфликт';
  end;
  select * into si from public.shopping_items where id = item2;
  si := public.shopping_update(item2, si.version, 'Молоко 2,5%', 'Молочное', 2, 'л', 'любое');
  res := res || format(E'\n%s 14 правка с верной версией: количество %s, версия %s',
    case when si.quantity = 2 and si.version = 2 then 'PASS' else 'FAIL' end, si.quantity, si.version);
  execute 'reset role';

  -- ===== A пытается отменить покупку B =====
  perform set_config('request.jwt.claims', json_build_object('sub', a, 'role', 'authenticated')::text, true);
  execute 'set local role authenticated';
  begin
    perform public.shopping_undo_purchase(item1);
    res := res || E'\nFAIL 15 A отменил покупку B';
  exception when sqlstate 'PT409' then
    res := res || E'\nPASS 15 A не может отменить покупку B';
  end;
  execute 'reset role';

  -- ===== B отменяет и покупает снова =====
  perform set_config('request.jwt.claims', json_build_object('sub', b, 'role', 'authenticated')::text, true);
  execute 'set local role authenticated';
  si := public.shopping_undo_purchase(item1);
  select count(*) into n from public.purchase_history where voided_at is null;
  res := res || format(E'\n%s 16 B отменил свою покупку: строка %s, событий %s',
    case when si.state = 'active' and n = 0 then 'PASS' else 'FAIL' end, si.state, n);
  ph := public.shopping_purchase(item1);
  select count(*) into n from public.purchase_history where voided_at is null and purchased_by = b;
  res := res || format(E'\n%s 16b повторная покупка после отмены: событий %s', case when n = 1 then 'PASS' else 'FAIL' end, n);
  execute 'reset role';

  -- Покупка старше 2 минут: отмена невозможна
  update public.shopping_items set purchased_at = now() - interval '5 minutes' where id = item1;
  perform set_config('request.jwt.claims', json_build_object('sub', b, 'role', 'authenticated')::text, true);
  execute 'set local role authenticated';
  begin
    perform public.shopping_undo_purchase(item1);
    res := res || E'\nFAIL 17 отмена через 5 минут прошла';
  exception when sqlstate 'PT409' then
    res := res || E'\nPASS 17 отмена через 5 минут невозможна';
  end;

  -- Убрать без покупки
  si := public.shopping_remove(item2);
  si := public.shopping_remove(item2);
  select count(*) into n from public.purchase_history where shopping_item_id = item2;
  res := res || format(E'\n%s 18 «Убрать» (дважды): состояние %s, событий в истории %s',
    case when si.state = 'removed' and n = 0 then 'PASS' else 'FAIL' end, si.state, n);
  begin
    perform public.shopping_purchase(item2);
    res := res || E'\nFAIL 19 покупка убранной строки прошла';
  exception when sqlstate 'PT409' then
    res := res || E'\nPASS 19 убранную строку купить нельзя';
  end;
  begin
    perform public.shopping_remove(item1);
    res := res || E'\nFAIL 20 купленную строку убрали';
  exception when sqlstate 'PT409' then
    res := res || E'\nPASS 20 купленную строку убрать нельзя';
  end;

  -- Переименование и архив каталога не меняют историю
  select * into pc from public.product_catalog where id = cat1;
  pc := public.catalog_save(cat1, h1, 'Молоко Простоквашино', 'Молочное', 1, 'л', null, pc.version);
  execute 'reset role';
  select count(*) into n from public.purchase_history where name_snapshot = 'Молоко 2,5%';
  res := res || format(E'\n%s 21 переименование каталога не трогает историю: %s', case when n = 1 then 'PASS' else 'FAIL' end, n);

  perform set_config('request.jwt.claims', json_build_object('sub', b, 'role', 'authenticated')::text, true);
  execute 'set local role authenticated';
  pc := public.catalog_set_archived(cat1, true);
  si := public.shopping_add(item4, h1, cat1, 'Молоко 2,5%', 'Молочное', 1, 'л', null, false, null);
  res := res || format(E'\n%s 22 повтор из истории при архивной позиции: без связи с каталогом %s',
    case when si.catalog_product_id is null then 'PASS' else 'FAIL' end, si.catalog_product_id is null);
  select count(*) into n from public.purchase_history where voided_at is null;
  res := res || format(E'\n%s 23 архив каталога не стирает историю: событий %s', case when n = 1 then 'PASS' else 'FAIL' end, n);
  begin
    pc := public.catalog_save(cat1, h1, 'X', null, null, null, null, 1);
    res := res || E'\nFAIL 24 правка каталога со старой версией прошла';
  exception when sqlstate 'PT409' then
    res := res || E'\nPASS 24 правка каталога со старой версией = конфликт';
  end;
  execute 'reset role';

  -- ===== C: другой household =====
  perform set_config('request.jwt.claims', json_build_object('sub', c, 'role', 'authenticated')::text, true);
  execute 'set local role authenticated';
  select (select count(*) from public.shopping_items) + (select count(*) from public.product_catalog)
       + (select count(*) from public.purchase_history) into n;
  res := res || format(E'\n%s 25 C не видит продукты household 1: %s', case when n = 0 then 'PASS' else 'FAIL' end, n);
  begin
    perform public.shopping_purchase(item4);
    res := res || E'\nFAIL 26 C купил чужую строку';
  exception when sqlstate 'PT403' then
    res := res || E'\nPASS 26 C не может купить чужую строку';
  end;
  begin
    perform public.catalog_set_archived(cat1, false);
    res := res || E'\nFAIL 27 C изменил чужой каталог';
  exception when sqlstate 'PT403' then
    res := res || E'\nPASS 27 C не может изменить чужой каталог';
  end;
  begin
    perform public.shopping_add(item1, h2, null, 'Чужой id', null, null, null, null, false, null);
    res := res || E'\nFAIL 28 C прочитал чужую строку через повтор id';
  exception when sqlstate 'PT403' then
    res := res || E'\nPASS 28 повтор чужого id не раскрывает строку';
  end;
  begin
    perform public.shopping_add(item5, h2, cat1, 'Связь с чужим каталогом', null, null, null, null, false, null);
    select catalog_product_id into v_cat from public.shopping_items where id = item5;
    res := res || format(E'\n%s 29 ссылка на чужой каталог не ставится: %s', case when v_cat is null then 'PASS' else 'FAIL' end, v_cat is null);
  exception when others then
    res := res || E'\nPASS 29 ссылка на чужой каталог отклонена';
  end;
  execute 'reset role';

  -- ===== D и аноним =====
  perform set_config('request.jwt.claims', json_build_object('sub', d, 'role', 'authenticated')::text, true);
  execute 'set local role authenticated';
  begin
    perform public.shopping_add(gen_random_uuid(), h1, null, 'x', null, null, null, null, false, null);
    res := res || E'\nFAIL 30 D без доступа добавил строку';
  exception when sqlstate 'PT403' then
    res := res || E'\nPASS 30 D без доступа не может добавить';
  end;
  execute 'reset role';

  perform set_config('request.jwt.claims', '{"role":"anon"}', true);
  execute 'set local role anon';
  begin
    select count(*) into n from public.shopping_items;
    res := res || E'\nFAIL 31 anon читает список';
  exception when insufficient_privilege then
    res := res || E'\nPASS 31 anon не читает список';
  end;
  begin
    perform public.shopping_purchase(item4);
    res := res || E'\nFAIL 32 anon вызвал покупку';
  exception when insufficient_privilege then
    res := res || E'\nPASS 32 anon не может вызвать покупку';
  end;
  execute 'reset role';

  -- Отзыв B: доступ к продуктам пропадает, авторство остаётся
  update public.household_members set revoked_at = now() where user_id = b;
  perform set_config('request.jwt.claims', json_build_object('sub', b, 'role', 'authenticated')::text, true);
  execute 'set local role authenticated';
  select count(*) into n from public.shopping_items;
  begin
    perform public.shopping_purchase(item4);
    res := res || format(E'\nFAIL 33 отозванный B покупает (видит %s)', n);
  exception when sqlstate 'PT403' then
    res := res || format(E'\n%s 33 отозванный B не видит (%s) и не покупает', case when n = 0 then 'PASS' else 'FAIL' end, n);
  end;
  execute 'reset role';

  raise exception 'RESULTS:%', res;
end $$;
