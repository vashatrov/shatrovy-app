-- Проверка записи, прав доступа и выбора на сегодня. Тестовые данные откатываются.
begin;

do $$
declare
  a uuid := gen_random_uuid();
  b uuid := gen_random_uuid();
  outsider uuid := gen_random_uuid();
  family uuid;
  another_family uuid;
  film uuid := gen_random_uuid();
  day date := (now() at time zone 'Europe/Moscow')::date;
  watchlist jsonb := '{"status":"watchlist"}';
  watched jsonb := '{"status":"watched"}';
  saved public.entries;
begin
  insert into auth.users (id, email, aud, role)
  select id, id::text || '@test.invalid', 'authenticated', 'authenticated'
  from unnest(array[a, b, outsider]) as ids(id);
  family := private.create_household('Films Test');
  another_family := private.create_household('Other Films Test');
  perform private.add_household_member(family, a, 'A');
  perform private.add_household_member(family, b, 'B');
  perform private.add_household_member(another_family, outsider, 'Outsider');

  perform set_config('request.jwt.claims', json_build_object('sub', a, 'role', 'authenticated')::text, true);
  execute 'set local role authenticated';

  saved := public.film_save(family, film, 0, '  Test film  ', watchlist, false);
  assert saved.title = 'Test film' and saved.version = 1, 'film created';
  saved := public.film_save(family, film, 0, 'Test film', watchlist, false);
  assert saved.version = 1, 'retry does not duplicate film';

  begin
    perform public.film_save(family, film, 1, 'Test film',
      '{"status":"watchlist","url":"javascript:alert(1)"}', false);
    raise exception 'unsafe URL passed validation';
  exception when check_violation then null;
  end;

  perform public.film_set_choice(family, film, day, true);
  perform public.film_set_choice(family, film, day, true);
  assert (select count(*) from public.film_choices where entry_id = film and selected) = 1,
    'retry does not duplicate choice';

  begin
    perform public.film_set_choice(family, film, day - 1, true);
    raise exception 'choice for yesterday was accepted';
  exception when sqlstate 'PT409' then null;
  end;

  perform set_config('request.jwt.claims', json_build_object('sub', b, 'role', 'authenticated')::text, true);
  assert exists (select 1 from public.entries where id = film), 'partner can read the film';
  perform public.film_set_choice(family, film, day, true);
  assert (select count(*) from public.film_choices where entry_id = film and selected) = 2,
    'both choices are visible';
  perform public.film_set_choice(family, film, day, false);
  assert (select count(*) from public.film_choices where entry_id = film and selected) = 1,
    'withdrawal leaves the other choice intact';

  saved := public.film_save(family, film, 1, 'Test film', watched, false);
  assert saved.payload = watched and saved.version = 2, 'partner can mark watched';
  saved := public.film_save(family, film, 2, 'Test film', watched, true);
  assert saved.archived_at is not null, 'partner can archive';
  saved := public.film_save(family, film, 3, 'Test film', watched, false);
  assert saved.archived_at is null and saved.payload = watched, 'restoring preserves status';

  saved := public.film_save(family, film, 4, 'Test film',
    '{"status":"watched","recommended_by":"Аня","rating":8,"review":"Хороший финал"}', false);
  assert saved.payload->>'recommended_by' = 'Аня' and saved.payload->>'rating' = '8'
    and saved.payload->>'review' = 'Хороший финал', 'recommendation and review saved';

  begin
    perform public.film_save(family, film, 5, 'Test film', '{"status":"watched","rating":11}', false);
    raise exception 'out-of-range rating was accepted';
  exception when check_violation then null;
  end;

  begin
    perform public.film_save(family, film, 5, 'Test film', '{"status":"watched","rating":"8"}', false);
    raise exception 'string rating was accepted';
  exception when check_violation then null;
  end;

  perform set_config('request.jwt.claims', json_build_object('sub', a, 'role', 'authenticated')::text, true);
  begin
    perform public.film_save(family, film, 1, 'Stale update', watchlist, false);
    raise exception 'stale version was accepted';
  exception when sqlstate 'PT409' then null;
  end;

  perform set_config('request.jwt.claims', json_build_object('sub', outsider, 'role', 'authenticated')::text, true);
  assert not exists (select 1 from public.entries where id = film), 'other family cannot read the film';
  assert not exists (select 1 from public.film_choices where entry_id = film), 'other family cannot read choices';
  assert not has_table_privilege('authenticated', 'public.entries', 'INSERT,UPDATE,DELETE'),
    'direct writes to entries are disabled';
  assert not has_table_privilege('authenticated', 'public.film_choices', 'INSERT,UPDATE,DELETE'),
    'direct writes to choices are disabled';

  begin
    perform public.film_set_choice(family, film, day, true);
    raise exception 'other family set a choice';
  exception when sqlstate 'PT403' then null;
  end;
  begin
    perform public.film_save(family, film, 4, 'Outsider update', watchlist, false);
    raise exception 'other family edited the film';
  exception when sqlstate 'PT403' then null;
  end;
end;
$$;

rollback;
