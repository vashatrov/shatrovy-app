"""Brandbook palette through the shell, mounted frames and appearance settings."""
import functools
import http.server
import os
import threading
from playwright.sync_api import expect, sync_playwright
from dashboard_test import OWNER, login
from deeds_test import pilot_mock

PALETTES = [
    ('Графит', 'dark', 'rgb(18, 18, 18)', '#9DBFE6', 'rgb(157, 191, 230)'),
    ('Бумага', 'light', 'rgb(243, 242, 239)', '#2F5D8C', 'rgb(47, 93, 140)'),
    ('Серый', 'gray', 'rgb(240, 240, 240)', '#2F5D8C', 'rgb(47, 93, 140)'),
    ('Ночь', 'night', 'rgb(16, 18, 21)', '#9DBFE6', 'rgb(157, 191, 230)'),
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
                page.goto(url + '#/appearance')
                page.locator('.sh-theme-grid label').filter(has_text=label).click()
                page.locator('.sh-accent-option').filter(has_text='Синий').click()
                expect(shell).to_have_attribute('data-appearance', variant)
                expect(page.locator('.sh-accent-option[data-checked] small')).to_have_text(blue_hex)
                expect(page.locator('.sh-accent-option')).to_have_count(6)
                if variant == 'gray' and os.environ.get('APPEARANCE_SCREENSHOT'):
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
                embedded.get_by_role('heading', name='Дела на сегодня').wait_for()
                # Every small label and reason stays readable on its card.
                low = embedded.locator('.lu-day').evaluate(r"""root => {
                    const lum = c => {
                        const [r,g,b] = c.match(/[\d.]+/g).slice(0,3).map(n => {
                            const x = Number(n) / 255;
                            return x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4;
                        });
                        return .2126 * r + .7152 * g + .0722 * b;
                    };
                    const under = el => { for (; el; el = el.parentElement) { const c = getComputedStyle(el).backgroundColor; if (!/, 0\)$/.test(c)) return c; }
                        return getComputedStyle(root).getPropertyValue('--ui-bg').trim().slice(1).match(/../g).map(h => parseInt(h,16)).join(' '); };
                    return [...root.querySelectorAll('.lu-label,.dash-reason,.lu-meta,.lu-pill,.lu-add span,.lu-progress b')].filter(el => el.offsetWidth).map(el => {
                        const a = lum(getComputedStyle(el).color), b = lum(under(el));
                        return [el.className, (Math.max(a,b) + .05) / (Math.min(a,b) + .05)];
                    }).filter(x => x[1] < 4.5);
                }""")
                assert not low, (variant, low)
                add = embedded.locator('.dash-today [data-act="addTodayMenu"]')
                assert add.evaluate('el => el.offsetHeight >= 44')
                dash.get_by_role('link', name='Настроить день').click()
                dash.get_by_role('button', name='Поля карточек дел').click()
                expect(embedded.locator('#paneltitle')).to_have_text('Поля карточек дашборда')
                embedded.get_by_role('button', name='Закрыть', exact=True).click()
                page.goto(url + '#/s/deeds')
                board = page.frame_locator('iframe[title="Дела"]')
                expect(board.locator('html')).to_have_attribute('data-appearance', variant)
                expect(board.locator('body')).to_have_css('background-color', bg)
                colors = board.locator('.lane .lanehead .dot').evaluate_all("(elements) => [...new Set(elements.map(el=>getComputedStyle(el).backgroundColor))]")
                assert len(colors) >= 3, colors
                page.goto(url + '#/s/health/weight')
                health = page.frame_locator('iframe[title="Здоровье"]')
                expect(health.locator('html')).to_have_attribute('data-appearance', variant)
                expect(health.locator('body')).to_have_css('background-color', bg)
                expect(health.locator('#block-weight .period [aria-pressed=true]')).to_have_css('background-color', blue_rgb)
                expect(health.locator('#block-weight').get_by_role('button', name='Год', exact=True)).to_be_visible()

            # Choices saved by earlier versions keep a close relative instead of resetting.
            page.evaluate("localStorage.setItem('shatrovy-theme','warm'); localStorage.setItem('shatrovy-accent','clay')")
            page.goto(url + '#/appearance')
            page.reload()
            expect(page.locator('input[name=sh-theme][value=light]')).to_be_checked()
            expect(page.locator('input[name=sh-accent][value=terracotta]')).to_be_checked()
            page.locator('.sh-theme-grid label').filter(has_text='Как в системе').click()
            page.locator('.sh-accent-option').filter(has_text='Охра').click()
            page.goto(url + '#/s/health/weight')
            health = page.frame_locator('iframe[title="Здоровье"]')
            expect(health.locator('html')).to_have_attribute('data-appearance', 'light')
            health.get_by_role('button', name='Добавить: вес').click()
            field = health.locator('#entry-wizard').get_by_label('Вес, кг')
            field.fill('88,8')
            page.emulate_media(color_scheme='dark')
            expect(health.locator('html')).to_have_attribute('data-appearance', 'dark')
            expect(field).to_have_value('88,8')
            expect(health.locator('#block-weight .period [aria-pressed=true]')).to_have_css('background-color', 'rgb(221, 190, 122)')
            assert not errors, errors
            print('PASS: five accent options and theme defaults; old choices migrate; blue in four themes across native sections and three frames; reload and live system change retain settings/open draft')
            browser.close()
    finally:
        server.shutdown()

if __name__ == '__main__':
    main()
