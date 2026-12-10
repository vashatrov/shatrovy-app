# Shatrovs: personal journal reminders

No push is enabled without an explicit device opt-in. Time-of-day settings are
Europe/Moscow like the health journal, not the dashboard's 07:00 planner day.
Sleep and weight default to 13:00 and are independently configurable. An actual
measurement in the current calendar day suppresses that category at claim time.
If both are absent at a shared time the dispatcher combines them into one push.

## Production gate

1. Confirm a fresh encrypted production backup and run the complete local
   Supabase isolation suite (without copying production data). Never run
   fixture tests against production.
2. Apply the migration, then verify grants/RLS and inspect database advisors.
3. Generate one long-lived VAPID pair, configure Supabase Edge secrets
   `HEALTH_REMINDER_VAPID_PUBLIC`, `HEALTH_REMINDER_VAPID_PRIVATE`,
   `HEALTH_REMINDER_VAPID_SUBJECT` (an operational mailto: contact),
   and random 32+ byte `HEALTH_REMINDER_DISPATCH_SECRET`. Set the same
   dispatch secret in Vault as `health_reminder_dispatch_secret`.
   Do not log, commit, rotate casually, or expose private values.
4. Deploy `health-reminders` with gateway JWT verification disabled. GET shows
   only the public key; POST rejects all callers except the scheduled dispatcher
   with the separate secret. The push payload never includes recorded measurements.
5. Enable Supabase Cron and pg_net. Schedule the below command as the trusted
   administrator, once the function is configured and the device flow is ready.
   Honor the release checklist; verify against a home-screen install on a real
   iPhone, with the app backgrounded and screen locked. Record each expected
   push and negative case; an emulated UI is not a push delivery check.

```sql
select cron.schedule('private-health-reminders', '* * * * *', $$
  select net.http_post(
    url := 'https://sxntyvoclwbahrranoqf.supabase.co/functions/v1/health-reminders',
    headers := jsonb_build_object(
      'content-type', 'application/json',
      'x-reminder-secret', (select decrypted_secret from vault.decrypted_secrets
        where name = 'health_reminder_dispatch_secret' limit 1)),
    body := '{}'::jsonb,
    timeout_milliseconds := 20000
  )
  where exists (select from vault.decrypted_secrets where name = 'health_reminder_dispatch_secret');
  delete from public.private_reminder_dispatches where entry_day < current_date - 14;
$$);
```

Pause by unscheduling `private-health-reminders`; do not delete journal data.
A lost or ambiguous push is not retried automatically: claiming first avoids
duplicate iPhone banners under overlapping cron runs. Delivery status is counted
by the worker without logging health data or subscription URLs. A 404/410 from
Apple disconnects only the same endpoint, not a recently replaced device.
The first release targets a single subscribed iPhone per account and Apple
Declarative Web Push (iOS 18.4+, home-screen install). Tilda is untouched.
