import { createSleepHandler, journalWriter } from './handler.ts'

Deno.serve(createSleepHandler({
  tokenHash: Deno.env.get('SHORTCUT_SLEEP_TOKEN_SHA256') ?? '',
  write: journalWriter({
    origin: Deno.env.get('SUPABASE_URL') ?? '',
    serviceKey: Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
    owner: Deno.env.get('SHORTCUT_SLEEP_OWNER_ID') ?? '',
  }),
}))
