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
            page.get_by_role('link', name='Мой дашборд').click()
            heading = page.get_by_role('heading', name='Мой дашборд', exact=True)
            menu = page.get_by_role('button', name='Меню', exact=True)
            expect(heading).to_be_visible()
            expect(menu).to_be_visible()
            assert menu.bounding_box()['y'] < heading.bounding_box()['y'] + heading.bounding_box()['height']
            assert menu.bounding_box()['x'] >= heading.bounding_box()['x'] + heading.bounding_box()['width']
            assert page.locator('.sh-mobile-toolbar').evaluate("el => getComputedStyle(el).position") == 'absolute'
            menu.tap()
            expect(page.get_by_role('navigation', name='Навигация')).to_be_visible()
            page.keyboard.press('Escape')
            expect(menu).to_be_focused()
            frame = page.frame_locator('iframe[title="Мой дашборд"]')
            root = frame.locator('#dashboard-blocks')
            calendar = root.locator('[data-dashboard-block="calendar"]')
            habits = root.locator('[data-dashboard-block="habits"]')
            handle = calendar.get_by_role('button', name='Переместить блок «Календарь»')
            expect(handle).to_be_visible()
            assert root.locator('section[data-dashboard-block]').first.get_attribute('data-dashboard-block') == 'calendar'
            h2 = calendar.get_by_role('heading', name='Календарь')
            h2.evaluate("el => el.scrollIntoView({block:'center'})")
            page.locator('.sh-main').evaluate('el => el.scrollBy(0, 170)')
            page.wait_for_timeout(120)
            source = h2.bounding_box()
            target = habits.bounding_box()
            x, y = source['x'] + 10, source['y'] + 9
            page.mouse.move(x, y)
            page.mouse.down()
            page.wait_for_timeout(410)
            expect(calendar).to_have_class('block-grabbed')
            page.mouse.move(x, min(815, target['y'] + target['height'] * .70), steps=7)
            page.wait_for_timeout(90)
            page.mouse.up()
            assert root.locator('section[data-dashboard-block]').first.get_attribute('data-dashboard-block') == 'habits'
            page.reload()
            expect(handle).to_be_visible()
            assert root.locator('section[data-dashboard-block]').first.get_attribute('data-dashboard-block') == 'habits'
            handle.click()
            calendar.get_by_role('button', name='Выше').click()
            assert root.locator('section[data-dashboard-block]').first.get_attribute('data-dashboard-block') == 'calendar'
            calendar.focus()
            page.keyboard.press('ArrowRight')
            expect(calendar.locator('#calendar-label')).to_have_text('Завтра')
            assert state['revision'] == 0 and not errors, errors
            browser.close()
    finally:
        server.shutdown()


if __name__ == '__main__':
    main()
