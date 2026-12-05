-- Покупки, сделанные до этой миграции, уже находятся в истории.
alter table public.shopping_items
  add column purchased_visible boolean not null default false,
  add constraint shopping_items_purchased_visible_check
    check (not purchased_visible or state = 'purchased');

create function private.sync_shopping_purchase_visibility()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.state is distinct from old.state then
    new.purchased_visible := new.state = 'purchased';
  end if;
  return new;
end;
$$;
revoke all on function private.sync_shopping_purchase_visibility() from public, anon, authenticated;

create trigger sync_shopping_purchase_visibility
before update of state on public.shopping_items
for each row execute function private.sync_shopping_purchase_visibility();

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
     or not r.purchased_visible or r.purchased_at < now() - interval '2 minutes' then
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

create function public.shopping_return_purchased(p_id uuid, p_expected_version integer)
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
  if r.state = 'active' and r.version = p_expected_version + 1 then
    return r;
  end if;
  if r.state <> 'purchased' or not r.purchased_visible
     or r.version is distinct from p_expected_version then
    raise exception 'purchase changed' using errcode = 'PT409';
  end if;
  update public.purchase_history set voided_at = now(), voided_by = auth.uid()
  where household_id = r.household_id and shopping_item_id = r.id and voided_at is null;
  update public.shopping_items set
    state = 'active', purchased_by = null, purchased_at = null,
    updated_by = auth.uid(), updated_at = now(), version = version + 1
  where id = r.id
  returning * into r;
  return r;
end;
$$;

create function public.shopping_clear_purchased(p_household uuid, p_items jsonb)
returns uuid[]
language plpgsql security definer
set search_path = ''
as $$
declare cleared uuid[];
begin
  perform private.require_member(p_household);
  if p_items is null or jsonb_typeof(p_items) <> 'array' then
    raise exception 'expected an array of purchases' using errcode = '22023';
  end if;

  -- Обрабатываем только те версии покупок, которые пользователь видел при нажатии.
  with targets as (
    select item.id
    from public.shopping_items item
    where item.household_id = p_household and item.state = 'purchased'
      and item.purchased_visible and exists (
        select 1 from jsonb_to_recordset(p_items) as picked(id uuid, version integer)
        where picked.id = item.id and picked.version = item.version
      )
    order by item.id
    for update of item
  ), changed as (
    update public.shopping_items item set purchased_visible = false,
      updated_at = now(), updated_by = auth.uid(), version = item.version + 1
    from targets
    where item.id = targets.id
    returning item.id
  )
  select coalesce(array_agg(id), '{}'::uuid[]) into cleared from changed;
  return cleared;
end;
$$;

revoke all on function public.shopping_return_purchased(uuid, integer) from public, anon;
revoke all on function public.shopping_clear_purchased(uuid, jsonb) from public, anon;
grant execute on function public.shopping_return_purchased(uuid, integer) to authenticated;
grant execute on function public.shopping_clear_purchased(uuid, jsonb) to authenticated;
