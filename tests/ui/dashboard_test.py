"""Private dashboard entry points and persistence with synthetic account data."""
import base64
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo
import functools
import http.server
import json
import os
import threading
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright, expect

OWNER = '11111111-1111-1111-1111-111111111111'
PARTNER = '22222222-2222-2222-2222-222222222222'
FAMILY = '33333333-3333-3333-3333-333333333333'
SNAPSHOT = {
    'tasks': [['fixture-task', 'Учебная задача', 'Взять в работу']],
    'taskDetails': {}, 'priorities': [], 'kinds': [],
    'events': [{'id': 'old', 'title': 'Старый снимок календаря', 'start': '2000-01-01', 'end': '2099-01-01'}],
    'sleep': [], 'weight': [{'d': '2026-11-18', 'v': 777}], 'run': [], 'upcomingShootings': [],
}


def mock(page, user_id, stored):
    def handle(route):
        path = urlparse(route.request.url).path

        def respond(body):
            route.fulfill(json=body)

        if path == '/auth/v1/token':
            claims = base64.urlsafe_b64encode(json.dumps({'sub': user_id, 'exp': 9999999999}).encode()).decode().rstrip('=')
            respond({
                'access_token': f'x.{claims}.x', 'token_type': 'bearer',
                'expires_in': 3600, 'expires_at': 9999999999, 'refresh_token': 'fixture',
                'user': {'id': user_id, 'email': 'fixture@example.invalid', 'aud': 'authenticated', 'role': 'authenticated',
                         'app_metadata': {}, 'user_metadata': {}, 'created_at': '2026-12-04T00:00:00Z'},
            })
        elif path == '/rest/v1/households':
            respond([{'id': FAMILY, 'name': 'Шатровы'}])
        elif path == '/rest/v1/household_members':
            respond([{'user_id': uid, 'revoked_at': None} for uid in (OWNER, PARTNER)])
        elif path == '/rest/v1/profiles':
            respond([{'user_id': OWNER, 'display_name': 'Владимир'}, {'user_id': PARTNER, 'display_name': 'Алёна'}])
        elif path == '/functions/v1/dashboard-calendar':
            assert user_id == OWNER, 'The browser must not invoke calendar for the partner'
            assert route.request.method == 'POST'
            if stored.get('calendar_unavailable'):
                route.fulfill(status=503, json={'error': 'unavailable'})
                return
            day = (datetime.now(ZoneInfo('Europe/Moscow')) - timedelta(hours=7)).date()
            respond({
                'day': day.isoformat(),
                'updatedAt': datetime.now(ZoneInfo('UTC')).isoformat(),
                'events': [
                    {'id': 'all-day', 'title': 'Тестовое событие на весь день',
                     'start': day.isoformat(), 'end': (day + timedelta(days=2)).isoformat(),
                     **({'location': 'Тестовый адрес',
                         'description': 'Первая строка\nВторая строка\nТретья строка\nЧетвёртая строка\nПоследняя строка'}
                        if stored.get('calendar_descriptions') else {})},
                    {'id': 'timed', 'title': 'Тестовое утреннее событие',
                     'start': f'{day.isoformat()}T07:00:00Z', 'end': f'{day.isoformat()}T08:00:00Z',
                     **({'description': 'Коротко'} if stored.get('calendar_descriptions') else {})},
                ],
            })
        elif path == '/functions/v1/dashboard-health':
            raise AssertionError('The app must not call the legacy Notion-backed function')
        elif path == '/rest/v1/private_health_entries':
            assert user_id == OWNER, 'The browser must not read the journal for the partner'
            if route.request.method != 'POST':                assert 'owner_id=eq.' + OWNER in route.request.url
            rows = stored.setdefault('health_rows', [
                {'id': 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', 'kind': 'sleep',
                 'entry_day': '2026-11-18', 'fields': {'bed': '00:05', 'wake': '07:30', 'dur': '7:25'}, 'revision': 0},
                {'id': 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb', 'kind': 'run',
                 'entry_day': '2026-11-18', 'fields': {'km': 4, 'dur': '17:55', 'paceSeconds': 269}, 'revision': 0},
            ])
            if route.request.method == 'POST':
                x = route.request.post_data_json
                assert not any(key in x for key in ('owner_id', 'source_id', 'revision'))
                row = {**x, 'revision': 0}
                rows.insert(0, row)
                respond(row)
            elif route.request.method == 'PATCH':
                x = route.request.post_data_json
                from urllib.parse import parse_qs
                qs = parse_qs(urlparse(route.request.url).query)
                row = next((r for r in rows if qs.get('id') == ['eq.' + r['id']] and
                            qs.get('revision') == ['eq.' + str(r['revision'])]), None)
                if row is None:
                    respond(None)
                else:
                    row.update(x)
                    row['revision'] += 1
                    respond(row)
            else:
                respond(sorted(rows, key=lambda x: x['entry_day'], reverse=True))
        elif path == '/rest/v1/private_dashboards':
            if user_id != OWNER:
                respond([])
            elif route.request.method == 'PATCH':
                stored['state'] = route.request.post_data_json['state']
                stored['revision'] += 1
                respond([{'revision': stored['revision']}])
            elif 'select=owner_id' in route.request.url:
                respond([{'owner_id': OWNER}])
            else:
                respond([{'snapshot': SNAPSHOT, 'state': stored['state'], 'revision': stored['revision']}])
        else:
            route.abort()

    page.route('**/*.supabase.co/**', handle)


