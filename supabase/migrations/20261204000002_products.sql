-- Шатровы: «Продукты» (документ №2 §5.6-5.8, §9; решения D6, P1-P5 в decisions/0002).
-- Каталог, активный список, история покупок.
-- Клиент только читает таблицы (RLS по членству). Любая запись идёт через
-- процедуры ниже: они проверяют членство, версию и делают повтор запроса безопасным.

-- Нормализация названия: без регистра, крайних и повторных пробелов (№3 §8.1).
create or replace function private.norm_name(t text)
returns text
language sql immutable
set search_path = ''
as $$ select lower(regexp_replace(btrim(coalesce(t, '')), '\s+', ' ', 'g')) $$;

-- Пустую строку превращаем в NULL, лишние пробелы убираем.
create or replace function private.clean(t text)
returns text
language sql immutable
set search_path = ''
as $$ select nullif(regexp_replace(btrim(coalesce(t, '')), '\s+', ' ', 'g'), '') $$;

grant execute on function private.norm_name(text) to authenticated;

-- product_catalog --------------------------------------------------------------
create table public.product_catalog (
  id uuid primary key default gen_random_uuid(),
  household_id uuid not null references public.households(id),
  name text not null check (length(btrim(name)) between 1 and 120),
  category text check (category is null or length(category) between 1 and 60),
  usual_quantity numeric(12,3) check (usual_quantity is null or usual_quantity > 0),
  usual_unit text check (usual_unit is null or length(usual_unit) between 1 and 30),
  note text check (note is null or length(note) <= 500),
  is_archived boolean not null default false,
  created_by uuid not null references auth.users(id),
  updated_by uuid not null references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  version integer not null default 1 check (version > 0),
  unique (household_id, id),
  foreign key (household_id, created_by) references public.household_members(household_id, user_id),
  foreign key (household_id, updated_by) references public.household_members(household_id, user_id)
);
create index product_catalog_name_idx
  on public.product_catalog (household_id, is_archived, private.norm_name(name));
create index product_catalog_category_idx on public.product_catalog (household_id, category);

-- shopping_items ---------------------------------------------------------------
-- state: active (нужно купить), purchased (куплено, есть история),
-- removed (убрали без покупки, в историю не попадает).
create table public.shopping_items (
  id uuid primary key,
  household_id uuid not null references public.households(id),
  catalog_product_id uuid,
  name_snapshot text not null check (length(btrim(name_snapshot)) between 1 and 120),
  category_snapshot text check (category_snapshot is null or length(category_snapshot) between 1 and 60),
  quantity numeric(12,3) check (quantity is null or quantity > 0),
  unit text check (unit is null or length(unit) between 1 and 30),
  note text check (note is null or length(note) <= 500),
  state text not null default 'active' check (state in ('active', 'purchased', 'removed')),
  added_by uuid not null references auth.users(id),
  added_at timestamptz not null default now(),
  updated_by uuid not null references auth.users(id),
  updated_at timestamptz not null default now(),
  purchased_by uuid references auth.users(id),
  purchased_at timestamptz,
  removed_by uuid references auth.users(id),
  removed_at timestamptz,
  version integer not null default 1 check (version > 0),
  unique (household_id, id),
  foreign key (household_id, catalog_product_id) references public.product_catalog(household_id, id),
  foreign key (household_id, added_by) references public.household_members(household_id, user_id),
  foreign key (household_id, updated_by) references public.household_members(household_id, user_id),
  foreign key (household_id, purchased_by) references public.household_members(household_id, user_id),
  foreign key (household_id, removed_by) references public.household_members(household_id, user_id),
  check (
    (state = 'active' and purchased_at is null and purchased_by is null and removed_at is null and removed_by is null)
    or (state = 'purchased' and purchased_at is not null and purchased_by is not null and removed_at is null and removed_by is null)
    or (state = 'removed' and removed_at is not null and removed_by is not null and purchased_at is null and purchased_by is null)
  )
);
create index shopping_items_state_idx on public.shopping_items (household_id, state, added_at desc);
create index shopping_items_name_idx on public.shopping_items (household_id, private.norm_name(name_snapshot));
create index shopping_items_catalog_idx on public.shopping_items (household_id, catalog_product_id);

