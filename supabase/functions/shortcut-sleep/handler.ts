type Fields = { bed: string; wake: string; dur: string; state?: string; note?: string }
type Entry = { date: string; fields: Fields }
type Outcome = 'created' | 'already_recorded' | 'unavailable'
const encoder = new TextEncoder()
const tokenPattern = /^[a-f0-9]{64}$/

export const sha256 = async (value: string) => Array.from(
  new Uint8Array(await crypto.subtle.digest('SHA-256', encoder.encode(value))),
  byte => byte.toString(16).padStart(2, '0'),
).join('')

function clock(value: unknown, duration = false) {
  if (typeof value !== 'number' && typeof value !== 'string') return
  const match = /^(\d{1,2})(?:\.(\d{1,2}))?$/.exec(String(value))
  if (!match) return
  const h = Number(match[1]), m = Number((match[2] ?? '').padEnd(2, '0'))
  if (h > 23 || m > 59 || (duration && h + m === 0)) return
  return (duration ? String(h) : String(h).padStart(2, '0')) + ':' + String(m).padStart(2, '0')
}
// Preserve the existing iPhone command's body. Only its known sleep fields are read;
// the former Notion parent, owner or any other request metadata never determines the destination.
function sleepInput(raw: unknown) {
  const obj = (v: unknown): Record<string, unknown> =>
    v && typeof v === 'object' && !Array.isArray(v) ? v as Record<string, unknown> : {}
  const x = obj(raw)
  if (!Object.hasOwn(x, 'properties')) return x
  const p = obj(x.properties)
  const rich = obj(p['Комментарий']).rich_text
  return {
    date: obj(obj(p['Дата']).date).start,
    bed: obj(p['Лег']).number ?? obj(p['Лёг']).number,
    wake: obj(p['Встал']).number,
    duration: obj(p['Время, час']).number,
    state: obj(obj(p['Состояние']).select).name,
    note: Array.isArray(rich) ? obj(obj(rich[0]).text).content : undefined,
  }
}

type InputIssue = 'shape' | 'date' | 'bed' | 'wake' | 'duration' | 'equal_clocks' | 'state' | 'note'
function checkEntry(raw: unknown): Entry | InputIssue {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return 'shape'
  const x = sleepInput(raw)
  const date = x.date
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return 'date'
  const day = Date.parse(date + 'T12:00:00Z')
  if (!Number.isFinite(day) || new Date(day).toISOString().slice(0, 10) !== date || date < '2000-01-01') return 'date'
  const bed = clock(x.bed), wake = clock(x.wake), dur = clock(x.duration, true)
  if (!bed) return 'bed'
  if (!wake) return 'wake'
  if (!dur) return 'duration'
  if (bed === wake) return 'equal_clocks'
  if (x.state != null && (typeof x.state !== 'string' || x.state.length > 180)) return 'state'
  if (x.note != null && (typeof x.note !== 'string' || x.note.length > 7000)) return 'note'
  const fields: Fields = { bed, wake, dur }
  if (typeof x.state === 'string' && x.state.trim()) fields.state = x.state.trim()
  if (typeof x.note === 'string' && x.note.trim()) fields.note = x.note.trim()
  return { date, fields }
}

export function normalize(raw: unknown): Entry | undefined {
  const checked = checkEntry(raw)
  return typeof checked === 'string' ? undefined : checked
}

