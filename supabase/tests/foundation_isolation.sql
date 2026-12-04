-- Проверка изоляции foundation (документ №2 §14).
-- Создаёт временных пользователей A, B (household 1), C (household 2), D (без доступа),
-- проверяет доступы и в конце ВСЕГДА откатывает всё через исключение.
-- Результат приходит текстом ошибки: строка "RESULTS: ..." со списком проверок.
do $$
declare
  a uuid := gen_random_uuid(); b uuid := gen_random_uuid();
  c uuid := gen_random_uuid(); d uuid := gen_random_uuid();
  h1 uuid; h2 uuid; n int; ok boolean; res text := '';
  procedure_failed boolean;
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

  -- 1. Лимит двух участников
  begin
    perform private.add_household_member(h1, d, 'D');
    res := res || E'\nFAIL 1 третий участник добавился';
  exception when check_violation then
    res := res || E'\nPASS 1 третий участник отклонён';
  end;

  -- Действуем как A
  perform set_config('request.jwt.claims', json_build_object('sub', a, 'role', 'authenticated')::text, true);
  execute 'set local role authenticated';
  select count(*) into n from public.households;
  res := res || format(E'\n%s 2 A видит households: %s (ожидается 1)', case when n = 1 then 'PASS' else 'FAIL' end, n);
  select count(*) into n from public.households where id = h2;
  res := res || format(E'\n%s 3 A не видит чужой household по id: %s', case when n = 0 then 'PASS' else 'FAIL' end, n);
  select count(*) into n from public.household_members;
  res := res || format(E'\n%s 4 A видит участников: %s (ожидается 2)', case when n = 2 then 'PASS' else 'FAIL' end, n);
  select count(*) into n from public.profiles;
  res := res || format(E'\n%s 5 A видит профили: %s (ожидается 2: свой и B)', case when n = 2 then 'PASS' else 'FAIL' end, n);
  begin
    insert into public.household_members (household_id, user_id) values (h2, a);
    res := res || E'\nFAIL 6 A сам вступил в чужой household';
  exception when insufficient_privilege then
    res := res || E'\nPASS 6 A не может вступить в household сам';
  end;
  update public.profiles set display_name = 'hack' where user_id = b;
  get diagnostics n = row_count;
  res := res || format(E'\n%s 7 A не меняет профиль B: строк %s', case when n = 0 then 'PASS' else 'FAIL' end, n);
  update public.profiles set display_name = 'Алекс' where user_id = a;
  get diagnostics n = row_count;
  res := res || format(E'\n%s 8 A меняет свой профиль: строк %s', case when n = 1 then 'PASS' else 'FAIL' end, n);
  begin
    insert into public.households (name) values ('self-made');
    res := res || E'\nFAIL 9 A создал household сам';
  exception when insufficient_privilege then
    res := res || E'\nPASS 9 A не может создать household';
  end;
  execute 'reset role';

  -- Действуем как D (без membership)
  perform set_config('request.jwt.claims', json_build_object('sub', d, 'role', 'authenticated')::text, true);
  execute 'set local role authenticated';
  select (select count(*) from public.households) + (select count(*) from public.household_members) into n;
  res := res || format(E'\n%s 10 D не видит households и участников: %s', case when n = 0 then 'PASS' else 'FAIL' end, n);
  select count(*) into n from public.profiles;
  res := res || format(E'\n%s 11 D видит только свой профиль: %s', case when n = 1 then 'PASS' else 'FAIL' end, n);
  execute 'reset role';

  -- Аноним
  perform set_config('request.jwt.claims', '{"role":"anon"}', true);
  execute 'set local role anon';
  begin
    select count(*) into n from public.households;
    res := res || format(E'\nFAIL 12 anon читает households: %s', n);
  exception when insufficient_privilege then
    res := res || E'\nPASS 12 anon не имеет доступа';
  end;
  execute 'reset role';

  -- Отзыв доступа B (D13): строка остаётся, доступ пропадает
  update public.household_members set revoked_at = now() where user_id = b;
  perform set_config('request.jwt.claims', json_build_object('sub', b, 'role', 'authenticated')::text, true);
  execute 'set local role authenticated';
  select count(*) into n from public.households;
  res := res || format(E'\n%s 13 отозванный B не видит household: %s', case when n = 0 then 'PASS' else 'FAIL' end, n);
  execute 'reset role';

  raise exception 'RESULTS:%', res;
end $$;