-- purchase_history -------------------------------------------------------------
create table public.purchase_history (
  id uuid primary key default gen_random_uuid(),
  household_id uuid not null references public.households(id),
  shopping_item_id uuid not null,
  catalog_product_id uuid,
  name_snapshot text not null,
  category_snapshot text,
  quantity numeric(12,3),
  unit text,
  note_snapshot text,
  purchased_at timestamptz not null,
  purchased_by uuid not null references auth.users(id),
  -- Отмена случайной покупки (P2) не стирает строку, а помечает её.
  voided_at timestamptz,
  voided_by uuid references auth.users(id),
  check ((voided_at is null) = (voided_by is null)),
  unique (household_id, shopping_item_id),
  foreign key (household_id, shopping_item_id) references public.shopping_items(household_id, id),
  foreign key (household_id, catalog_product_id) references public.product_catalog(household_id, id),
  foreign key (household_id, purchased_by) references public.household_members(household_id, user_id)
);
create index purchase_history_date_idx on public.purchase_history (household_id, purchased_at desc) where voided_at is null;
create index purchase_history_name_idx on public.purchase_history (household_id, private.norm_name(name_snapshot));
create index purchase_history_catalog_idx on public.purchase_history (household_id, catalog_product_id);

-- Гранты и RLS: только чтение участником ------------------------------------------
revoke all on public.product_catalog, public.shopping_items, public.purchase_history from anon, authenticated;
grant select on public.product_catalog, public.shopping_items, public.purchase_history to authenticated;

alter table public.product_catalog enable row level security;
alter table public.shopping_items enable row level security;
alter table public.purchase_history enable row level security;

create policy catalog_select_member on public.product_catalog
  for select to authenticated using (private.is_household_member(household_id));
create policy shopping_select_member on public.shopping_items
  for select to authenticated using (private.is_household_member(household_id));
create policy history_select_member on public.purchase_history
  for select to authenticated using (private.is_household_member(household_id));
-- Политик на запись нет: изменения только процедурами ниже.

-- Общие проверки --------------------------------------------------------------------
-- Ошибки с кодами PostgREST: PT403 нет доступа, PT404 нет строки, PT409 конфликт версии.
create or replace function private.require_member(p_household uuid)
returns void
language plpgsql stable
set search_path = ''
as $$
begin
  if auth.uid() is null or not private.is_household_member(p_household) then
    raise exception 'not a household member' using errcode = 'PT403';
  end if;
end;
$$;

create or replace function private.check_qty_unit(p_qty numeric, p_unit text)
returns void
language plpgsql immutable
set search_path = ''
as $$
begin
  if p_qty is not null and p_qty <= 0 then
    raise exception 'quantity must be positive' using errcode = '22023';
  end if;
end;
$$;

-- Каталог: создать или изменить ------------------------------------------------------
-- p_expected_version NULL = создание (повтор с тем же id вернёт существующую строку).
create or replace function public.catalog_save(
  p_id uuid, p_household uuid, p_name text, p_category text,
  p_usual_quantity numeric, p_usual_unit text, p_note text,
  p_expected_version integer default null
)
returns public.product_catalog
language plpgsql security definer
set search_path = ''
as $$
declare
  r public.product_catalog;
  v_name text := private.clean(p_name);
begin
  perform private.require_member(p_household);
  if v_name is null then
    raise exception 'name is required' using errcode = '22023';
  end if;
  perform private.check_qty_unit(p_usual_quantity, p_usual_unit);

  select * into r from public.product_catalog where id = p_id for update;
  if not found then
    if p_expected_version is not null then
      raise exception 'catalog item not found' using errcode = 'PT404';
    end if;
    insert into public.product_catalog
      (id, household_id, name, category, usual_quantity, usual_unit, note, created_by, updated_by)
    values
      (p_id, p_household, v_name, private.clean(p_category), p_usual_quantity,
       private.clean(p_usual_unit), private.clean(p_note), auth.uid(), auth.uid())
    returning * into r;
    return r;
  end if;

  if r.household_id <> p_household then
    raise exception 'not a household member' using errcode = 'PT403';
  end if;
  if p_expected_version is null then
    return r; -- повтор запроса создания
  end if;
  if r.version <> p_expected_version then
    raise exception 'version conflict' using errcode = 'PT409';
  end if;
  update public.product_catalog set
    name = v_name,
    category = private.clean(p_category),
    usual_quantity = p_usual_quantity,
    usual_unit = private.clean(p_usual_unit),
    note = private.clean(p_note),
    updated_by = auth.uid(),
    updated_at = now(),
    version = version + 1
  where id = p_id
  returning * into r;
  return r;
end;
$$;

-- Каталог: архивировать или вернуть. Повтор безопасен.
create or replace function public.catalog_set_archived(p_id uuid, p_archived boolean)
returns public.product_catalog
language plpgsql security definer
set search_path = ''
as $$
declare r public.product_catalog;
begin
  select * into r from public.product_catalog where id = p_id for update;
  if not found then
    raise exception 'catalog item not found' using errcode = 'PT404';
  end if;
  perform private.require_member(r.household_id);
  if r.is_archived = p_archived then
    return r;
  end if;
  update public.product_catalog set
    is_archived = p_archived, updated_by = auth.uid(), updated_at = now(), version = version + 1
  where id = p_id
  returning * into r;
  return r;
