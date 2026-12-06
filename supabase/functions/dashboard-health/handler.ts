type Property = { id: string; type: string; number?: number | null; date?: { start: string }; select?: { name: string } }
type Fields = Record<string, Property>
type NotionPage = { properties: Fields }
type PageResponse = { results: NotionPage[]; has_more: boolean; next_cursor: string | null }
type Reading = { d: string; v?: number; km?: number; seconds?: number; paceSeconds?: number; bed?: number; wake?: number; state?: string }
type Snapshot = { status: 'ok'; updatedAt: string; readings: Reading[] } | { status: 'unavailable' }

const sourceFields = {
  weight: { 'Дата': 'date', 'Вес': 'number' },
  sleep: { 'Дата': 'date', 'Лег': 'number', 'Встал': 'number', 'Время, час': 'number', 'Состояние': 'select' },
  run: { 'Дата': 'date', 'Дистанция, км': 'number', 'Время, мин': 'number', 'Темп, мин/км': 'number' },
}
type Metric = keyof typeof sourceFields
const metrics = Object.keys(sourceFields) as Metric[]
const origins = new Set(['https://shatrovphoto.ru', 'https://www.shatrovphoto.ru'])
const DAY_MS = 86400000
const CACHE_MS = 120000
const moscowDay = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Moscow' })

type Configuration = { supabaseUrl: string; publishableKey: string; notionToken: string; sourceIds: Partial<Record<Metric, string>> }
type Dependencies = { fetch?: typeof fetch; now?: () => number; wait?: (ms: number) => Promise<void> }

function numberProperty(fields: Fields, key: string) {
  const value = fields[key]?.number
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 ? value : undefined
}

export function clockUnits(value: number | undefined): number | undefined {
  if (value === undefined || !Number.isFinite(value) || value < 0) return
  const whole = Math.floor(value)
  const fraction = (value - whole) * 100
  const sub = Math.round(fraction)
  if (sub >= 60 || Math.abs(fraction - sub) > 0.00001) return
  return whole * 60 + sub
}

function hourValue(value: number | undefined) {
  return value !== undefined && value < 24 && clockUnits(value) !== undefined ? value : undefined
}

export function reading(metric: Metric, props: Fields): Reading | undefined {
  const d = props['Дата']?.date?.start?.slice(0, 10)
  if (!d || !/^\d{4}-\d{2}-\d{2}$/.test(d) || !Number.isFinite(Date.parse(d))) return
  if (metric === 'weight') {
    const v = numberProperty(props, 'Вес')
    if (v !== undefined && v > 0) return { d, v }
  } else if (metric === 'sleep') {
    const v = hourValue(numberProperty(props, 'Время, час'))
    if (v !== undefined && v > 0) {
      return {
        d, v, bed: hourValue(numberProperty(props, 'Лег')), wake: hourValue(numberProperty(props, 'Встал')),
        state: props['Состояние']?.select?.name?.slice(0, 120),
      }
    }
  } else {
    const km = numberProperty(props, 'Дистанция, км')
    if (km !== undefined && km > 0) {
      return { d, km, seconds: clockUnits(numberProperty(props, 'Время, мин')),
        paceSeconds: clockUnits(numberProperty(props, 'Темп, мин/км')) }
    }
  }
}

