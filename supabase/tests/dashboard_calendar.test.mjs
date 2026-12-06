import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createCalendarHandler } from '../functions/dashboard-calendar/handler.ts'

const OWNER = '11111111-1111-1111-1111-111111111111'
const PARTNER = '22222222-2222-2222-2222-222222222222'
const origin = 'https://shatrovphoto.ru'

function fixture() {
  let now = Date.parse('2026-12-07T06:25:00+03:00')
  let fail = false
  let rejectFirstToken = false
  const calls = { tokens: 0, pages: 0 }
  const handler = createCalendarHandler({
    supabaseUrl: 'https://example.invalid',
    publishableKey: 'fixture-key',
    clientId: 'fixture-client',
    clientSecret: 'fixture-client-secret',
    refreshToken: 'fixture-refresh',
  }, { now: () => now, fetch: async (target, init) => {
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
    if (url.href === 'https://oauth2.googleapis.com/token') {
      calls.tokens += 1
      assert.equal(init.method, 'POST')
      assert.equal(init.body.get('grant_type'), 'refresh_token')
      assert.equal(init.body.get('refresh_token'), 'fixture-refresh')
      return Response.json({ access_token: 'fixture-access-' + calls.tokens, expires_in: 3600 })
    }
    calls.pages += 1
    assert.equal(url.hostname, 'www.googleapis.com')
    assert.equal(url.pathname, '/calendar/v3/calendars/primary/events')
    assert.equal(init.method, undefined)
    assert.equal(url.searchParams.get('singleEvents'), 'true')
    assert.equal(url.searchParams.get('orderBy'), 'startTime')
    assert.equal(url.searchParams.get('timeZone'), 'Europe/Moscow')
    assert.equal(url.searchParams.get('timeMin'), '2026-12-06T00:00:00+03:00')
    assert.equal(url.searchParams.get('timeMax'), '2026-12-08T00:00:00+03:00')
    assert.doesNotMatch(url.searchParams.get('fields'), /attendees|organizer|creator/)
    if (fail) return Response.json({}, { status: 503 })
    if (rejectFirstToken && init.headers.Authorization === 'Bearer fixture-access-1') {
      return Response.json({}, { status: 401 })
    }
    if (url.searchParams.get('pageToken') === 'synthetic-page-2') {
      return Response.json({ items: [{
        id: 'repeating-instance', summary: 'Экземпляр встречи', status: 'confirmed',
        start: { dateTime: '2026-12-07T02:00:00+01:00' }, end: { dateTime: '2026-12-07T03:00:00+01:00' },
        htmlLink: 'https://www.google.com/calendar/event?eid=fixture',
        description: '<p>Тестовая встреча</p>', location: 'Тестовое место',
      }] })
    }
    return Response.json({ nextPageToken: 'synthetic-page-2', items: [
      { id: 'all-day', summary: 'Тестовый день', start: { date: '2026-12-06' }, end: { date: '2026-12-08' } },
      { id: 'deleted-instance', status: 'cancelled' },
    ] })
  } })
  return {
    invoke: (token, requestOrigin = origin) => handler(new Request('https://example.invalid/functions/v1/dashboard-calendar', {
      method: 'POST', headers: { Origin: requestOrigin, ...(token ? { Authorization: 'Bearer ' + token } : {}) },
    })),
    calls,
    expire: () => { now += 61000 },
    fail: () => { fail = true },
    rejectFirstToken: () => { rejectFirstToken = true },
  }
}

test('requests from guests, partners, invalid JWTs and foreign origins do not reach Google', async () => {
  const { invoke, calls } = fixture()
  assert.equal((await invoke()).status, 401)
  assert.equal((await invoke('invalid')).status, 401)
  assert.equal((await invoke('partner')).status, 403)
  assert.equal((await invoke('owner', 'https://outside.invalid')).status, 403)
  assert.deepEqual(calls, { tokens: 0, pages: 0 })
})

test('loads only primary, including all-day ranges and recurring instances across pages', async () => {
  const { invoke, calls, rejectFirstToken } = fixture()
  rejectFirstToken()
  const response = await invoke('owner')
  assert.equal(response.status, 200)
  assert.equal(response.headers.get('Cache-Control'), 'private, no-store')
  const result = await response.json()
  assert.equal(result.day, '2026-12-06')
  assert.deepEqual(result.events, [
    { id: 'all-day', title: 'Тестовый день', start: '2026-12-06', end: '2026-12-08' },
    { id: 'repeating-instance', title: 'Экземпляр встречи',
      start: '2026-12-07T01:00:00.000Z', end: '2026-12-07T02:00:00.000Z',
      url: 'https://calendar.google.com/calendar/event?eid=fixture', description: 'Тестовая встреча', location: 'Тестовое место' },
  ])
  assert.deepEqual(calls, { tokens: 2, pages: 3 })
  assert.equal((await invoke('partner')).status, 403)
  assert.deepEqual(await (await invoke('owner')).json(), result)
  assert.deepEqual(calls, { tokens: 2, pages: 3 })
})

test('expired calendar data is not returned on a Google error; access token is reused', async () => {
  const { invoke, calls, expire, fail } = fixture()
  assert.equal((await invoke('owner')).status, 200)
  expire()
  fail()
  const unavailable = await invoke('owner')
  assert.equal(unavailable.status, 503)
  assert.deepEqual(await unavailable.json(), { error: 'unavailable' })
  assert.deepEqual(calls, { tokens: 1, pages: 3 })
})
