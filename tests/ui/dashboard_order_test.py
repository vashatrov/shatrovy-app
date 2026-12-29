"""Reorder dashboard cards without modifying the saved dashboard document."""
import functools
import http.server
import os
import threading
from playwright.sync_api import sync_playwright, expect
from dashboard_test import OWNER, login, mock


def main():
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(
        http.server.SimpleHTTPRequestHandler, directory='site'))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f'http://127.0.0.1:{server.server_port}/tilda-sim.html'
    state = {'state': {}, 'revision': 0}
    try:
        with sync_playwright() as pw:
            engine = os.environ.get('DASHBOARD_BROWSER', 'chromium')
            options = {'executable_path': os.environ['CHROME']} if engine == 'chromium' and os.environ.get('CHROME') else {}
            browser = getattr(pw, engine).launch(**options)
            page = browser.new_page(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True)
            errors = []
            page.on('pageerror', lambda e: errors.append(str(e)))
            mock(page, OWNER, state)
            login(page, url)
            page.get_by_role('link', name='Мой день').click()
            frame = page.frame_locator('iframe[title="Мой дашборд"]')
            root = frame.locator('#dashboard-blocks')
            calendar = root.locator('[data-dashboard-block="calendar"]')
            habits = root.locator('[data-dashboard-block="habits"]')
            health = root.locator('[data-dashboard-block="health"]')
            first = root.locator('section[data-dashboard-block]').first
            expect(calendar).to_be_visible()
            assert root.locator('section[data-dashboard-block]').first.get_attribute('data-dashboard-block') == 'calendar'
            h2 = calendar.get_by_role('heading', name='Календарь')
            h2.evaluate("el => el.scrollIntoView({block:'center'})")
            page.locator('.sh-main').evaluate('el => el.scrollBy(0, 170)')
            page.wait_for_timeout(120)
            source = h2.bounding_box()
            target = health.bounding_box()
            x, y = source['x'] + 10, source['y'] + 9
            page.mouse.move(x, y)
            page.mouse.down()
            page.wait_for_timeout(410)
            expect(calendar).to_have_class('block-grabbed')
            page.mouse.move(x, min(815, target['y'] + target['height'] * .70), steps=7)
            page.wait_for_timeout(90)
            page.mouse.up()
            assert root.locator('section[data-dashboard-block]').first.get_attribute('data-dashboard-block') == 'health'
            page.reload()
            expect(calendar).to_be_visible()
            assert root.locator('section[data-dashboard-block]').first.get_attribute('data-dashboard-block') == 'health'
            page.locator('.sh-main').evaluate('el => el.scrollTo(0, 0)')
            frame.get_by_role('link', name='Настроить день').click()
            frame.get_by_role('button', name='Выше: Календарь').click()
            assert root.locator('section[data-dashboard-block]').first.get_attribute('data-dashboard-block') == 'calendar'
            assert state['revision'] == 0, 'The order stays in this browser'
            with page.expect_response(lambda r: r.request.method == 'PATCH' and 'private_dashboards' in r.url):
                frame.get_by_role('checkbox', name='Привычки').uncheck()
            assert state['state']['hiddenBlocks'] == ['habits']
            frame.locator('#customize').get_by_role('link', name='‹ Мой день').click()
            expect(habits).to_be_hidden()
            state_block = root.locator('[data-dashboard-block="mood"]')
            state_block.locator('#state-toggle').click()
            with page.expect_response(lambda r: r.request.method == 'PATCH' and 'private_dashboards' in r.url):
                state_block.get_by_role('slider', name='Энергия').press('ArrowRight')
            day = next(iter(state['state']['days'].values()))
            assert day['sliders'] == {'energy': 6}, day
            with page.expect_response(lambda r: r.request.method == 'PATCH' and 'private_dashboards' in r.url):
                state_block.get_by_role('button', name='Убрать отметку: Энергия').click()
            assert next(iter(state['state']['days'].values()))['sliders'] == {}
            calendar.focus()
            page.keyboard.press('ArrowRight')
            expect(calendar.locator('#calendar-label')).to_have_text('Завтра')
            assert not errors, errors
            browser.close()
    finally:
        server.shutdown()


if __name__ == '__main__':
    main()