function parseBody(json: string): unknown {
  try { return JSON.parse(json) } catch (originalError) {
    // Older Shortcuts builds interpolate these three clock strings unquoted in a Text action.
    // 08.05, 8,05, or 08:05 are not JSON numbers. Repair only those known fields in the
    // legacy envelope, before the same strict date and clock validation. Never fill gaps.
    if (!/^\s*\{\s*"parent"\s*:\s*\{\s*"database_id"\s*:\s*"[a-f\d-]{32,36}"\s*\}\s*,\s*"properties"\s*:/i.test(json)) throw originalError
    const repaired = json.replace(
      /("(?:Лег|Лёг|Встал|Время, час)"\s*:\s*\{\s*"number"\s*:\s*)(\d{1,2}(?:[.,:]\d{1,2})?)?(\s*\})/g,
      (_, prefix: string, value: string | undefined, suffix: string) =>
        prefix + (value === undefined ? 'null' : JSON.stringify(value.replace(/[,:]/g, '.'))) + suffix,
    )
    if (repaired === json) throw originalError
    return JSON.parse(repaired)
  }
}

async function body(req: Request): Promise<unknown> {
  const reader = req.body?.getReader()
  if (!reader) throw new Error('missing_body')
  let size = 0, json = ''
  const decoder = new TextDecoder('utf-8', { fatal: true })
  try {
    while (true) {
      const part = await reader.read()
      if (part.done) break
      size += part.value.byteLength
      if (size > 32_000) throw new Error('body_too_large')
      json += decoder.decode(part.value, { stream: true })
    }
    return parseBody(json + decoder.decode())
  } finally { await reader.cancel().catch(() => undefined) }
}

export function createSleepHandler(config: {
  tokenHash: string
  write: (entry: Entry) => Promise<Outcome>
}) {
  const respond = (status: number, result: string) => Response.json(
    { ok: status < 300, result }, { status, headers: { 'Cache-Control': 'no-store' } },
  )
  return async (req: Request) => {
    if (req.method !== 'POST') return respond(405, 'method_not_allowed')
    if (!tokenPattern.test(config.tokenHash)) return respond(503, 'not_configured')
    const match = /^Bearer ([a-f0-9]{64})$/.exec(req.headers.get('authorization') ?? '')
    if (!match) return respond(401, 'unauthorized')
    const digest = await sha256(match[1])
    let difference = 0
    for (let i = 0; i < digest.length; i++) difference |= digest.charCodeAt(i) ^ config.tokenHash.charCodeAt(i)
    if (difference) return respond(401, 'unauthorized')
    if (!/^application\/json(?:\s*;|$)/i.test(req.headers.get('content-type') ?? '')) return respond(415, 'json_required')
    const invalid = (reason: InputIssue | 'json') => {
      // Constant categories only. Never log the body, token, date, or health measurements.
      console.warn('shortcut-sleep invalid_record:' + reason)
      return respond(400, 'invalid_record:' + reason)
    }
    let entry: Entry | InputIssue
    try { entry = checkEntry(await body(req)) } catch { return invalid('json') }
    if (typeof entry === 'string') return invalid(entry)
    try {
      const outcome = await config.write(entry)
      return respond(outcome === 'created' ? 201 : outcome === 'already_recorded' ? 200 : 503, outcome)
    } catch { return respond(503, 'unavailable') }
  }
}

export function journalWriter(config: { origin: string; serviceKey: string; owner: string; request?: typeof fetch }) {
  const request = config.request ?? fetch
  const owner = config.owner
  const headers = { apikey: config.serviceKey, Authorization: 'Bearer ' + config.serviceKey,
    'Content-Type': 'application/json' }
  const get = async (url: URL) => {
    const response = await request(url, { headers, signal: AbortSignal.timeout(8000) })
    if (!response.ok) throw new Error('read_failed')
    return await response.json() as unknown[]
  }
  return async (entry: Entry): Promise<Outcome> => {
    if (!config.origin || !config.serviceKey || !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(owner)) return 'unavailable'
    const dashboards = new URL('/rest/v1/private_dashboards', config.origin)
    dashboards.search = new URLSearchParams({ select: 'owner_id', owner_id: 'eq.' + owner, limit: '1' }).toString()
    if (!(await get(dashboards)).length) return 'unavailable'
    const table = new URL('/rest/v1/private_health_entries', config.origin)
    table.search = new URLSearchParams({ select: 'id', owner_id: 'eq.' + owner, kind: 'eq.sleep', entry_day: 'eq.' + entry.date, limit: '1' }).toString()
    if ((await get(table)).length) return 'already_recorded'

    // Stable UUID for this owner and night: concurrent shortcut retries hit the same primary key.
    const hex = await sha256('shatrovy:shortcut-sleep:v1:' + owner.toLowerCase() + ':' + entry.date)
    const id = hex.slice(0,8) + '-' + hex.slice(8,12) + '-8' + hex.slice(13,16) + '-8' + hex.slice(17,20) + '-' + hex.slice(20,32)
    table.search = '?on_conflict=id&select=id'
    const result = await request(table, {
      method: 'POST', headers: { ...headers, Prefer: 'resolution=ignore-duplicates,return=representation' },
      body: JSON.stringify({ id, owner_id: owner, kind: 'sleep', entry_day: entry.date, fields: entry.fields }),
      signal: AbortSignal.timeout(8000),
    })
    if (!result.ok) return 'unavailable'
    const inserted = await result.json() as unknown[]
    return inserted.length ? 'created' : 'already_recorded'
  }
}
