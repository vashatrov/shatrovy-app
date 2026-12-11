import { supabase } from '../../lib/supabase'

export const kinds = ['run', 'weight', 'sleep', 'food'] as const
export type Kind = typeof kinds[number]
type Entry = { id: string; kind: Kind; entry_day: string; fields: Record<string, unknown>; revision: number }
const columns = 'id,kind,entry_day,fields,revision'
const moscow = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Moscow' })
export const journalDay = () => moscow.format(new Date())
const uuid = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i
export const isKind = (k: unknown): k is Kind => typeof k === 'string' && (kinds as readonly string[]).includes(k)

export async function readJournal(userId: string, since?: string, until?: string) {
  const output: Entry[] = []
  const pageSize = 500
  for (let offset = 0; offset < 20000; offset += pageSize) {
    let q = supabase.from('private_health_entries').select(columns).eq('owner_id', userId)
    if (since) q = q.gte('entry_day', since)
    if (until) q = q.lte('entry_day', until)
    const { data, error } = await q.order('entry_day', { ascending: false }).order('created_at', { ascending: false })
      .order('id', { ascending: false }).range(offset, offset + pageSize - 1)
    if (error || !data) throw new Error('Journal unavailable')
    output.push(...data as Entry[])
    if (data.length < pageSize) return output
  }
  throw new Error('Journal incomplete')
}

const optionalNumbers = { fat: [0,100], muscle: [0,499], waist: [0,999], hips: [0,999], biceps: [0,999],
  leg: [0,999], bmi: [0,999], pulse: [1,299], cadence: [1,399], hunger: [0,10], full: [0,10], paceSeconds: [0,60000] } as const
const wall = /^(?:[01]\d|2[0-3]):[0-5]\d$/
const period = /^\d{1,3}:[0-5]\d$/
const safeDay = (d: unknown): d is string => {
  if (typeof d !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(d)) return false
  const t = Date.parse(d + 'T12:00:00Z')
  return Number.isFinite(t) && new Date(t).toISOString().slice(0,10) === d
}
const dur = (value: string) => {
  const [whole, fraction] = value.split(':').map(Number)
  return whole * 60 + fraction
}

export function checkedWrite(value: unknown) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return
  const x = value as Record<string, unknown>
  const id = typeof x.id === 'string' && uuid.test(x.id) ? x.id : undefined
  if (!id || !isKind(x.kind) || !safeDay(x.date) || (x.revision !== null &&
    (typeof x.revision !== 'number' || !Number.isSafeInteger(x.revision) || x.revision < 0))) return
  const editing = x.revision !== null
  const fields: Record<string, string | number> = Object.create(null)
  const str = (key: string, max: number, pattern?: RegExp) => {
    const v = x[key]
    if (typeof v === 'string' && v.trim() && v.length <= max && (!pattern || pattern.test(v))) fields[key] = v.trim()
  }
  const num = (key: string, min: number, max: number) => {
    const v = x[key]
    if ((typeof v === 'number' || (typeof v === 'string' && v.trim())) && Number.isFinite(Number(v)) &&
        Number(v) >= min && Number(v) <= max) fields[key] = Number(v)
  }
  str('note', 7000)
  switch (x.kind) {
    case 'run':
      str('type', 80); str('dur', 6, period); num('km', .001, 999)
      if (!fields.km || (!editing && (!fields.type || !fields.dur)) || (typeof fields.dur === 'string' && !dur(fields.dur))) return
      for (const k of ['pulse','cadence','paceSeconds'] as const) num(k, optionalNumbers[k][0], optionalNumbers[k][1])
      break
    case 'weight':
      num('weight', 1,499); str('mood', 160); str('energy', 160)
      for (const key of ['moodScore','conditionScore'] as const) {
        const val = x[key]
        if (val === undefined || val === null || val === '') continue
        if ((typeof val !== 'string' && typeof val !== 'number') || !/^(?:[1-9]|10)$/.test(String(val))) return
        fields[key] = Number(val)
      }
      for (const k of ['fat','muscle','waist','hips','biceps','leg','bmi'] as const) num(k, optionalNumbers[k][0], optionalNumbers[k][1])
      if (!fields.weight && !editing) return
      if (!fields.weight && !Object.keys(fields).some(k => k in optionalNumbers)) return
      break
    case 'sleep':
      str('bed', 5, wall); str('wake', 5, wall); str('state', 180)
      if (!fields.bed || !fields.wake || fields.bed === fields.wake) return
      {
        const m = (dur(fields.wake as string) - dur(fields.bed as string) + 1440) % 1440
        fields.dur = Math.floor(m / 60) + ':' + String(m % 60).padStart(2,'0')
        // For an existing imported sleep record, the separately recorded duration may differ from
        // time in bed. Preserve it when both clock values are unchanged (in the update below).
      }
      break
    case 'food':
      str('meal', 2000); str('time', 5, wall); str('state', 1400)
      for (const k of ['hunger','full'] as const) num(k, optionalNumbers[k][0], optionalNumbers[k][1])
      if (!fields.meal) return
  }
  return { id, kind: x.kind, date: x.date, fields, revision: x.revision as number | null }
}