end;
$$;

-- Список: добавить строку --------------------------------------------------------------
-- p_id генерирует клиент: повтор запроса с тем же id вернёт уже созданную строку.
-- p_catalog_id: строка из каталога (если позиция в архиве или из другого дома, связь не ставится).
-- p_save_to_catalog: для новой позиции создать запись каталога (или связать с существующей
-- позицией с тем же названием, чтобы не плодить дубли каталога, №3 §8.1).
create or replace function public.shopping_add(
  p_id uuid, p_household uuid, p_catalog_id uuid, p_name text, p_category text,
  p_quantity numeric, p_unit text, p_note text,
  p_save_to_catalog boolean default false, p_new_catalog_id uuid default null
)
returns public.shopping_items
language plpgsql security definer
set search_path = ''
as $$
declare
  r public.shopping_items;
  v_name text := private.clean(p_name);
  v_catalog uuid;
begin
  perform private.require_member(p_household);
  select * into r from public.shopping_items where id = p_id;
  if found then
    if r.household_id <> p_household then
      raise exception 'not a household member' using errcode = 'PT403';
    end if;
    return r; -- повтор запроса
  end if;
  if v_name is null then
    raise exception 'name is required' using errcode = '22023';
  end if;
  perform private.check_qty_unit(p_quantity, p_unit);

  if p_catalog_id is not null then
    select id into v_catalog from public.product_catalog
    where id = p_catalog_id and household_id = p_household and not is_archived;
  end if;

  if v_catalog is null and p_save_to_catalog then
    select id into v_catalog from public.product_catalog
    where household_id = p_household and not is_archived
      and private.norm_name(name) = private.norm_name(v_name)
    order by created_at
    limit 1;
    if v_catalog is null then
      insert into public.product_catalog
        (id, household_id, name, category, usual_quantity, usual_unit, note, created_by, updated_by)
      values
        (coalesce(p_new_catalog_id, gen_random_uuid()), p_household, v_name, private.clean(p_category),
         p_quantity, private.clean(p_unit), null, auth.uid(), auth.uid())
      returning id into v_catalog;
    end if;
  end if;

  insert into public.shopping_items
    (id, household_id, catalog_product_id, name_snapshot, category_snapshot, quantity, unit, note,
     added_by, updated_by)
  values
    (p_id, p_household, v_catalog, v_name, private.clean(p_category), p_quantity,
     private.clean(p_unit), private.clean(p_note), auth.uid(), auth.uid())
  returning * into r;
  return r;
end;
$$;

-- Список: изменить активную строку (название, категория, количество, единица, примечание).
create or replace function public.shopping_update(
  p_id uuid, p_expected_version integer, p_name text, p_category text,
  p_quantity numeric, p_unit text, p_note text
)
returns public.shopping_items
language plpgsql security definer
set search_path = ''
as $$
declare
  r public.shopping_items;
  v_name text := private.clean(p_name);
begin
  select * into r from public.shopping_items where id = p_id for update;
  if not found then
    raise exception 'item not found' using errcode = 'PT404';
  end if;
  perform private.require_member(r.household_id);
  if r.state <> 'active' or r.version <> p_expected_version then
    raise exception 'version conflict' using errcode = 'PT409';
  end if;
  if v_name is null then
    raise exception 'name is required' using errcode = '22023';
  end if;
  perform private.check_qty_unit(p_quantity, p_unit);
  update public.shopping_items set
    name_snapshot = v_name,
    category_snapshot = private.clean(p_category),
    quantity = p_quantity,
    unit = private.clean(p_unit),
    note = private.clean(p_note),
    updated_by = auth.uid(),
    updated_at = now(),
    version = version + 1
  where id = p_id
  returning * into r;
  return r;
end;
$$;

-- Список: убрать без покупки (P1). Повтор безопасен; купленную строку убрать нельзя.
create or replace function public.shopping_remove(p_id uuid)
returns public.shopping_items
language plpgsql security definer
set search_path = ''
as $$
declare r public.shopping_items;
begin
  select * into r from public.shopping_items where id = p_id for update;
  if not found then
    raise exception 'item not found' using errcode = 'PT404';
  end if;
  perform private.require_member(r.household_id);
  if r.state = 'removed' then
    return r;
  end if;
  if r.state = 'purchased' then
    raise exception 'already purchased' using errcode = 'PT409';
  end if;
  update public.shopping_items set
    state = 'removed', removed_by = auth.uid(), removed_at = now(),
    updated_by = auth.uid(), updated_at = now(), version = version + 1
  where id = p_id
  returning * into r;
  return r;
