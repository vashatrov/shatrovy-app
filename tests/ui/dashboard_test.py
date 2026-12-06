"""Private dashboard entry points and persistence with synthetic account data."""
import base64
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
    'taskDetails': {}, 'priorities': [], 'kinds': [], 'events': [],
    'sleep': [], 'weight': [], 'run': [], 'upcomingShootings': [],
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
                respond([{'snapshot': SNAPSHOT, **stored}])
        else:
            route.abort()

    page.route('**/*.supabase.co/**', handle)


def login(page, url):
    page.goto(url)
    page.get_by_label('Email').fill('fixture@example.invalid')
    page.get_by_label('Пароль').fill('right')
    page.get_by_role('button', name='Войти').click()
    expect(page.get_by_role('heading', name='Шатровы')).to_be_visible()


def main():
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory='site')
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f'http://127.0.0.1:{server.server_port}/tilda-sim.html'
    stored = {'state': {}, 'revision': 0}
    try:
        with sync_playwright() as playwright:
            browser = playwright.chromium.launch(executable_path=os.environ.get('CHROME') or None)
            owner = browser.new_page(viewport={'width': 402, 'height': 874}, is_mobile=True, has_touch=True)
            errors = []
            owner.on('pageerror', lambda error: errors.append(str(error)))
            mock(owner, OWNER, stored)
            login(owner, url)
            owner.get_by_role('link', name='Мой дашборд').click()
            frame = owner.frame_locator('iframe[title="Мой дашборд"]')
            expect(frame.get_by_role('heading', name='Привет, Владимир!')).to_be_visible()
            frame.get_by_role('button', name='Выбрать дело на сегодня').click()
            expect(frame.get_by_role('heading', name='Задачи')).to_be_visible()
            with owner.expect_response(lambda response: response.request.method == 'PATCH'):
                frame.get_by_role('button', name='Взять на сегодня').click()
            frame.get_by_role('link', name='← Сегодня').click()
            expect(frame.get_by_role('button', name='Учебная задача')).to_be_visible()
            owner.screenshot(path='/tmp/shatrovy-dashboard-402.png')
            owner.reload()
            expect(frame.get_by_role('button', name='Учебная задача')).to_be_visible()
            assert not errors, errors

            partner = browser.new_page(viewport={'width': 402, 'height': 874}, is_mobile=True, has_touch=True)
            mock(partner, PARTNER, stored)
            login(partner, url)
            expect(partner.get_by_role('link', name='Мой дашборд')).to_have_count(0)
            partner.goto(url + '#/s/dashboard')
            expect(partner.get_by_text('Такой страницы нет')).to_be_visible()
            expect(partner.locator('iframe')).to_have_count(0)
            browser.close()
    finally:
        server.shutdown()
    print('PASS: private tile, owner persistence, and direct-link denial for partner')


if __name__ == '__main__':
    main()