export function frameEntry(row: Entry) {
  return { ...row.fields, id: row.id, kind: row.kind, date: row.entry_day, revision: row.revision }
}

export async function saveJournalEntry(userId: string, value: unknown, existing?: Entry) {
  const x = checkedWrite(value)
  if (!x || (x.revision !== null && (existing?.id !== x.id || existing.kind !== x.kind))) throw new Error('Invalid entry')
  if (existing && x.kind === 'sleep' && existing.fields.bed === x.fields.bed && existing.fields.wake === x.fields.wake &&
      typeof existing.fields.dur === 'string') x.fields.dur = existing.fields.dur
  if (existing && x.kind === 'run' && (Number(existing.fields.km) !== x.fields.km || existing.fields.dur !== x.fields.dur)) delete x.fields.paceSeconds
  const change = { entry_day: x.date, fields: x.fields }
  const request = x.revision === null
    ? supabase.from('private_health_entries').insert({ ...change, id: x.id, kind: x.kind })
    : supabase.from('private_health_entries').update(change).eq('owner_id', userId).eq('id', x.id).eq('revision', x.revision)
  const { data, error } = await request.select(columns).maybeSingle()
  if (!error && data) return data as Entry
  if (x.revision === null) {
    // A reply may be lost after the write. Only reuse the returned row if it matches this draft.
    const { data: row } = await supabase.from('private_health_entries').select(columns).eq('owner_id',userId).eq('id',x.id).maybeSingle()
    if (row && row.kind === x.kind && row.entry_day === x.date && Object.keys(row.fields).length === Object.keys(x.fields).length &&
      Object.entries(x.fields).every(([k,v])=>row.fields[k] === v)) return row as Entry
  }
  throw new Error(error ? 'Write failed' : 'Conflict')
}

// Food deletion only: match the document and revision that the user reviewed.
export async function deleteFoodEntry(userId: string, value: unknown, revision: unknown, existing?: Entry) {
  if (typeof value !== 'string' || !uuid.test(value) || existing?.id !== value || existing.kind !== 'food' ||
      typeof revision !== 'number' || !Number.isSafeInteger(revision) || revision < 0 || existing.revision !== revision) {
    throw new Error('Conflict')
  }
  const { data, error } = await supabase.from('private_health_entries').delete()
    .eq('owner_id', userId).eq('id', value).eq('kind', 'food').eq('revision', revision).select('id').maybeSingle()
  if (error || data?.id !== value) throw new Error(error ? 'Delete failed' : 'Conflict')
  return value
}

export async function dashboardJournal(userId: string) {
  const today = journalDay()
  const since = new Date(Date.parse(today) - 365 * 86400000).toISOString().slice(0, 10)
  const entries = await readJournal(userId, since, today)
  const readings = { weight: [] as object[], sleep: [] as object[], run: [] as object[], food: [] as object[] }
  const updatedAt = new Date().toISOString()
  const clockValue = (x: unknown) => typeof x === 'string' && wall.test(x) ? Number(x.replace(':','.')) : undefined
  const groupedMeals = new Map<string, number>()
  for (const { kind, entry_day: d, fields: x } of entries) {
    if (kind === 'weight' && typeof x.weight === 'number') readings.weight.push({ d, v: x.weight })
    if (kind === 'sleep' && typeof x.dur === 'string' && period.test(x.dur)) {
      const m = dur(x.dur)
      readings.sleep.push({ d, v: Math.floor(m/60)+(m%60)/100, bed: clockValue(x.bed),wake:clockValue(x.wake),
        state: typeof x.state === 'string' ? x.state : undefined })
    }
    if (kind === 'run' && typeof x.km === 'number' && x.km>0) {
      const seconds = typeof x.dur === 'string' && period.test(x.dur) ? dur(x.dur) : undefined
      readings.run.push({ d, km:x.km, seconds, paceSeconds:typeof x.paceSeconds === 'number' ? x.paceSeconds : seconds && Math.round(seconds/x.km) })
    }
    if (kind === 'food') groupedMeals.set(d, (groupedMeals.get(d) ?? 0) + 1)
  }
  readings.food = [...groupedMeals].map(([d,v])=>({d,v}))
  return Object.fromEntries(kinds.map(kind=>[kind,{status:'ok',updatedAt,readings:readings[kind]}]))
}
