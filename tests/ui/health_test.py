"""Owner-only demo journals, using the same login and dashboard fixtures as the app."""
import functools
import http.server
import os
import threading
from playwright.sync_api import sync_playwright, expect
from dashboard_test import OWNER, PARTNER, login, mock


def main():
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(
        http.server.SimpleHTTPRequestHandler, directory='site'))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f'http://127.0.0.1:{server.server_port}/tilda-sim.html'
    state = {'state': {}, 'revision': 0}
    try:
        with sync_playwright() as pw:
            engine = os.environ.get('HEALTH_BROWSER', 'chromium')
            options = {'executable_path': os.environ['CHROME']} if engine == 'chromium' and os.environ.get('CHROME') else {}
            browser = getattr(pw, engine).launch(**options)
            owner = browser.new_page(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True)
            errors = []
            owner.on('pageerror', lambda e: errors.append(str(e)))
            mock(owner, OWNER, state)
            login(owner, url)
            owner.get_by_role('link', name='Здоровье').click()
            frame = owner.frame_locator('iframe[title="Здоровье"]')
            expect(frame.get_by_role('heading', name='Здоровье')).to_be_visible()
            expect(frame.locator('.tracker')).to_have_count(4)
            run = frame.locator('#block-run')
            expect(run.locator('tbody tr')).to_have_count(3)
            run.get_by_role('button', name='Вся история').click()
            assert run.locator('tbody tr').count() > 3
            run.get_by_role('button', name='Свернуть историю').click()
            expect(run.locator('tbody tr')).to_have_count(3)
            frame.get_by_role('button', name='Вкладки', exact=True).click()
            frame.get_by_role('button', name='Питание', exact=True).click()
            expect(frame.locator('.tracker')).to_have_count(1)
            expect(frame.locator('#block-food tbody tr')).to_have_count(3)
            frame.get_by_role('button', name='Добавить запись', exact=True).click()
            expect(frame.locator('dialog')).to_be_visible()
            frame.get_by_role('button', name='Закрыть', exact=True).click()
            expect(frame.locator('dialog')).not_to_be_visible()
            owner.reload()
            expect(frame.locator('#block-food')).to_be_visible()
            expect(frame.locator('.tracker')).to_have_count(1)
            assert frame.locator('html').evaluate('el => el.scrollWidth <= el.clientWidth + 1')
            owner.screenshot(path='/tmp/shatrovy-health-mobile-release.png')
            owner.goto(url + '#/s/dashboard')
            dashboard = owner.frame_locator('iframe[title="Мой дашборд"]')
            dashboard.get_by_role('button', name='Открыть дневники здоровья').click()
            expect(frame.locator('#block-food')).to_be_visible()
            assert state['revision'] == 0 and not errors, errors
            partner = browser.new_page(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True)
            mock(partner, PARTNER, state)
            login(partner, url)
            expect(partner.get_by_role('link', name='Здоровье')).to_have_count(0)
            partner.goto(url + '#/s/health')
            expect(partner.get_by_text('Такой страницы нет')).to_be_visible()
            browser.close()
    finally:
        server.shutdown()


if __name__ == '__main__':
    main()
