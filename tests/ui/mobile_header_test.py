"""Floating bottom tabs never hide the last row; titles stay below the system inset."""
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
            nav = page.get_by_role('navigation', name='Навигация')
            main_scroll = page.locator('.sh-main')
            def content_ends_above_nav():
                assert box(main_scroll)['y'] == 62, 'The system inset must be outside main'
                # Journals scroll inside their frame, which stops above the tabs. Elsewhere the page has room to scroll past them.
                covered = box(main_scroll)['y'] + box(main_scroll)['height'] - box(nav)['y']
                room = main_scroll.evaluate('el => parseFloat(getComputedStyle(el).paddingBottom)')
                assert covered <= room, ('Nav must not cover the last row', covered, room)
                assert box(nav)['y'] + box(nav)['height'] <= 874 - 10
            assert [x.strip() for x in nav.get_by_role('link').all_text_contents()] == ['Мой день', 'Семья']
            content_ends_above_nav()
            # The bar lies below the emulated 812 px viewport; a real click would scroll the document.
            nav.get_by_role('link', name='Семья').dispatch_event('click')
            title = page.get_by_role('heading', name='Семья', exact=True)
            expect(title).to_be_visible()
            assert box(title)['y'] >= 76, box(title)
            content_ends_above_nav()
            page.goto(url + '#/s/products')
            products = page.get_by_role('heading', name='Продукты', exact=True)
            expect(products).to_be_visible()
            assert box(products)['y'] >= 78
            expect(nav.get_by_role('link', name='Семья')).to_have_attribute('aria-current', 'page')

            page.goto(url + '#/s/health')
            frame = page.frame_locator('iframe[title="Здоровье"]')
            heading = frame.get_by_role('heading', name='Здоровье', exact=True)
            add = frame.get_by_role('button', name='Добавить запись', exact=True)
            expect(heading).to_be_visible()
            assert box(main_scroll)['y'] == 62, 'Health scrollport must stop below the status area'
            hb, ab = map(box, (heading, add))
            assert hb['x'] + hb['width'] <= ab['x'] and ab['y'] >= 62, (hb, ab)
            assert 402 - ab['x'] - ab['width'] <= 24, 'No empty slot of the removed menu button'
            add.click()
            expect(frame.get_by_role('heading', name='Что записать?')).to_be_visible()
            frame.get_by_role('button', name='Закрыть новую запись').click()
            content_ends_above_nav()
            print('PASS: bottom navigation, retained standalone safe area, Health +')

            page.goto(url + '#/s/deeds')
            board = page.frame_locator('iframe[title="Дела"]')
            expect(board.get_by_role('heading', name='Дела', exact=True)).to_be_visible()
            expect(board.locator('#summary')).to_have_text('4 в работе · 3 в бэклоге')
            old_viewport = box(main_scroll)
            assert old_viewport['y'] == 62, 'Kanban must begin below just the safe area, not another toolbar'
            # Left padding belongs to the scroll surface, not a clipping
            # strip at the edge of the app when the lanes move underneath it.
            scrollport = board.locator('.board')
            assert abs(box(scrollport)['x']) <= 1, box(scrollport)
            assert board.locator('html').evaluate('el => el.scrollWidth <= el.clientWidth + 1')
            lane = scrollport.locator('.lane').first
            assert box(lane)['x'] >= 16
            # Как в LU: колонки нейтральные, статус различает точка, подпись читается.
            colors = scrollport.evaluate("""el => {
                const lanes = [...el.querySelectorAll('.lane[data-lane]')].filter(lane => /^[012]$/.test(lane.dataset.lane));
                const ctx = el.ownerDocument.createElement('canvas').getContext('2d');
                function rgb(css) {
                    ctx.clearRect(0,0,1,1); ctx.fillStyle=css; ctx.fillRect(0,0,1,1);
                    return [...ctx.getImageData(0,0,1,1).data].slice(0,3);
                }
                const luminance = rgb => rgb.map(c=>c/255).map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4)
                  .reduce((a,c,i)=>a+c*[.2126,.7152,.0722][i],0);
                const result = lanes.map(lane=>{
                    const bg=getComputedStyle(lane).backgroundColor, fg=getComputedStyle(lane.querySelector('.lanehead')).color;
                    const [l,h]=[bg,fg].map(c=>luminance(rgb(c))).sort((a,b)=>a-b);
                    return [getComputedStyle(lane.querySelector('.lanehead .dot')).backgroundColor,(h+.05)/(l+.05)];
                });
                return result;
            }""")
            assert len({c[0] for c in colors}) == 3 and all(c[1] >= 4.5 for c in colors), colors
            assert scrollport.evaluate('el => { el.style.scrollSnapType = "none"; el.scrollLeft = 128; return el.scrollLeft }') >= 120
            assert box(lane)['x'] < 0 and abs(box(scrollport)['x']) <= 1
            scrollport.evaluate('el => { el.scrollLeft = 0; el.style.removeProperty("scroll-snap-type"); }')
            board.locator('[data-drag-task="1"] .card').click()
            expect(board.locator('#panel')).to_be_visible()
            expect(nav).to_be_hidden()
            dialog = box(board.locator('#panel'))
            assert box(main_scroll) == old_viewport, 'Toggling the modal must not move the underlying layout'
            assert 62 <= dialog['y'] <= 92, dialog
            board.get_by_role('button', name='Закрыть', exact=True).click()
            expect(nav).to_be_visible()
            print('PASS: Kanban editor begins below the safe area without a blank toolbar or layout jump')
            browser.close()
    finally:
        server.shutdown()


if __name__ == '__main__':
    main()
