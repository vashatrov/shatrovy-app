-- Food can be deleted by its journal owner, not by a household member.
-- private_food_reminders.meal_id already cascades only for that meal.
grant delete on public.private_health_entries to authenticated;

create policy "Journal owner can delete food"
  on public.private_health_entries for delete to authenticated
  using (
    kind = 'food'
    and owner_id = (select auth.uid())
    and exists (
      select 1 from public.private_dashboards d where d.owner_id = (select auth.uid())
    )
  );
