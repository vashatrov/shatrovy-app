alter table public.entries
  drop constraint entries_payload_check,
  add constraint entries_payload_check check (
    jsonb_typeof(payload) = 'object'
    and (payload - array['status', 'url', 'note', 'recommended_by', 'rating', 'review', 'kind', 'year', 'genres', 'description', 'poster']) = '{}'::jsonb
    and coalesce(payload->>'status' in ('watchlist', 'watched'), false)
    and (not (payload ? 'url') or (
      jsonb_typeof(payload->'url') = 'string'
      and char_length(payload->>'url') <= 2048
      and payload->>'url' ~* '^https?://[^[:space:]]+$'
    ))
    and (not (payload ? 'note') or (
      jsonb_typeof(payload->'note') = 'string'
      and char_length(payload->>'note') <= 2000
    ))
    and (not (payload ? 'recommended_by') or (
      jsonb_typeof(payload->'recommended_by') = 'string'
      and char_length(btrim(payload->>'recommended_by')) between 1 and 120
    ))
    and (not (payload ? 'review') or (
      jsonb_typeof(payload->'review') = 'string'
      and char_length(payload->>'review') <= 2000
    ))
    and (not (payload ? 'kind') or coalesce(payload->>'kind' in ('film', 'series'), false))
    and (not (payload ? 'year') or (jsonb_typeof(payload->'year') = 'number' and payload->>'year' ~ '^[1-9][0-9]{0,3}$'))
    and (not (payload ? 'genres') or (jsonb_typeof(payload->'genres') = 'array'
      and not jsonb_path_exists(payload, '$.genres[*] ? (@.type() != "string")')))
    and (not (payload ? 'description') or (jsonb_typeof(payload->'description') = 'string' and length(payload->>'description') <= 2000))
    and (not (payload ? 'poster') or (jsonb_typeof(payload->'poster') = 'string'
      and payload->>'poster' ~ ('^' || household_id::text || '/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$')))
    and (not (payload ? 'rating') or payload->'rating' in (
      '1'::jsonb, '2'::jsonb, '3'::jsonb, '4'::jsonb, '5'::jsonb,
      '6'::jsonb, '7'::jsonb, '8'::jsonb, '9'::jsonb, '10'::jsonb
    ))
  );

create table public.film_genres (
  household_id uuid not null references public.households(id),
  name text not null check (char_length(name) between 1 and 40 and name = btrim(name))
);
create unique index film_genres_name on public.film_genres (household_id, lower(name));
alter table public.film_genres enable row level security;
grant select, insert on public.film_genres to authenticated;
create policy film_genres_read on public.film_genres for select to authenticated
  using (private.is_household_member(household_id));
create policy film_genres_add on public.film_genres for insert to authenticated
  with check (private.is_household_member(household_id));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('film-posters', 'film-posters', false, 5242880, array['image/jpeg','image/png','image/webp','image/avif']);

create policy film_posters_read on storage.objects for select to authenticated
  using (bucket_id = 'film-posters' and case when name ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
    then private.is_household_member(split_part(name, '/', 1)::uuid) else false end);
create policy film_posters_add on storage.objects for insert to authenticated
  with check (bucket_id = 'film-posters' and case when name ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
    then private.is_household_member(split_part(name, '/', 1)::uuid) else false end);

create table public.film_personal_reviews (
  household_id uuid not null,
  entry_id uuid not null,
  user_id uuid not null default auth.uid(),
  rating int check (rating between 1 and 10),
  note text check (length(note) <= 2000),
  primary key (household_id, entry_id, user_id),
  foreign key (household_id, entry_id) references public.entries(household_id, id),
  foreign key (household_id, user_id) references public.household_members(household_id, user_id)
);
alter table public.film_personal_reviews enable row level security;
grant select, insert on public.film_personal_reviews to authenticated;
grant update (rating, note) on public.film_personal_reviews to authenticated;
create policy film_reviews_read on public.film_personal_reviews for select to authenticated
  using (private.is_household_member(household_id));
create policy film_reviews_add on public.film_personal_reviews for insert to authenticated
  with check (private.is_household_member(household_id) and user_id = (select auth.uid()));
create policy film_reviews_edit on public.film_personal_reviews for update to authenticated
  using (private.is_household_member(household_id) and user_id = (select auth.uid()))
  with check (private.is_household_member(household_id) and user_id = (select auth.uid()));

create function public.film_mark_watched(
  p_household uuid, p_id uuid, p_version int, p_title text, p_payload jsonb,
  p_rating int, p_note text
) returns void language plpgsql security invoker set search_path = '' as $$
begin
  perform public.film_save(p_household, p_id, p_version, p_title,
    p_payload || '{"status":"watched"}'::jsonb, false);
  insert into public.film_personal_reviews (household_id, entry_id, user_id, rating, note)
    values (p_household, p_id, auth.uid(), p_rating, p_note)
    on conflict (household_id, entry_id, user_id)
    do update set rating = excluded.rating, note = excluded.note;
end;
$$;
revoke all on function public.film_mark_watched(uuid, uuid, int, text, jsonb, int, text) from public, anon;
grant execute on function public.film_mark_watched(uuid, uuid, int, text, jsonb, int, text) to authenticated;
