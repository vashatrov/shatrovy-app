import assert from 'node:assert/strict'
import { test } from 'node:test'
import { clockUnits, createHealthHandler } from '../functions/dashboard-health/handler.ts'

const OWNER = '11111111-1111-1111-1111-111111111111'
const PARTNER = '22222222-2222-2222-2222-222222222222'
const origin = 'https://shatrovphoto.ru'
const fields = {
  '33333333-3333-3333-3333-333333333331': { 'Дата': 'date', 'Вес': 'number' },
  '33333333-3333-3333-3333-333333333332': { 'Дата': 'date', 'Лег': 'number', 'Встал': 'number', 'Время, час': 'number', 'Состояние': 'select' },
  '33333333-3333-3333-3333-333333333333': { 'Дата': 'date', 'Дистанция, км': 'number', 'Время, мин': 'number', 'Темп, мин/км': 'number' },
}
const [weightId, sleepId, runId] = Object.keys(fields)
const date = { date: { start: '2026-11-18' } }
const num = number => ({ number })

function fixture() {
  let now = Date.parse('2026-12-07T12:00:00Z')
  let failWeight = false
  let notionRequests = 0

  const handler = createHealthHandler({
    supabaseUrl: 'https://example.invalid',
    publishableKey: 'fixture-key',
    notionToken: 'fixture-read-only',
    sourceIds: { weight: weightId, sleep: sleepId, run: runId },
  }, { now: () => now, wait: async () => {}, fetch: async (target, init) => {
    const url = new URL(target)
    assert.equal(init.redirect, 'error')
    if (url.hostname === 'example.invalid') {
      assert.equal(init.headers.apikey, 'fixture-key')
      const user = ({ 'Bearer owner': OWNER, 'Bearer partner': PARTNER })[init.headers.Authorization]
      if (url.pathname === '/auth/v1/user') {
        return user ? Response.json({ id: user }) : Response.json({}, { status: 401 })
      }
      assert.equal(url.pathname, '/rest/v1/private_dashboards')
      assert.equal(url.searchParams.get('owner_id'), 'eq.' + user)
      return Response.json(user === OWNER ? [{ owner_id: user }] : [])
    }

    assert.equal(url.hostname, 'api.notion.com')
    assert.equal(init.headers.Authorization, 'Bearer fixture-read-only')
    notionRequests += 1
    const [, , , id, query] = url.pathname.split('/')
    const definition = fields[id]
    assert.ok(definition)
    if (!query) {
      assert.equal(init.method, 'GET')
      return Response.json({ properties: Object.fromEntries(
        Object.entries(definition).map(([field, type]) => [field, { id: encodeURIComponent(field), type }]),
      ) })
    }
    assert.equal(init.method, 'POST')
    assert.deepEqual(url.searchParams.getAll('filter_properties'), Object.keys(definition))
    const body = JSON.parse(init.body)
    assert.equal(body.sorts[0].direction, 'descending')
    if (id === weightId) {
      return failWeight ? Response.json({}, { status: 429 }) :
        Response.json({ results: [{ properties: { 'Дата': date, 'Вес': num(71.3) } }], has_more: false })
    }
    if (id === sleepId) {
      return Response.json({ results: [{ properties: {
        'Дата': date, 'Время, час': num(7.25), 'Лег': num(1.05), 'Встал': num(8.30),
        'Состояние': { select: { name: 'Тестовое состояние' } },
      } }], has_more: false })
    }
    assert.equal(id, runId)
    if (!body.start_cursor) return Response.json({
      results: [{ properties: { 'Дата': date, 'Дистанция, км': num(4), 'Время, мин': num(17.55), 'Темп, мин/км': num(4.29) } }],
      has_more: true, next_cursor: 'fixture-page-2',
    })
    assert.equal(body.start_cursor, 'fixture-page-2')
    return Response.json({ results: [{ properties: {
      'Дата': { date: { start: '2026-11-10' } }, 'Дистанция, км': num(3), 'Время, мин': num(21.3),
    } }], has_more: false })
  } })

  return {
    invoke: (token, requestOrigin = origin) => handler(new Request('https://example.invalid/functions/v1/dashboard-health', {
      method: 'POST', headers: { Origin: requestOrigin, ...(token ? { Authorization: 'Bearer ' + token } : {}) },
    })),
    calls: () => notionRequests,
    expire: () => { now += 121000 },
    fail: () => { failWeight = true },
  }
}

test('reads duration and pace as sexagesimal values', () => {
  assert.equal(clockUnits(17.55), 1075)
  assert.equal(clockUnits(21.3), 1290)
  assert.equal(clockUnits(4.29), 269)
  assert.equal(clockUnits(5.05), 305)
  assert.equal(clockUnits(5.6), undefined)
  assert.equal(clockUnits(5.125), undefined)
})

test('anonymous, invalid JWT, second account and foreign origin are rejected before Notion', async () => {
  const { invoke, calls } = fixture()
  assert.equal((await invoke()).status, 401)
  assert.equal((await invoke('invalid')).status, 401)
  assert.equal((await invoke('partner')).status, 403)
  assert.equal((await invoke('owner', 'https://elsewhere.invalid')).status, 403)
  assert.equal(calls(), 0)
})

test('owner gets only the three metrics; shared cache never authorizes another account', async () => {
  const { invoke, calls, expire, fail } = fixture()
  const response = await invoke('owner')
  assert.equal(response.status, 200)
  assert.equal(response.headers.get('Cache-Control'), 'private, no-store')
  const result = await response.json()
  assert.deepEqual(Object.keys(result).sort(), ['run', 'sleep', 'weight'])
  assert.deepEqual(result.run.readings[0], { d: '2026-11-18', km: 4, seconds: 1075, paceSeconds: 269 })
  assert.equal(result.run.readings.length, 2)
  assert.equal(result.sleep.readings[0].v, 7.25)
  assert.equal(result.weight.readings[0].v, 71.3)
  assert.equal(calls(), 7)
  const cached = await invoke('owner')
  assert.deepEqual(await cached.json(), result)
  assert.equal((await invoke('partner')).status, 403)
  assert.equal(calls(), 7)
  expire()
  fail()
  const next = await (await invoke('owner')).json()
  assert.deepEqual(next.weight, { status: 'unavailable' })
  assert.notEqual(next.sleep.updatedAt, result.sleep.updatedAt)
  assert.ok(calls() > 7)
})
