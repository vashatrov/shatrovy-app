-- Общие записи: первый раздел использует проверяемый payload для фильмов.
create table public.entries (
  id uuid primary key,
  household_id uuid not null references public.households(id),
  section text not null check (section = 'films'),
  title text not null check (char_length(btrim(title)) between 1 and 200),
  payload jsonb not null check (
    jsonb_typeof(payload) = 'object'
    and (payload - array['status', 'url', 'note']) = '{}'::jsonb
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
  ),
  created_by uuid not null,
  updated_by uuid not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  archived_at timestamptz,
  version int not null default 1,
  unique (household_id, id),
  foreign key (household_id, created_by) references public.household_members(household_id, user_id),
  foreign key (household_id, updated_by) references public.household_members(household_id, user_id)
);

create index entries_by_section on public.entries(household_id, section, updated_at desc, id);

create table public.film_choices (
  household_id uuid not null,
  entry_id uuid not null,
  user_id uuid not null,
  choice_date date not null,
  selected boolean not null,
  primary key (household_id, entry_id, user_id),
  foreign key (household_id, entry_id) references public.entries(household_id, id),
  foreign key (household_id, user_id) references public.household_members(household_id, user_id)
);

create index film_choices_by_date on public.film_choices(household_id, choice_date);

alter table public.entries enable row level security;
alter table public.film_choices enable row level security;
revoke all on public.entries, public.film_choices from public, anon, authenticated;
grant select on public.entries, public.film_choices to authenticated;

create policy entries_read on public.entries for select to authenticated
  using (private.is_household_member(household_id));
create policy film_choices_read on public.film_choices for select to authenticated
  using (private.is_household_member(household_id));

create function public.film_save(
  p_household uuid, p_id uuid, p_version int, p_title text, p_payload jsonb, p_archived boolean
)
returns public.entries
language plpgsql security definer set search_path = ''
as $$
declare
  actor uuid := (select auth.uid());
  saved public.entries;
begin
  if not private.is_household_member(p_household) then
    raise exception 'not a household member' using errcode = 'PT403';
  end if;

  if p_id is null or p_version is null or p_version < 0 or p_archived is null then
    raise exception 'invalid film command' using errcode = '22023';
  end if;

  if p_version = 0 then
    insert into public.entries (id, household_id, section, title, payload, created_by, updated_by, archived_at)
    values (p_id, p_household, 'films', btrim(p_title), p_payload, actor, actor,
      case when p_archived then now() end)
    on conflict (id) do nothing
    returning * into saved;

    if not found then
      select * into saved from public.entries
      where household_id = p_household and id = p_id and section = 'films'
        and created_by = actor;
      if not found then
        raise exception 'film cannot be created' using errcode = 'PT409';
      end if;
    end if;
    return saved;
  end if;

  update public.entries
    set title = btrim(p_title), payload = p_payload, updated_by = actor, updated_at = now(),
      archived_at = case when p_archived then coalesce(archived_at, now()) end,
      version = version + 1
  where household_id = p_household and id = p_id and section = 'films' and version = p_version
  returning * into saved;

  if not found then
    select * into saved from public.entries
    where household_id = p_household and id = p_id and section = 'films';
    if not found then
      raise exception 'film not found' using errcode = 'PT404';
    end if;
    -- Повтор после обрыва связи: уже сохранённое состояние можно вернуть клиенту.
    if saved.version <> p_version + 1 or saved.updated_by <> actor
      or saved.title is distinct from btrim(p_title) or saved.payload is distinct from p_payload
      or (saved.archived_at is not null) is distinct from p_archived then
      raise exception 'film changed' using errcode = 'PT409';
    end if;
  end if;
  return saved;
end;
$$;

create function public.film_set_choice(
  p_household uuid, p_id uuid, p_date date, p_selected boolean
)
returns void
language plpgsql security definer set search_path = ''
as $$
begin
  if not private.is_household_member(p_household) then
    raise exception 'not a household member' using errcode = 'PT403';
  end if;
  if p_date is distinct from (now() at time zone 'Europe/Moscow')::date then
    raise exception 'choice date changed' using errcode = 'PT409';
  end if;
  if p_selected is null then
    raise exception 'invalid choice' using errcode = '22023';
  end if;

  perform 1 from public.entries
  where household_id = p_household and id = p_id and section = 'films'
    and archived_at is null and payload->>'status' = 'watchlist'
  for share;
  if not found then
    raise exception 'film is no longer on the watchlist' using errcode = 'PT409';
  end if;

  insert into public.film_choices (household_id, entry_id, user_id, choice_date, selected)
  values (p_household, p_id, (select auth.uid()), p_date, p_selected)
  on conflict (household_id, entry_id, user_id) do update
    set choice_date = excluded.choice_date, selected = excluded.selected;
end;
$$;

revoke all on function public.film_save(uuid, uuid, int, text, jsonb, boolean) from public, anon;
revoke all on function public.film_set_choice(uuid, uuid, date, boolean) from public, anon;
grant execute on function public.film_save(uuid, uuid, int, text, jsonb, boolean) to authenticated;
grant execute on function public.film_set_choice(uuid, uuid, date, boolean) to authenticated;

alter publication supabase_realtime add table public.entries, public.film_choices;
