create function private.delete_archived_film(p_household uuid, p_id uuid, p_version int)
returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null or not private.is_household_member(p_household) then
    raise exception 'Нет доступа' using errcode = '42501';
  end if;
  perform 1 from public.entries
  where household_id = p_household and id = p_id and section = 'films'
    and archived_at is not null and version = p_version
  for update;
  if not found then raise exception 'Фильм изменился или больше не в архиве' using errcode = '40001'; end if;

  delete from public.film_choices where household_id = p_household and entry_id = p_id;
  delete from public.film_personal_reviews where household_id = p_household and entry_id = p_id;
  delete from public.entries where household_id = p_household and id = p_id;
end $$;

revoke all on function private.delete_archived_film(uuid, uuid, int) from public, anon;
grant execute on function private.delete_archived_film(uuid, uuid, int) to authenticated;

create function public.film_delete_archived(p_household uuid, p_id uuid, p_version int)
returns void language sql security invoker set search_path = '' as $$
  select private.delete_archived_film(p_household, p_id, p_version)
$$;
revoke all on function public.film_delete_archived(uuid, uuid, int) from public, anon;
grant execute on function public.film_delete_archived(uuid, uuid, int) to authenticated;
