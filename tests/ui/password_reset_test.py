"""Password reset request and recovery link; Supabase is fully mocked."""
import functools
import http.server
import json
import os
import threading
from urllib.parse import parse_qs, urlsplit
from playwright.sync_api import expect, sync_playwright

ME = '11111111-1111-1111-1111-111111111111'
HH = '33333333-3333-3333-3333-333333333333'
TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMTExMTExMS0xMTExLTExMTEtMTExMS0xMTExMTExMTExMTEiLCJleHAiOjk5OTk5OTk5OTl9.c2ln'
USER = {'id': ME, 'email': 'v@test.invalid', 'aud': 'authenticated', 'role': 'authenticated',
        'app_metadata': {}, 'user_metadata': {}, 'created_at': '2026-12-04T00:00:00Z'}
LINK = f'#access_token={TOKEN}&expires_at=9999999999&expires_in=3600&refresh_token=r&token_type=bearer&type=recovery'


def mock(page, state):
    def handle(route):
        request = route.request
        url = request.url
        if '/auth/v1/recover' in url:
            state['recover'].append((json.loads(request.post_data)['email'], parse_qs(urlsplit(url).query).get('redirect_to')))
            if state.get('limited'):
                return route.fulfill(status=429, json={'code': 429, 'error_code': 'over_email_send_rate_limit', 'msg': 'limit'})
            return route.fulfill(status=200, json={})
        if '/auth/v1/user' in url:
            if state.get('dead'):
                return route.fulfill(status=403, json={'code': 403, 'error_code': 'session_not_found', 'msg': 'gone'})
            if request.method == 'PUT':
                password = json.loads(request.post_data)['password']
                if password == 'old-password':
                    return route.fulfill(status=422, json={'code': 422, 'error_code': 'same_password', 'msg': 'same'})
                state['passwords'].append(password)
            return route.fulfill(status=200, json=USER)
        if '/rest/v1/households' in url:
            return route.fulfill(status=200, json=[{'id': HH, 'name': 'Шатровы'}])
        if '/rest/v1/household_members' in url:
            return route.fulfill(status=200, json=[{'user_id': ME, 'revoked_at': None}])
        if '/rest/v1/profiles' in url:
            return route.fulfill(status=200, json=[{'user_id': ME, 'display_name': 'Владимир'}])
        return route.fulfill(status=200, json=[])
    page.route('**/*.supabase.co/**', handle)


def main():
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0),
        functools.partial(http.server.SimpleHTTPRequestHandler, directory='site'))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f'http://127.0.0.1:{server.server_port}/tilda-sim.html'
    errors = []
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch(**({'executable_path': os.environ['CHROME']} if os.environ.get('CHROME') else {}))

            def open_page(suffix='', **extra):
                state = {'recover': [], 'passwords': [], **extra}
                page = browser.new_context(viewport={'width': 375, 'height': 812}, is_mobile=True, has_touch=True).new_page()
                page.on('pageerror', lambda e: errors.append(str(e)))
                mock(page, state)
                page.goto(url + suffix)
                return page, state

            # Request a letter; the typed address carries over from sign-in.
            page, state = open_page()
            page.get_by_label('Email').fill('v@test.invalid')
            page.screenshot(path='site/password-login-375.png')
            page.get_by_role('button', name='Забыли пароль?').tap()
            expect(page.get_by_label('Email')).to_have_value('v@test.invalid')
            page.get_by_role('button', name='Отправить письмо').tap()
            expect(page.get_by_role('status')).to_contain_text('придёт письмо')
            assert state['recover'] == [('v@test.invalid', ['https://shatrovphoto.ru/shatrovy'])], state
            page.get_by_role('button', name='Вернуться ко входу').tap()
            expect(page.get_by_role('button', name='Войти', exact=True)).to_be_visible()

            page, state = open_page(limited=True)
            page.get_by_role('button', name='Забыли пароль?').tap()
            page.get_by_role('button', name='Отправить письмо').tap()
            expect(page.get_by_role('alert')).to_have_text('Введите email.')
            page.get_by_label('Email').fill('v@test.invalid')
            page.get_by_role('button', name='Отправить письмо').tap()
            expect(page.get_by_role('alert')).to_contain_text('через час')

            # Recovery link: tokens leave the address, nothing is stored until the password is saved.
            page, state = open_page(LINK)
            expect(page.get_by_role('heading', name='Новый пароль')).to_be_visible()
            expect(page.get_by_label('Email')).to_have_value('v@test.invalid')
            assert page.url == url + '#/', page.url
            assert page.evaluate("localStorage.getItem('shatrovy-auth')") is None
            page.screenshot(path='site/password-new-375.png')
            new, repeat = page.get_by_label('Новый пароль'), page.get_by_label('Повторите пароль')
            save = page.get_by_role('button', name='Сохранить и войти')
            for first, second, message in (('short', 'short', 'не меньше 8'), ('long-enough', 'different-one', 'не совпадают'),
                                           ('old-password', 'old-password', 'прежний пароль')):
                new.fill(first)
                repeat.fill(second)
                save.tap()
                expect(page.get_by_role('alert')).to_contain_text(message)
            assert state['passwords'] == []
            new.fill('new-password-1')
            repeat.fill('new-password-1')
            save.tap()
            expect(page.locator('#sh-root .sh-tile').first).to_be_visible()
            assert state['passwords'] == ['new-password-1']
            page.reload()
            expect(page.locator('#sh-root .sh-tile').first).to_be_visible()

            # Used or expired links lead back to a new request.
            page, _ = open_page('#error=access_denied&error_code=otp_expired&error_description=expired')
            expect(page.get_by_role('alert')).to_contain_text('Ссылка устарела')
            assert page.url == url + '#/', page.url
            page, _ = open_page(LINK, dead=True)
            page.get_by_label('Новый пароль').fill('new-password-1')
            page.get_by_label('Повторите пароль').fill('new-password-1')
            page.get_by_role('button', name='Сохранить и войти').tap()
            expect(page.get_by_role('alert')).to_contain_text('Ссылка устарела')
            browser.close()
        assert not errors, errors
        print('PASS password reset')
    finally:
        server.shutdown()


if __name__ == '__main__':
    main()
