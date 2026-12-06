import { createHealthHandler } from './handler.ts'

const keys = JSON.parse(Deno.env.get('SUPABASE_PUBLISHABLE_KEYS') ?? '{}')
Deno.serve(createHealthHandler({
  supabaseUrl: Deno.env.get('SUPABASE_URL') ?? '',
  publishableKey: keys.default ?? Deno.env.get('SUPABASE_ANON_KEY') ?? '',
  sourceIds: JSON.parse(Deno.env.get('DASHBOARD_NOTION_SOURCES') ?? '{}'),
  notionToken: Deno.env.get('DASHBOARD_NOTION_READ_TOKEN') ?? '',
}))