export function createHealthHandler(config: Configuration, { fetch: request = fetch, now = Date.now,
  wait = ms => new Promise(resolve => setTimeout(resolve, ms)) }: Dependencies = {}) {
  const cache = new Map<string, { expiresAt: number; value: Snapshot }>()
  const inFlight = new Map<string, Promise<Snapshot>>()
  const schemas = new Map<Metric, { expiresAt: number; fields: string[] }>()
  let nextNotionRequest = 0

  const http = (url: string, init?: RequestInit) =>
    request(url, { ...init, redirect: 'error', signal: AbortSignal.timeout(6000) })

  async function notion<T>(path: string, body?: unknown): Promise<T> {
    const scheduled = Math.max(now(), nextNotionRequest)
    nextNotionRequest = scheduled + 350
    if (scheduled > now()) await wait(scheduled - now())
    const response = await http('https://api.notion.com/v1/data_sources/' + path, {
      method: body === undefined ? 'GET' : 'POST',
      headers: { Authorization: 'Bearer ' + config.notionToken, 'Notion-Version': '2026-03-11',
        'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    })
    if (!response.ok) throw new Error('Notion request failed')
    return response.json()
  }

  async function loadMetric(metric: Metric, today: string): Promise<Snapshot> {
    const id = config.sourceIds[metric]
    if (!id || !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(id)) throw new Error('Unconfigured Notion source')
    let schema = schemas.get(metric)
    if (!schema || schema.expiresAt <= now()) {
      const { properties } = await notion<{ properties: Fields }>(id)
      const fields = Object.entries(sourceFields[metric]).map(([field, type]) => {
        const prop = properties[field]
        if (!prop?.id || prop.type !== type) throw new Error('Unexpected Notion property')
        // Some Notion property IDs are already URL encoded.
        return decodeURIComponent(prop.id)
      })
      schema = { fields, expiresAt: now() + 3600000 }
      schemas.set(metric, schema)
    }
    const query = new URLSearchParams()
    for (const id of schema.fields) query.append('filter_properties', id)
    const start = new Date(Date.parse(today) - 365 * DAY_MS).toISOString().slice(0, 10)
    const readings: Reading[] = []
    let cursor: string | null = null
    for (let page = 0; page < 15; page++) {
      const result: PageResponse = await notion<PageResponse>(
        id + '/query?' + query, {
          page_size: 100,
          ...(cursor ? { start_cursor: cursor } : {}),
          filter: { and: [
            { property: 'Дата', date: { on_or_after: start } },
            { property: 'Дата', date: { on_or_before: today } },
          ] },
          sorts: [{ property: 'Дата', direction: 'descending' }],
        },
      )
      for (const row of result.results) {
        const normalized = row.properties && reading(metric, row.properties)
        if (normalized && normalized.d >= start && normalized.d <= today) readings.push(normalized)
      }
      if (!result.has_more) {
        return { status: 'ok', updatedAt: new Date(now()).toISOString(), readings }
      }
      if (!result.next_cursor || result.next_cursor === cursor) break
      cursor = result.next_cursor
    }
    throw new Error('Incomplete Notion result')
  }

  function metricSnapshot(owner: string, metric: Metric) {
    const today = moscowDay.format(new Date(now()))
    const key = owner + ':' + metric
    const saved = cache.get(key)
    if (saved && saved.expiresAt > now()) return Promise.resolve(saved.value)
    const active = inFlight.get(key)
    if (active) return active
    const load = loadMetric(metric, today)
      .then(value => {
        cache.set(key, { value, expiresAt: now() + CACHE_MS })
        return value
      })
      .catch((): Snapshot => ({ status: 'unavailable' }))
      .finally(() => inFlight.delete(key))
    inFlight.set(key, load)
    return load
  }

  return async (req: Request) => {
    const origin = req.headers.get('Origin')
    const headers = { 'Cache-Control': 'private, no-store', Vary: 'Origin',
      ...(origin && origins.has(origin) ? { 'Access-Control-Allow-Origin': origin,
        'Access-Control-Allow-Headers': 'authorization, apikey, x-client-info, content-type',
        'Access-Control-Allow-Methods': 'POST, OPTIONS' } : {}) }
    const respond = (status: number, body: unknown) => Response.json(body, { status, headers })
    if (origin && !origins.has(origin)) return respond(403, { error: 'forbidden' })
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers })
    if (req.method !== 'POST') return respond(405, { error: 'method_not_allowed' })
    const authorization = req.headers.get('Authorization')
    if (!authorization || !/^Bearer [^\s]+$/i.test(authorization)) return respond(401, { error: 'unauthorized' })
    try {
      const authHeaders = { apikey: config.publishableKey, Authorization: authorization }
      const userResponse = await http(config.supabaseUrl + '/auth/v1/user', { headers: authHeaders })
      if (userResponse.status === 401 || userResponse.status === 403) return respond(401, { error: 'unauthorized' })
      if (!userResponse.ok) return respond(503, { error: 'unavailable' })
      const user: { id?: string } = await userResponse.json()
      if (!user.id || !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(user.id)) return respond(401, { error: 'unauthorized' })
      const gate = await http(config.supabaseUrl + '/rest/v1/private_dashboards?select=owner_id&owner_id=eq.' + user.id,
        { headers: authHeaders })
      if (!gate.ok) return respond(503, { error: 'unavailable' })
      const owners: { owner_id: string }[] = await gate.json()
      if (owners.length !== 1 || owners[0].owner_id !== user.id) return respond(403, { error: 'forbidden' })
      if (!config.notionToken) return respond(503, { error: 'unavailable' })
      const health = await Promise.all(metrics.map(async metric => [metric, await metricSnapshot(user.id!, metric)]))
      return respond(200, Object.fromEntries(health))
    } catch {
      return respond(503, { error: 'unavailable' })
    }
  }
}
