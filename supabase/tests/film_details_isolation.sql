begin;
do $$
declare
  a uuid := gen_random_uuid();
  b uuid := gen_random_uuid();
  outsider uuid := gen_random_uuid();
  family uuid;
  another_family uuid;
  film uuid := gen_random_uuid();
  poster text;
  affected integer;
begin
  insert into auth.users (id, email, aud, role)
  select id, id::text || '@test.invalid', 'authenticated', 'authenticated'
    from unnest(array[a,b,outsider]) as users(id);
  family := private.create_household('Test film details');
  another_family := private.create_household('Other film details');
  perform private.add_household_member(family, a, 'A');
  perform private.add_household_member(family, b, 'B');
  perform private.add_household_member(another_family, outsider, 'Other');
  poster := family::text || '/' || film::text;
  execute 'set local role authenticated';
  perform set_config('request.jwt.claims', json_build_object('sub',a,'role','authenticated')::text,true);
  insert into public.film_genres values (family, 'Нуар');
  insert into storage.objects (bucket_id, name) values ('film-posters', poster);
  perform public.film_save(family, film, 0, 'Film', '{"status":"watchlist","kind":"film","year":2021,"genres":["Нуар"]}', false);
  perform public.film_mark_watched(family,film,1,'Film','{"status":"watchlist"}',8,'A review');
  perform set_config('request.jwt.claims', json_build_object('sub',b,'role','authenticated')::text,true);
  assert exists (select 1 from public.film_genres where household_id = family);
  assert exists (select 1 from storage.objects where bucket_id = 'film-posters' and name = poster);
  update public.film_personal_reviews set rating = 7 where entry_id = film and user_id = a;
  get diagnostics affected = row_count;
  assert affected = 0;
  insert into public.film_personal_reviews (household_id,entry_id,rating) values (family,film,9);
  assert (select count(*) from public.film_personal_reviews where entry_id = film) = 2;
  perform set_config('request.jwt.claims', json_build_object('sub',outsider,'role','authenticated')::text,true);
  assert not exists (select 1 from public.film_genres where household_id = family);
  assert not exists (select 1 from public.film_personal_reviews where entry_id = film);
  assert not exists (select 1 from storage.objects where bucket_id = 'film-posters' and name = poster);
  begin
    insert into public.film_genres values (family, 'Чужой жанр');
    raise exception 'Outsider created a genre';
  exception when insufficient_privilege then null;
  end;
  begin
    insert into storage.objects (bucket_id,name) values ('film-posters',family::text || '/' || gen_random_uuid());
    raise exception 'Outsider uploaded a poster';
  exception when insufficient_privilege then null;
  end;
  execute 'reset role';
end $$;
rollback;