def login(page, url):
    page.goto(url)
    page.get_by_label('Email').fill('fixture@example.invalid')
    page.get_by_label('Пароль').fill('right')
    page.get_by_role('button', name='Войти').click()
    expect(page.locator('.sh-bottom-nav a').first).to_be_attached()


def open_section(page, name):
    """Phone: avatar on the first screen opens the LU menu."""
    page.locator('.sh-bottom-nav a').first.click()
    page.frame_locator('iframe[title="Мой дашборд"]').get_by_role('button', name='Меню').click()
    page.get_by_role('dialog', name='Меню').get_by_role('link', name=name, exact=True).click()


def main():
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory='site')
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f'http://127.0.0.1:{server.server_port}/tilda-sim.html'
    stored = {'state': {}, 'revision': 0, 'calendar_descriptions': True}
    try:
        with sync_playwright() as playwright:
            engine = os.environ.get('DASHBOARD_BROWSER', 'chromium')
            options = {'executable_path': os.environ['CHROME']} if engine == 'chromium' and os.environ.get('CHROME') else {}
            browser = getattr(playwright, engine).launch(**options)
            owner = browser.new_page(viewport={'width': 402, 'height': 874}, is_mobile=True, has_touch=True, color_scheme='dark')
            errors = []
            owner.on('pageerror', lambda error: errors.append(str(error)))
            mock(owner, OWNER, stored)
            login(owner, url)
            owner.get_by_role('link', name='Мой день').click()
            frame = owner.frame_locator('iframe[title="Мой дашборд"]')
            expect(owner.get_by_role('navigation', name='Навигация')).to_be_in_viewport()
            expect(owner.get_by_role('link', name='Мой день')).to_have_attribute('aria-current', 'page')
            expect(owner.get_by_role('link', name='← Разделы', include_hidden=True)).to_be_hidden()
            expect(frame.get_by_role('heading', name='Привет, Владимир!')).to_be_in_viewport()
            main = owner.locator('.sh-main')
            assert main.evaluate('node => node.scrollTop') == 0
            frame_locator = owner.locator('iframe[title="Мой дашборд"]')
            assert abs(frame_locator.bounding_box()['width'] - main.bounding_box()['width']) < 2
            shell_color = main.evaluate('node => getComputedStyle(node).backgroundColor')
            frame_color = frame.locator('main').evaluate('node => getComputedStyle(node).backgroundColor')
            assert shell_color == frame_color, (shell_color, frame_color)
            assert frame.locator('html').evaluate('node => node.scrollHeight - node.clientHeight') <= 1

            if engine == 'webkit':
                # Playwright's mobile WebKit has no synthetic wheel input.
                main.evaluate('(node) => node.scrollTo(0, node.scrollHeight)')
            else:
                owner.mouse.move(200, 610)
                owner.mouse.wheel(0, 1800)
            expect(frame.get_by_role('heading', name='Здоровье сегодня')).to_be_in_viewport()
            calendar = frame.locator('#calendar-card')
            expect(calendar.get_by_text('Весь день', exact=True)).to_be_visible()
            expect(calendar.locator('.event-time').filter(has_text='10:00')).to_have_text('10:0011:00')
            long_event = calendar.locator('.event').filter(has_text='Тестовое событие на весь день')
            description = long_event.locator('.event-description')
            expect(long_event.get_by_text('Тестовый адрес', exact=True)).to_be_visible()
            toggle = long_event.locator('[data-expand-event]')
            expect(toggle).to_have_text('Развернуть')
            expect(toggle).to_have_attribute('aria-expanded', 'false')
            assert description.evaluate("e => Math.abs(e.getBoundingClientRect().height / parseFloat(getComputedStyle(e).lineHeight) - 3)") < .1
            expect(calendar.locator('.event').filter(has_text='Тестовое утреннее событие').locator('[data-expand-event]')).to_be_hidden()
            main.evaluate('(node, y) => node.scrollTop += y - 320', toggle.bounding_box()['y'])
            toggle.click()
            expect(toggle).to_have_text('Свернуть')
            expect(toggle).to_have_attribute('aria-expanded', 'true')
            assert description.evaluate("e => e.getBoundingClientRect().height / parseFloat(getComputedStyle(e).lineHeight)") > 4
            toggle.click()
            expect(toggle).to_have_text('Развернуть')
            assert description.evaluate("e => Math.abs(e.getBoundingClientRect().height / parseFloat(getComputedStyle(e).lineHeight) - 3)") < .1
            calendar.press('ArrowRight')
            expect(calendar.get_by_text('Завтра', exact=True)).to_be_visible()
            expect(calendar.get_by_text('Тестовое событие на весь день', exact=True)).to_be_visible()
            expect(calendar.get_by_text('Тестовое утреннее событие', exact=True)).to_have_count(0)
            expect(calendar.get_by_text('Старый снимок календаря', exact=True)).to_have_count(0)

            # Nothing is written down today: the tile shows a dash and the last record below it.
            for metric, last in [('run', '4 км · 17:55 мин · 4:29 мин/км · 18 нояб.'), ('sleep', '7 ч 25 мин · 0:05 – 7:30 · 18 нояб.')]:
                tile = frame.locator(f'#latest [data-metric={metric}]')
                expect(tile.locator('b')).to_have_text('—')
                expect(tile.locator('p')).to_have_text(last)
            expect(frame.get_by_text('777 кг', exact=True)).to_have_count(0)
            assert main.evaluate('node => node.scrollTop') > 0
            expect(owner.get_by_role('navigation', name='Навигация')).to_be_in_viewport()
            assert frame.locator('html').evaluate('node => node.scrollTop') == 0
            main.evaluate('node => node.scrollTo(0, 0)')
            frame.get_by_role('link', name='Статистика').click()
            expect(owner).to_have_url(url + '#/s/dashboard/stats')
            expect(frame.get_by_role('heading', name='Статистика')).to_be_in_viewport()
            assert main.evaluate('node => node.scrollTop') == 0
            frame.get_by_text('Год', exact=True).click()
            graph = frame.locator('#plots section').filter(has_text='Сон · час')
            point = graph.locator('[data-chart-point]').first
            point.click()
            expect(graph.locator('.chart-point-result')).to_be_visible()
            expect(graph.locator('.chart-point-result')).to_contain_text('7 ч 25 мин')
            expect(point).to_have_attribute('aria-pressed', 'true')
            frame.locator('#progress').get_by_role('link', name='‹ Мой день').click()
            expect(owner).to_have_url(url + '#/')
            frame.get_by_role('button', name='Выбрать дело на сегодня').click()
            expect(frame.get_by_role('heading', name='Задачи')).to_be_in_viewport()
            frame.get_by_role('button', name='Новая задача').click()
            expect(frame.get_by_role('dialog')).to_be_in_viewport()
            expect(frame.get_by_role('button', name='Сохранить')).to_be_in_viewport()
            frame.get_by_role('button', name='Закрыть').click()
            with owner.expect_response(lambda response: response.request.method == 'PATCH'):
                frame.get_by_role('button', name='Взять на сегодня').click()
            frame.get_by_role('link', name='‹ Мой день').click()
            expect(frame.get_by_role('button', name='Учебная задача')).to_be_visible()
            owner.screenshot(path=f'/tmp/shatrovy-dashboard-mobile-{engine}-402.png')
            owner.reload()
            expect(frame.get_by_role('button', name='Учебная задача')).to_be_visible()
            assert not errors, errors

            stored['calendar_unavailable'] = True
            owner.reload()
            expect(frame.locator('#events')).to_have_text('Google Календарь временно недоступен.')
            expect(frame.get_by_text('Старый снимок календаря', exact=True)).to_have_count(0)

            # The plan day remains December 9 at 03:15 Moscow. Only journal
            # entries for that shown day can complete the three automatic habits.
            owner.clock.set_fixed_time(datetime(2026, 12, 10, 0, 15, tzinfo=ZoneInfo('UTC')))
            day = '2026-12-09'
            stored['state']['habits'] = [['read', 'Читал вслух'], ['legacy-test-sleep', '😴 Записал сон']]
            stored['health_rows'] = [
                {'id': 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', 'kind': 'sleep',
                 'entry_day': day, 'fields': {'bed': '00:05', 'wake': '07:30', 'dur': '7:25'}, 'revision': 0},
                {'id': 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb', 'kind': 'weight',
                 'entry_day': '2026-12-08', 'fields': {'weight': 89}, 'revision': 0},
                {'id': 'cccccccc-cccc-4ccc-8ccc-cccccccccccc', 'kind': 'run',
                 'entry_day': '2026-12-10', 'fields': {'km': 4, 'dur': '17:55'}, 'revision': 0},
            ]
            owner.reload()
            habits = frame.locator('#plan-habits')
            expect(habits.get_by_role('checkbox', name='Записал сон')).to_be_checked()
            expect(habits.get_by_role('checkbox', name='Записал сон')).to_be_enabled()
            expect(habits.get_by_role('checkbox', name='Сон записан')).to_have_count(0)
            expect(habits.get_by_role('checkbox', name='Вес записан')).not_to_be_checked()
            expect(habits.get_by_role('checkbox', name='Пробежка записана')).not_to_be_checked()

            # Manually check a missing journal entry and uncheck an automatic one.
            run_habit = habits.get_by_role('checkbox', name='Пробежка записана')
            sleep_habit = habits.get_by_role('checkbox', name='Записал сон')
            def change_habit(locator, checked):
                with owner.expect_response(lambda r: r.request.method=='PATCH' and 'private_dashboards' in r.url) as reply:
                    locator.click()
                assert reply.value.ok
                if checked:
                    expect(locator).to_be_checked()
                else:
                    expect(locator).not_to_be_checked()
            def badge(kind):
                return frame.locator(f'#latest [data-metric={kind}]').get_by_role('img', name='Записано сегодня')
            expect(badge('sleep')).to_be_visible()
            for kind in ('weight', 'run', 'food'):
                expect(badge(kind)).to_have_count(0)
            change_habit(run_habit, True)
            change_habit(sleep_habit, False)
            expect(badge('run')).to_have_count(0)
            expect(badge('sleep')).to_be_visible()
            owner.reload()
            expect(run_habit).to_be_checked()
            expect(sleep_habit).not_to_be_checked()
            change_habit(sleep_habit, True)
            change_habit(run_habit, False)
            expect(habits.get_by_text('Из журнала', exact=True)).to_have_count(1)

            # An external entry (e.g. Shortcut) appears on return to the
            # existing dashboard without changing any manual checkbox state.
            stored['health_rows'][1]['entry_day'] = day
            with owner.expect_response(lambda response: '/rest/v1/private_health_entries?' in response.url):
                owner.evaluate("window.dispatchEvent(new Event('focus'))")
            expect(habits.get_by_role('checkbox', name='Вес записан')).to_be_checked()
            expect(badge('weight')).to_be_visible()
            assert not stored['state'].get('days', {}).get(day, {}).get('habitChecks', {}).get('journal-weight')
            for kind, title in [('food', 'Питание'), ('weight', 'Вес'), ('sleep', 'Сон'), ('run', 'Бег')]:
                frame.get_by_role('button', name='Открыть дневник: ' + title).click()
                expect(owner).to_have_url(url + '#/s/health/' + kind)
                health = owner.frame_locator('iframe[title="Здоровье"]')
                expect(health.locator('#health-tabs [data-journal-tab="' + kind + '"]')).to_have_attribute('aria-pressed', 'true')
                expect(health.locator('#health-blocks .tracker')).to_have_count(1)
                expect(health.locator('#block-' + kind)).to_be_visible()
                owner.go_back()
                expect(habits.get_by_role('checkbox', name='Вес записан')).to_be_checked()
            assert not errors, errors

            partner = browser.new_page(viewport={'width': 402, 'height': 874}, is_mobile=True, has_touch=True)
            requests = []
            partner.on('request', lambda request: requests.append(request.url))
            mock(partner, PARTNER, stored)
            login(partner, url)
            expect(partner.get_by_role('link', name='Мой день')).to_have_count(0)
            partner.goto(url + '#/s/dashboard')
            expect(partner.get_by_text('Такой страницы нет')).to_be_visible()
            expect(partner.locator('iframe')).to_have_count(0)
            assert not any('/functions/v1/dashboard-' in url for url in requests)
            browser.close()
    finally:
        server.shutdown()
    print('PASS: tile entry, unified mobile scrolling, matching theme, navigation, persistence and access')


if __name__ == '__main__':
    main()
