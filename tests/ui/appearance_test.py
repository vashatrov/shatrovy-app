"""Brandbook palette through the shell, mounted frames and appearance settings."""
import functools
import http.server
import os
import threading
from playwright.sync_api import expect, sync_playwright
from dashboard_test import OWNER, login
from deeds_test import pilot_mock

PALETTES = [
    ('Графит', 'dark', 'rgb(10, 10, 10)', '#A6C0D9', 'rgb(166, 192, 217)'),
    ('Фарфор', 'light', 'rgb(243, 244, 242)', '#365972', 'rgb(54, 89, 114)'),
    ('Лён', 'warm', 'rgb(244, 236, 224)', '#3B546B', 'rgb(59, 84, 107)'),
]

def main():
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0),
        functools.partial(http.server.SimpleHTTPRequestHandler, directory='site'))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f'http://127.0.0.1:{server.server_port}/tilda-sim.html'
    try:
        with sync_playwright() as pw:
            engine = os.environ.get('APPEARANCE_BROWSER', 'chromium')
            chrome = os.environ.get('CHROME') if engine == 'chromium' else None
            browser = getattr(pw, engine).launch(**({'executable_path': chrome} if chrome else {}))
            page = browser.new_page(viewport={'width': 320, 'height': 820}, is_mobile=True,
                                    has_touch=True, color_scheme='light')
            errors = []
            page.on('pageerror', lambda e: errors.append(str(e)))
            pilot_mock(page, OWNER, {'state': {}, 'revision': 0})
            # Synthetic read-only empty results for the native list tabs.
            page.route('**/*.supabase.co/rest/v1/**', lambda r:
                       r.fulfill(json=[]) if any(x in r.request.url for x in (
                           '/products', '/shopping_', '/film', '/storage_')) else r.fallback())
            login(page, url)
            shell = page.locator('#sh-root')
            for label, variant, bg, blue_hex, blue_rgb in PALETTES:
                page.goto(url + '#/profile')
                page.locator('.sh-theme-grid label').filter(has_text=label).click()
                page.locator('.sh-accent-option').filter(has_text='Сланец').click()
                expect(shell).to_have_attribute('data-appearance', variant)
                expect(page.locator('.sh-accent-option[data-checked] small')).to_have_text(blue_hex)
                expect(page.locator('.sh-accent-option')).to_have_count(6)
                if variant == 'warm' and os.environ.get('APPEARANCE_SCREENSHOT'):
                    page.screenshot(path=os.environ['APPEARANCE_SCREENSHOT'])
                assert page.locator('.sh-main').evaluate('el => el.scrollWidth <= el.clientWidth + 1')
                page.reload()
                expect(page.locator('input[name=sh-accent][value=blue]')).to_be_checked()
                expect(shell).to_have_attribute('data-appearance', variant)
                for section, title in [('products','Продукты'),('films','Фильмы'),('storage','Хранение')]:
                    page.goto(url + '#/s/' + section)
                    expect(page.get_by_role('heading', name=title, exact=True).first).to_be_visible()
                    expect(shell).to_have_css('background-color', bg)
                    assert shell.evaluate("el => getComputedStyle(el).getPropertyValue('--ui-accent').trim()") == blue_hex
                page.goto(url + '#/s/dashboard')
                dash = page.frame_locator('iframe[title="Мой дашборд"]')
                expect(dash.locator('html')).to_have_attribute('data-appearance', variant)
                expect(dash.locator('body')).to_have_css('background-color', bg)
                embedded = dash.frame_locator('iframe[title="Дела на сегодня"]')
                expect(embedded.locator('html')).to_have_attribute('data-appearance', variant)
                expect(embedded.locator('.dash-today .dash-add-anchor .primary')).to_have_css('color',
                       'rgb(25, 23, 22)' if variant == 'dark' else ('rgb(255, 249, 240)' if variant == 'warm' else 'rgb(255, 255, 255)'))
                percent = embedded.locator('.dash-ring span')
                expect(percent).to_have_text('0%')
                assert percent.evaluate(r'''el => {
                    const css = getComputedStyle(el);
                    const lum = c => {
                        const [r,g,b] = c.match(/\d+/g).slice(0,3).map(n => {
                            const x = Number(n) / 255;
                            return x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4;
                        });
                        return .2126 * r + .7152 * g + .0722 * b;
                    };
                    const a = lum(css.color), b = lum(css.backgroundColor);
                    return (Math.max(a,b) + .05) / (Math.min(a,b) + .05) >= 4.5;
                }'''), variant
                count = embedded.locator('.dash-today .dash-count')
                assert count.evaluate('el => Math.abs(el.offsetWidth - el.offsetHeight) <= 1')
                for cls in ('dash-today', 'dash-attention', 'dash-meter'):
                    assert embedded.locator('.' + cls).evaluate('''el => {
                        const s = getComputedStyle(el);
                        return parseFloat(s.paddingTop) > parseFloat(s.paddingLeft)
                            && parseFloat(s.paddingTop) > parseFloat(s.paddingRight);
                    }'''), (variant, cls)
                plus = embedded.locator('.dash-today [data-act="addTodayMenu"]')
                assert plus.evaluate('''el => el.offsetWidth === 44 && el.offsetHeight === 44
                    && parseFloat(getComputedStyle(el, '::before').width) === 32
                    && getComputedStyle(el).backgroundColor === 'rgba(0, 0, 0, 0)' ''')
                expect(embedded.locator('.dash-heading [data-act="dashfields"]')).to_have_count(0)
                embedded.get_by_role('button', name='Поля карточек дашборда').click()
                expect(embedded.locator('#paneltitle')).to_have_text('Поля карточек дашборда')
                embedded.get_by_role('button', name='Закрыть', exact=True).click()
                page.goto(url + '#/s/deeds')
                board = page.frame_locator('iframe[title="Дела"]')
                expect(board.locator('html')).to_have_attribute('data-appearance', variant)
                expect(board.locator('body')).to_have_css('background-color', bg)
                colors = board.locator('.lane .lanehead').evaluate_all("(elements) => [...new Set(elements.map(el=>getComputedStyle(el).color))]")
                assert len(colors) >= 3, colors
                page.goto(url + '#/s/health/weight')
                health = page.frame_locator('iframe[title="Здоровье"]')
                expect(health.locator('html')).to_have_attribute('data-appearance', variant)
                expect(health.locator('body')).to_have_css('background-color', bg)
                expect(health.locator('#block-weight .period [aria-pressed=true]')).to_have_css('background-color', blue_rgb)
                expect(health.locator('#block-weight').get_by_role('button', name='Год', exact=True)).to_be_visible()

            page.goto(url + '#/profile')
            page.locator('.sh-theme-grid label').filter(has_text='Системная').click()
            page.locator('.sh-accent-option').filter(has_text='Песок').click()
            page.goto(url + '#/s/health/weight')
            health = page.frame_locator('iframe[title="Здоровье"]')
            expect(health.locator('html')).to_have_attribute('data-appearance', 'light')
            health.get_by_role('button', name='Добавить: вес').click()
            field = health.locator('#entry-wizard').get_by_label('Вес, кг')
            field.fill('88,8')
            page.emulate_media(color_scheme='dark')
            expect(health.locator('html')).to_have_attribute('data-appearance', 'dark')
            expect(field).to_have_value('88,8')
            expect(health.locator('#block-weight .period [aria-pressed=true]')).to_have_css('background-color', 'rgb(217, 195, 164)')
            assert not errors, errors
            print('PASS: five accent options and theme defaults; slate in three themes across native sections and three frames; reload and live system change retain settings/open draft')
            browser.close()
    finally:
        server.shutdown()

if __name__ == '__main__':
    main()
