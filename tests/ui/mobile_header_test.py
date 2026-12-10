"""Mobile menu shares an existing title row, never a second blank strip."""
import functools
import http.server
import os
import threading

from playwright.sync_api import expect, sync_playwright
from dashboard_test import OWNER, login
from deeds_test import pilot_mock


def box(locator):
    bounds = locator.bounding_box()
    assert bounds is not None, f'No bounds for {locator}'
    return bounds


def main():
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(
        http.server.SimpleHTTPRequestHandler, directory='site'))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f'http://127.0.0.1:{server.server_port}/tilda-sim.html'
    try:
        with sync_playwright() as pw:
            if os.environ.get('MOBILE_HEADER_BROWSER') == 'webkit':
                browser = pw.webkit.launch()
            else:
                chrome = os.environ.get('CHROME')
                browser = pw.chromium.launch(**({'executable_path': chrome} if chrome else {}))
            page = browser.new_page(viewport={'width': 402, 'height': 812},
                                    screen={'width': 402, 'height': 874}, is_mobile=True, has_touch=True)
            page.add_init_script("Object.defineProperty(navigator, 'standalone', {value: true})")
            pilot_mock(page, OWNER, {'state': {}, 'revision': 0})
            login(page, url)
            menu = page.get_by_role('button', name='Меню')
            main_scroll = page.locator('.sh-main')
            title = page.get_by_role('heading', name='Шатровы', exact=True)
            assert box(main_scroll)['y'] == 0, 'Main still waits underneath a toolbar'
            assert 62 <= box(menu)['y'] <= 70, 'Menu must respect the synthetic system safe inset'
            assert box(title)['y'] <= box(menu)['y'] + box(menu)['height']
            menu.click()
            nav = page.get_by_role('navigation', name='Навигация')
            expect(nav).to_be_visible()
            nav.get_by_role('link', name='Поиск').click()
            expect(page.get_by_role('heading', name='Поиск', exact=True)).to_be_visible()
            assert box(main_scroll)['y'] == 0, 'Regular search screen should also reclaim the top row'

            page.goto(url + '#/s/health')
            frame = page.frame_locator('iframe[title="Здоровье"]')
            heading = frame.get_by_role('heading', name='Здоровье', exact=True)
            add = frame.get_by_role('button', name='Добавить запись', exact=True)
            expect(heading).to_be_visible()
            assert box(main_scroll)['y'] == 0, 'Health iframe still waits underneath a toolbar'
            hb, ab, mb = map(box, (heading, add, menu))
            assert abs(ab['y'] - mb['y']) <= 2, (ab, mb)
            assert hb['x'] + hb['width'] <= ab['x'] and ab['x'] + ab['width'] + 7 <= mb['x'], (hb, ab, mb)
            assert mb['y'] >= 62 and ab['y'] >= 62, 'Both buttons must be below the status area'
            add.click()
            expect(frame.get_by_role('heading', name='Что записать?')).to_be_visible()
            frame.get_by_role('button', name='Закрыть новую запись').click()
            menu.click()
            expect(nav).to_be_visible()
            print('PASS: shared compact title row, retained standalone safe area, independent Health + and navigation menu')

            page.goto(url + '#/s/deeds')
            board = page.frame_locator('iframe[title="Дела"]')
            expect(board.get_by_role('heading', name='Дела', exact=True)).to_be_visible()
            old_viewport = box(main_scroll)
            assert old_viewport['y'] == 62, 'Kanban must begin below just the safe area, not another toolbar'
            menu.click()
            expect(nav.get_by_role('link', name='Мой дашборд', exact=True)).to_be_visible()
            menu.click()
            board.locator('[data-drag-task="1"] .card').click()
            expect(board.locator('#panel')).to_be_visible()
            expect(menu).to_be_hidden()
            dialog = box(board.locator('#panel'))
            assert box(main_scroll) == old_viewport, 'Toggling the modal must not move the underlying layout'
            assert 62 <= dialog['y'] <= 80, dialog
            board.get_by_role('button', name='Закрыть', exact=True).click()
            expect(menu).to_be_visible()
            print('PASS: Kanban editor begins below the safe area without a blank toolbar or layout jump')
            browser.close()
    finally:
        server.shutdown()


if __name__ == '__main__':
    main()
