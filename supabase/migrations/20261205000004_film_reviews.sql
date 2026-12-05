-- Расширяем payload фильмов, не меняя существующие записи.
alter table public.entries
  drop constraint entries_payload_check,
  add constraint entries_payload_check check (
    jsonb_typeof(payload) = 'object'
    and (payload - array['status', 'url', 'note', 'recommended_by', 'rating', 'review']) = '{}'::jsonb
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
    and (not (payload ? 'rating') or payload->'rating' in (
      '1'::jsonb, '2'::jsonb, '3'::jsonb, '4'::jsonb, '5'::jsonb,
      '6'::jsonb, '7'::jsonb, '8'::jsonb, '9'::jsonb, '10'::jsonb
    ))
  );
