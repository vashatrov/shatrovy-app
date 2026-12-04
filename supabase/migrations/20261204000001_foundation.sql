-- Шатровы: foundation (документ №2 §11 этап 1, решения D4, D5, D13, D14)
-- households, profiles, household_members, проверка членства, RLS.
-- Публичной регистрации в household нет: участники добавляются доверенной
-- процедурой private.add_household_member (только из SQL-консоли/миграции).

create schema if not exists private;
revoke all on schema private from public, anon;
-- RLS вызывает private.is_household_member от имени authenticated (D14).
grant usage on schema private to authenticated;

-- households -----------------------------------------------------------------
create table public.households (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(btrim(name)) > 0),
  created_at timestamptz not null default now(),
  created_by uuid references auth.users(id)
);

-- profiles -------------------------------------------------------------------
create table public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text check (display_name is null or length(btrim(display_name)) between 1 and 60),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- household_members -----------------------------------------------------------
create table public.household_members (
  household_id uuid not null references public.households(id),
  user_id uuid not null references auth.users(id),
  role text not null default 'member' check (role = 'member'),
  joined_at timestamptz not null default now(),
  invited_by uuid references auth.users(id),
  revoked_at timestamptz,
  primary key (household_id, user_id)
);
create index household_members_user_idx
  on public.household_members(user_id, household_id);

-- Проверка членства: security definer, чтобы не было рекурсии RLS.
create or replace function private.is_household_member(target_household uuid)
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.household_members hm
    where hm.household_id = target_household
      and hm.user_id = (select auth.uid())
      and hm.revoked_at is null
  );
$$;
revoke all on function private.is_household_member(uuid) from public, anon;
grant execute on function private.is_household_member(uuid) to authenticated;

-- Не больше двух активных участников (D5).
create or replace function private.enforce_member_limit()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.revoked_at is null and (
    select count(*) from public.household_members hm
    where hm.household_id = new.household_id
      and hm.revoked_at is null
      and hm.user_id <> new.user_id
  ) >= 2 then
    raise exception 'household % already has 2 active members', new.household_id
      using errcode = 'check_violation';
  end if;
  return new;
end;
$$;
create trigger household_members_limit
  before insert or update of revoked_at on public.household_members
  for each row execute function private.enforce_member_limit();

-- Профиль создаётся автоматически при создании пользователя в Auth.
create or replace function private.handle_new_user()
returns trigger
language plpgsql security definer
set search_path = ''
as $$
begin
  insert into public.profiles (user_id) values (new.id)
  on conflict (user_id) do nothing;
  return new;
end;
$$;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function private.handle_new_user();

-- updated_at профиля и неизменность user_id.
create or replace function private.touch_profile()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.user_id <> old.user_id then
    raise exception 'user_id is immutable';
  end if;
  new.updated_at := now();
  new.created_at := old.created_at;
  return new;
end;
$$;
create trigger profiles_touch
  before update on public.profiles
  for each row execute function private.touch_profile();

-- Доверенные процедуры (не доступны клиентам) ----------------------------------
create or replace function private.create_household(p_name text)
returns uuid
language sql
set search_path = ''
as $$
  insert into public.households (name) values (p_name) returning id;
$$;

create or replace function private.add_household_member(p_household uuid, p_user uuid, p_display_name text)
returns void
language plpgsql
set search_path = ''
as $$
begin
  insert into public.household_members (household_id, user_id)
  values (p_household, p_user);
  insert into public.profiles (user_id, display_name)
  values (p_user, p_display_name)
  on conflict (user_id) do update set display_name = excluded.display_name;
end;
$$;
revoke all on function private.create_household(text) from public, anon, authenticated;
revoke all on function private.add_household_member(uuid, uuid, text) from public, anon, authenticated;

-- Гранты: anon не трогает семейные таблицы вообще ------------------------------
revoke all on public.households, public.profiles, public.household_members from anon;
revoke all on public.households, public.profiles, public.household_members from authenticated;
grant select on public.households to authenticated;
grant select on public.household_members to authenticated;
grant select on public.profiles to authenticated;
grant update (display_name) on public.profiles to authenticated;

-- RLS ------------------------------------------------------------------------
alter table public.households enable row level security;
alter table public.profiles enable row level security;
alter table public.household_members enable row level security;

create policy household_read_member on public.households
  for select to authenticated
  using (private.is_household_member(id));

create policy members_read_same_household on public.household_members
  for select to authenticated
  using (private.is_household_member(household_id));
-- Нет INSERT/UPDATE/DELETE политик: членство меняет только доверенная процедура.

create policy profile_read_self_or_peer on public.profiles
  for select to authenticated
  using (
    user_id = (select auth.uid())
    or exists (
      select 1 from public.household_members theirs
      where theirs.user_id = profiles.user_id
        and theirs.revoked_at is null
        and private.is_household_member(theirs.household_id)
    )
  );

create policy profile_update_self on public.profiles
  for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));