end;
$$;

-- Покупка: атомарно, повтор не создаёт второе событие (№2 §5.8).
-- Версию не сверяем намеренно: если второй участник поменял количество,
-- покупка всё равно проходит и фиксирует актуальное количество.
create or replace function public.shopping_purchase(p_id uuid)
returns public.purchase_history
language plpgsql security definer
set search_path = ''
as $$
declare
  r public.shopping_items;
  h public.purchase_history;
  v_now timestamptz := now();
begin
  select * into r from public.shopping_items where id = p_id for update;
  if not found then
    raise exception 'item not found' using errcode = 'PT404';
  end if;
  perform private.require_member(r.household_id);
  if r.state = 'purchased' then
    select * into h from public.purchase_history
    where household_id = r.household_id and shopping_item_id = r.id;
    return h;
  end if;
  if r.state = 'removed' then
    raise exception 'item was removed' using errcode = 'PT409';
  end if;
  insert into public.purchase_history
    (household_id, shopping_item_id, catalog_product_id, name_snapshot, category_snapshot,
     quantity, unit, note_snapshot, purchased_at, purchased_by)
  values
    (r.household_id, r.id, r.catalog_product_id, r.name_snapshot, r.category_snapshot,
     r.quantity, r.unit, r.note, v_now, auth.uid())
  on conflict (household_id, shopping_item_id) do update set
    catalog_product_id = excluded.catalog_product_id,
    name_snapshot = excluded.name_snapshot,
    category_snapshot = excluded.category_snapshot,
    quantity = excluded.quantity,
    unit = excluded.unit,
    note_snapshot = excluded.note_snapshot,
    purchased_at = excluded.purchased_at,
    purchased_by = excluded.purchased_by,
    voided_at = null,
    voided_by = null
  returning * into h;
  update public.shopping_items set
    state = 'purchased', purchased_by = auth.uid(), purchased_at = v_now,
    updated_by = auth.uid(), updated_at = v_now, version = version + 1
  where id = p_id;
  return h;
end;
$$;

-- Отмена случайной покупки (P2): только тот, кто отметил, и только в течение 2 минут.
-- Событие истории помечается voided_at и в интерфейсе не показывается.
-- После 2 минут история неизменяема. Повтор безопасен.
create or replace function public.shopping_undo_purchase(p_id uuid)
returns public.shopping_items
language plpgsql security definer
set search_path = ''
as $$
declare r public.shopping_items;
begin
  select * into r from public.shopping_items where id = p_id for update;
  if not found then
    raise exception 'item not found' using errcode = 'PT404';
  end if;
  perform private.require_member(r.household_id);
  if r.state = 'active' then
    return r;
  end if;
  if r.state <> 'purchased' or r.purchased_by <> auth.uid()
     or r.purchased_at < now() - interval '2 minutes' then
    raise exception 'undo is no longer possible' using errcode = 'PT409';
  end if;
  update public.purchase_history set voided_at = now(), voided_by = auth.uid()
  where household_id = r.household_id and shopping_item_id = r.id;
  update public.shopping_items set
    state = 'active', purchased_by = null, purchased_at = null,
    updated_by = auth.uid(), updated_at = now(), version = version + 1
  where id = p_id
  returning * into r;
  return r;
end;
$$;

-- Права на процедуры ------------------------------------------------------------------
revoke all on function private.require_member(uuid) from public, anon;
grant execute on function private.require_member(uuid) to authenticated;
revoke all on function private.check_qty_unit(numeric, text) from public, anon;
grant execute on function private.check_qty_unit(numeric, text) to authenticated;
revoke all on function private.clean(text) from public, anon;
grant execute on function private.clean(text) to authenticated;
revoke all on function private.norm_name(text) from public, anon;

do $$
declare f text;
begin
  foreach f in array array[
    'public.catalog_save(uuid, uuid, text, text, numeric, text, text, integer)',
    'public.catalog_set_archived(uuid, boolean)',
    'public.shopping_add(uuid, uuid, uuid, text, text, numeric, text, text, boolean, uuid)',
    'public.shopping_update(uuid, integer, text, text, numeric, text, text)',
    'public.shopping_remove(uuid)',
    'public.shopping_purchase(uuid)',
    'public.shopping_undo_purchase(uuid)'
  ] loop
    execute format('revoke all on function %s from public, anon', f);
    execute format('grant execute on function %s to authenticated', f);
  end loop;
end $$;

-- Realtime: второй телефон видит изменения за секунды (RLS действует и здесь).
alter publication supabase_realtime add table public.product_catalog, public.shopping_items, public.purchase_history;
