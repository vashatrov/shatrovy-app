type Configuration = {
  supabaseUrl: string
  publishableKey: string
  clientId: string
  clientSecret: string
  refreshToken: string
}
type Dependencies = { fetch?: typeof fetch; now?: () => number }
type GoogleEvent = {
  id?: string
  status?: string
  summary?: string
  start?: { date?: string; dateTime?: string }
  end?: { date?: string; dateTime?: string }
  htmlLink?: string
  description?: string
  location?: string
}
type CalendarEvent = { id: string; title: string; start: string; end: string; url?: string; description?: string; location?: string }
type CalendarWindow = { day: string; events: CalendarEvent[]; updatedAt: string }

const origins = new Set(['https://shatrovphoto.ru', 'https://www.shatrovphoto.ru'])
const DAY_MS = 86400000
const CACHE_MS = 60000
const moscowDay = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Moscow' })
const calendarEndpoint = 'https://www.googleapis.com/calendar/v3/calendars/primary/events'
const tokenEndpoint = 'https://oauth2.googleapis.com/token'

function calendarLink(value: string | undefined) {
  if (!value) return
  try {
    const url = new URL(value)
    if (url.protocol !== 'https:' || !url.pathname.startsWith('/calendar/')) return
    if (url.hostname === 'www.google.com') url.hostname = 'calendar.google.com'
    if (url.hostname === 'calendar.google.com' && !url.username && !url.password) return url.href
  } catch {
    return
  }
}

function calendarText(value: string | undefined, limit: number) {
  return value?.replace(/<(?:br\s*\/?|\/(?:p|div|li))>/gi, '\n')
    .replace(/<[^>]*>/g, '')
    .replace(/&(?:nbsp|amp|lt|gt|quot|#39);/g, match =>
      ({ '&nbsp;': ' ', '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'" })[match]!)
    .trim().slice(0, limit) || undefined
}

function normalize(event: GoogleEvent): CalendarEvent | undefined {
  if (!event.id || event.status === 'cancelled') return
  const allDay = Boolean(event.start?.date && event.end?.date)
  const start = allDay ? event.start?.date : event.start?.dateTime
  const end = allDay ? event.end?.date : event.end?.dateTime
  if (!start || !end || !Number.isFinite(Date.parse(start)) || !Number.isFinite(Date.parse(end)) ||
    Date.parse(end) <= Date.parse(start)) return
  return {
    id: event.id, title: calendarText(event.summary, 240) ?? 'Событие без названия',
    start: allDay ? start : new Date(start).toISOString(),
    end: allDay ? end : new Date(end).toISOString(),
    url: calendarLink(event.htmlLink),
    description: calendarText(event.description, 1000),
    location: calendarText(event.location, 160),
  }
}

export function createCalendarHandler(config: Configuration, { fetch: request = fetch, now = Date.now }: Dependencies = {}) {
  let access: { token: string; expiresAt: number } | undefined
  let refreshing: Promise<string> | undefined
  const calendars = new Map<string, { value: CalendarWindow; expiresAt: number }>()
  const inFlight = new Map<string, Promise<CalendarWindow>>()
  const http = (url: string, init?: RequestInit) =>
    request(url, { ...init, redirect: 'error', signal: AbortSignal.timeout(6000) })

  async function refreshAccess() {
    const response = await http(tokenEndpoint, {
      method: 'POST',
      body: new URLSearchParams({
        client_id: config.clientId,
        client_secret: config.clientSecret,
        refresh_token: config.refreshToken,
        grant_type: 'refresh_token',
      }),
    })
    if (!response.ok) throw new Error('Google authorization failed')
    const data: { access_token?: string; expires_in?: number } = await response.json()
    if (!data.access_token || !Number.isFinite(data.expires_in) || data.expires_in! <= 0) {
      throw new Error('Invalid Google token response')
    }
    access = { token: data.access_token, expiresAt: now() + Math.max(0, data.expires_in! - 60) * 1000 }
    return access.token
  }

  function accessToken(rejected?: string): Promise<string> {
    if (access && access.token !== rejected && access.expiresAt > now()) return Promise.resolve(access.token)
    if (refreshing) return refreshing
    refreshing = refreshAccess().finally(() => { refreshing = undefined })
    return refreshing
  }

  async function list(day: string): Promise<CalendarWindow> {
    const endDay = new Date(Date.parse(day) + 2 * DAY_MS).toISOString().slice(0, 10)
    const query = new URLSearchParams({
      timeMin: day + 'T00:00:00+03:00', timeMax: endDay + 'T00:00:00+03:00', timeZone: 'Europe/Moscow',
      singleEvents: 'true', showDeleted: 'false', orderBy: 'startTime', maxResults: '100',
      fields: 'nextPageToken,items(id,status,summary,start(date,dateTime),end(date,dateTime),htmlLink,description,location)',
    })
    const events = new Map<string, CalendarEvent>()
    let token = await accessToken()
    let retried = false
    for (let page = 0; page < 10; page++) {
      const url = calendarEndpoint + '?' + query
      const getPage = () => http(url, { headers: { Authorization: 'Bearer ' + token } })
      let response = await getPage()
      if (response.status === 401 && !retried) {
        retried = true
        token = await accessToken(token)
        response = await getPage()
      }
      if (!response.ok) throw new Error('Calendar unavailable')
      const data: { items?: GoogleEvent[]; nextPageToken?: string } = await response.json()
      for (const event of data.items ?? []) {
        const row = normalize(event)
        if (row) events.set(row.id, row)
      }
      if (!data.nextPageToken) return { day, events: [...events.values()], updatedAt: new Date(now()).toISOString() }
      if (data.nextPageToken === query.get('pageToken')) break
      query.set('pageToken', data.nextPageToken)
    }
    throw new Error('Incomplete Google Calendar result')
  }

  function calendarFor(owner: string) {
    // Match the dashboard's 07:00 Moscow boundary.
    const day = moscowDay.format(new Date(now() - 7 * 3600000))
    const cached = calendars.get(owner)
    if (cached?.value.day === day && cached.expiresAt > now()) return Promise.resolve(cached.value)
    const key = owner + ':' + day
    const active = inFlight.get(key)
    if (active) return active
    const load = list(day).then(value => {
      calendars.set(owner, { value, expiresAt: now() + CACHE_MS })
      return value
    }).finally(() => inFlight.delete(key))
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
      if (!config.clientId || !config.clientSecret || !config.refreshToken) return respond(503, { error: 'unavailable' })
      return respond(200, await calendarFor(user.id))
    } catch {
      return respond(503, { error: 'unavailable' })
    }
  }
}
