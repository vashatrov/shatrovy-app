import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createSleepHandler, journalWriter, normalize, sha256 } from '../functions/shortcut-sleep/handler.ts'

const raw = { date: '2026-12-10', bed: 23.45, wake: 7.3, duration: 7.22, state: 'Норм', note: 'Сон "ок"\nещё' }
const token = 'a'.repeat(64)
const owner = '00000000-0000-4000-8000-000000000001'
const request = (value = raw, auth = token, method = 'POST') => new Request('https://local.test', {
  method, headers: { authorization: 'Bearer ' + auth, 'content-type': 'application/json' },
  ...(method === 'POST' && { body: JSON.stringify(value) }),
})

test('Notion hours.minutes preserve measured duration and quoted notes', () => {
  assert.deepEqual(normalize(raw), { date: raw.date, fields: {
    bed: '23:45', wake: '07:30', dur: '7:22', state: raw.state, note: raw.note,
  } })
  assert.equal(normalize({ ...raw, bed: 6.1, duration: 7 }).fields.bed, '06:10')
  for (const extra of [{ wake: 7.6 }, { bed: 24 }, { duration: 0 }, { date: '2026-02-31' }, { note: 3 }]) {
    assert.equal(normalize({ ...raw, ...extra }), undefined)
  }
})

test('rejects unauthorized and malformed requests before any writes', async () => {
  let calls = 0
  const write = async () => { calls++; return 'created' }
  const handler = createSleepHandler({ tokenHash: await sha256(token), write })
  assert.equal((await handler(request(raw, 'b'.repeat(64)))).status, 401)
  assert.equal((await handler(new Request('https://local.test', { method: 'POST' }))).status, 401)
  assert.equal((await handler(request(raw, token, 'GET'))).status, 405)
  assert.equal((await handler(request({ ...raw, wake: 7.6 }))).status, 400)
  assert.equal((await handler(request({ ...raw, note: 'n'.repeat(33_000) }))).status, 400)
  assert.equal((await createSleepHandler({ tokenHash: '', write })(request())).status, 503)
  assert.equal(calls, 0)
  assert.equal((await handler(request())).status, 201)
  assert.equal(calls, 1)
})

test('fixed owner, write-only insert, no overwrite and no concurrent retry duplicates', async () => {
  const make = row => Response.json(row)
  const rows = new Map()
  const origin = 'https://test.supabase.co'
  const writer = journalWriter({ origin, owner, serviceKey: 'server-only', request: async (url, opts) => {
    assert.equal(url.origin, origin)
    if (url.pathname.endsWith('private_dashboards')) {
      assert.equal(url.searchParams.get('owner_id'), 'eq.' + owner)
      return make([{ owner_id: owner }])
    }
    if (opts.method === 'POST') {
      assert.match(opts.headers.Prefer, /ignore-duplicates/)
      const row = JSON.parse(opts.body)
      assert.equal(row.owner_id, owner)
      assert.equal(row.kind, 'sleep')
      assert.equal(url.searchParams.get('on_conflict'), 'id')
      if (rows.has(row.id)) return make([])
      rows.set(row.id, row)
      return make([{ id: row.id }])
    }
    assert.equal(url.searchParams.get('owner_id'), 'eq.' + owner)
    assert.equal(url.searchParams.get('kind'), 'eq.sleep')
    return make([...rows.values()].filter(row => url.searchParams.get('entry_day') === 'eq.' + row.entry_day))
  } })
  const a = normalize({ ...raw, owner_id: 'external', kind: 'weight' })
  assert.deepEqual((await Promise.all([writer(a), writer(a)])).sort(), ['already_recorded', 'created'])
  assert.equal(rows.size, 1)
  const stored = [...rows.values()][0]
  stored.fields.note = 'ручная правка'
  assert.equal(await writer(a), 'already_recorded')
  assert.equal(stored.fields.note, 'ручная правка')
  rows.set('manual-id', { entry_day: '2026-12-11', fields: {} })
  assert.equal(await writer(normalize({ ...raw, date: '2026-12-11' })), 'already_recorded')
  assert.equal(rows.size, 2)
})

test('reads the original Shortcut JSON without using the Notion destination', () => {
  const properties = {
    'Дата': { date: { start: raw.date } },
    'Лег': { number: raw.bed },
    'Встал': { number: raw.wake },
    'Время, час': { number: raw.duration },
    'Состояние': { select: { name: raw.state } },
    'Комментарий': { rich_text: [{ text: { content: raw.note } }] },
  }
  assert.deepEqual(normalize({ parent: { database_id: 'ignored' }, properties }), normalize(raw))
  assert.equal(normalize({ properties: { ...properties, 'Лег': { number: 24 } } }), undefined)
})

test('invalid format reports only a fixed field category; no content is returned', async () => {
  const h = createSleepHandler({ tokenHash: await sha256(token), write: () => assert.fail('Unexpected write') })
  const r = await h(request({...raw, wake: 'private value'}))
  assert.equal(r.status, 400)
  assert.deepEqual(await r.json(), {ok: false, result: 'invalid_record:wake'})
})

test('accepts a legacy Shortcut with unquoted formatted clocks but never invents missing values', async () => {
  const calls = []
  const h = createSleepHandler({ tokenHash: await sha256(token), write: async entry => {calls.push(entry);return 'created'} })
  const send = body => h(new Request('https://local.test', {method:'POST',
    headers:{authorization:'Bearer '+token,'content-type':'application/json'},body}))
  const legacy = '{"parent":{"database_id":"0123456789abcdef0123456789abcdef"},"properties":{"Дата":{"date":{"start":"2026-12-10"}},"Лег":{"number":08.05},"Встал":{"number":14,05},"Время, час":{"number":06:00}}}'
  assert.equal((await send(legacy)).status,201)
  assert.deepEqual(calls[0].fields,{bed:'08:05',wake:'14:05',dur:'6:00'})
  const result = await send(legacy.replace('14,05',''))
  assert.deepEqual(await result.json(),{ok:false,result:'invalid_record:wake'})
  assert.equal(calls.length,1)
})
