import { createCalendarHandler } from './handler.ts'

const keys = JSON.parse(Deno.env.get('SUPABASE_PUBLISHABLE_KEYS') ?? '{}')
Deno.serve(createCalendarHandler({
  supabaseUrl: Deno.env.get('SUPABASE_URL') ?? '',
  publishableKey: keys.default ?? Deno.env.get('SUPABASE_ANON_KEY') ?? '',
  clientId: Deno.env.get('DASHBOARD_GOOGLE_CLIENT_ID') ?? '',
  clientSecret: Deno.env.get('DASHBOARD_GOOGLE_CLIENT_SECRET') ?? '',
  refreshToken: Deno.env.get('DASHBOARD_GOOGLE_REFRESH_TOKEN') ?? '',
}))
