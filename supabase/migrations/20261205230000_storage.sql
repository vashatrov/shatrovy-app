create table public.storage_place_types (
  id uuid primary key default gen_random_uuid(),
  household_id uuid not null references public.households(id),
  name text not null check (char_length(btrim(name)) between 1 and 120),
  unique (household_id, id)
);
create unique index storage_place_types_name on public.storage_place_types (household_id, lower(btrim(name)));

create table public.storage_rooms (
  id uuid primary key default gen_random_uuid(),
  household_id uuid not null references public.households(id),
  name text not null check (char_length(btrim(name)) between 1 and 120),
  unique (household_id, id)
);
create unique index storage_rooms_name on public.storage_rooms (household_id, lower(btrim(name)));

create table public.storage_places (
  id uuid primary key default gen_random_uuid(),
  household_id uuid not null references public.households(id),
  name text not null check (char_length(btrim(name)) between 1 and 120),
  type_id uuid not null,
  room_id uuid,
  size text not null default '' check (char_length(size) <= 120),
  note text not null default '' check (char_length(note) <= 2000),
  created_by uuid not null default auth.uid(),
  updated_by uuid not null default auth.uid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  archived_at timestamptz,
  version int not null default 1,
  unique (household_id, id),
  foreign key (household_id, type_id) references public.storage_place_types(household_id, id),
  foreign key (household_id, room_id) references public.storage_rooms(household_id, id),
  foreign key (household_id, created_by) references public.household_members(household_id, user_id),
  foreign key (household_id, updated_by) references public.household_members(household_id, user_id)
);
create unique index storage_places_name on public.storage_places (household_id, lower(btrim(name)));

create table public.storage_items (
  id uuid primary key default gen_random_uuid(),
  household_id uuid not null references public.households(id),
  title text not null check (char_length(btrim(title)) between 1 and 120),
  contents text not null default '' check (char_length(contents) <= 2000),
  quantity int check (quantity > 0),
  note text not null default '' check (char_length(note) <= 2000),
  owner_user_id uuid,
  current_place_id uuid,
  destination_place_id uuid,
  placed_on date not null default timezone('Europe/Moscow', now())::date,
  created_by uuid not null default auth.uid(),
  updated_by uuid not null default auth.uid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  archived_at timestamptz,
  version int not null default 1,
  check (destination_place_id is null or destination_place_id is distinct from current_place_id),
  foreign key (household_id, current_place_id) references public.storage_places(household_id, id) on delete set null (current_place_id),
  foreign key (household_id, destination_place_id) references public.storage_places(household_id, id) on delete set null (destination_place_id),
  foreign key (household_id, owner_user_id) references public.household_members(household_id, user_id),
  foreign key (household_id, created_by) references public.household_members(household_id, user_id),
  foreign key (household_id, updated_by) references public.household_members(household_id, user_id)
);
create index storage_items_current on public.storage_items(household_id, current_place_id);
create index storage_items_destination on public.storage_items(household_id, destination_place_id);

create function private.storage_stamp() returns trigger
language plpgsql set search_path = '' as $$
begin
  if tg_op = 'INSERT' then
    new.created_by := coalesce(auth.uid(), new.created_by);
    new.created_at := now();
    new.version := 1;
    new.archived_at := null;
  else
    if new.household_id <> old.household_id or new.id <> old.id then
      raise exception 'Нельзя изменить идентификатор записи';
    end if;
    new.created_by := old.created_by;
    new.created_at := old.created_at;
    new.version := old.version + 1;
    if new.archived_at is not null then
      new.archived_at := coalesce(old.archived_at, now());
    end if;
  end if;
  new.updated_by := coalesce(auth.uid(), new.updated_by);
  new.updated_at := now();
  return new;
end $$;

create function private.storage_item_place() returns trigger
language plpgsql set search_path = '' as $$
declare
  target uuid;
  check_current boolean;
  check_destination boolean;
begin
  if tg_op = 'INSERT' then
    check_current := true;
    check_destination := true;
    new.placed_on := timezone('Europe/Moscow', now())::date;
  else
    check_current := new.current_place_id is distinct from old.current_place_id;
    check_destination := new.destination_place_id is distinct from old.destination_place_id;
    new.placed_on := case when check_current and new.current_place_id is not null
      then timezone('Europe/Moscow', now())::date else old.placed_on end;
  end if;
  if new.current_place_id = new.destination_place_id then new.destination_place_id := null; end if;
  for target in select distinct id from unnest(array[
    case when check_current then new.current_place_id end,
    case when check_destination then new.destination_place_id end
  ]) as ids(id) where id is not null order by id loop
    perform 1 from public.storage_places
    where household_id = new.household_id and id = target and archived_at is null for share;
    if not found then raise exception 'Место недоступно для размещения'; end if;
  end loop;
  return new;
end $$;

create trigger storage_items_place before insert or update on public.storage_items
for each row execute function private.storage_item_place();
create trigger storage_items_stamp before insert or update on public.storage_items
for each row execute function private.storage_stamp();
create trigger storage_places_stamp before insert or update on public.storage_places
for each row execute function private.storage_stamp();

do $$
declare t text;
begin
  foreach t in array array['storage_place_types','storage_rooms','storage_places','storage_items'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('grant select, insert, update on public.%I to authenticated', t);
    execute format('create policy family_read on public.%I for select to authenticated using (private.is_household_member(household_id))', t);
    execute format('create policy family_insert on public.%I for insert to authenticated with check (private.is_household_member(household_id))', t);
    execute format('create policy family_update on public.%I for update to authenticated using (private.is_household_member(household_id)) with check (private.is_household_member(household_id))', t);
  end loop;
  foreach t in array array['storage_places','storage_items'] loop
    execute format('grant delete on public.%I to authenticated', t);
    execute format('create policy family_delete_archived on public.%I for delete to authenticated using (archived_at is not null and private.is_household_member(household_id))', t);
  end loop;
end $$;

insert into public.storage_place_types (household_id, name)
select h.id, names.name from public.households h
cross join (values ('Шкаф'), ('Ячейка'), ('Полка'), ('Коробка'), ('Другое')) names(name);
insert into public.storage_rooms (household_id, name)
select h.id, names.name from public.households h
cross join (values ('Прихожая'), ('Спальня'), ('Гостиная'), ('Кладовая')) names(name);

alter publication supabase_realtime add table public.storage_items, public.storage_places, public.storage_place_types, public.storage_rooms;
