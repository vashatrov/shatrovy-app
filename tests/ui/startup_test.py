"""Cold startup and foreground session refresh through the mobile app."""
import functools
import http.server
import os
import threading
from time import monotonic
from urllib.parse import urlparse

from playwright.sync_api import expect, sync_playwright
from dashboard_test import FAMILY, OWNER, login, mock, open_section


def main():
    directory = os.environ.get('STARTUP_SITE', 'site')
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(
        http.server.SimpleHTTPRequestHandler, directory=directory))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f'http://127.0.0.1:{server.server_port}/tilda-sim.html'

    try:
        with sync_playwright() as pw:
            engine = os.environ.get('STARTUP_BROWSER', 'chromium')
            options = {'executable_path': os.environ['CHROME']} if engine == 'chromium' and os.environ.get('CHROME') else {}
            browser = getattr(pw, engine).launch(**options)
            page = browser.new_page(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True)
            client_errors = []
            requested = []
            page.on('pageerror', lambda error: client_errors.append(str(error)))
            page.on('request', lambda request: requested.append(urlparse(request.url).path))
            health_chunk = lambda: any('/app-HealthPage-' in path for path in requested)
            mock(page, OWNER, {'state': {}, 'revision': 0})
            login(page, url)
            assert not health_chunk(), requested
            open_section(page, 'Журнал здоровья')
            frame = page.frame_locator('iframe[title="Здоровье"]')
            expect(frame.get_by_role('heading', name='Здоровье')).to_be_visible()

            assert health_chunk(), requested
            family_reads = []
            initial = []
            parallel = {}
            replies = {
                'households': [{'id': FAMILY, 'name': 'Шатровы'}],
                'household_members': [{'user_id': OWNER, 'revoked_at': None}],
                'profiles': [{'user_id': OWNER, 'display_name': 'Владимир'}],
            }

            def fulfilled_only_together(route):
                table = urlparse(route.request.url).path.split('/')[-1]
                family_reads.append(table)
                if table == 'households':
                    if len(family_reads) == 1:
                        initial.append(route)
                    else:
                        route.fulfill(json=replies[table])
                    return
                parallel[table] = route
                if len(parallel) == 2:
                    for name, pending in parallel.items():
                        pending.fulfill(json=replies[name])
                    parallel.clear()

            page.route('**/rest/v1/households?*', fulfilled_only_together)
            page.route('**/rest/v1/household_members?*', fulfilled_only_together)
            page.route('**/rest/v1/profiles?*', fulfilled_only_together)
            page.reload()
            launch = page.get_by_role('status', name='Загрузка Shatrovs')
            expect(launch).to_be_visible()
            expect(launch).to_have_css("background-color", "rgb(10, 10, 10)")
            seal = launch.locator('img')
            expect(seal).to_be_visible()
            assert seal.evaluate('img => img.complete && img.naturalWidth > 0')
            bounds = seal.bounding_box()
            assert bounds and 90 <= bounds['width'] <= 130, bounds
            assert abs(bounds['x'] + bounds['width'] / 2 - 195) < 2, bounds
            expect(page.locator('meta[name="apple-mobile-web-app-title"]')).to_have_attribute('content', 'Shatrovs')
            expect(page.locator('link[rel="apple-touch-icon"][sizes="180x180"]')).to_have_attribute('href', url.replace('tilda-sim.html', 'icon-180.png'))
            if os.environ.get('STARTUP_SCREENSHOT'):
                page.screenshot(path=os.environ['STARTUP_SCREENSHOT'])
            deadline = monotonic() + 5
            while not initial and monotonic() < deadline:
                page.wait_for_timeout(20)
            assert len(initial) == 1
            initial.pop().fulfill(json=replies['households'])
            expect(frame.get_by_role('heading', name='Здоровье')).to_be_visible()
            expect(launch).to_have_count(0)
            assert family_reads[0] == 'households', family_reads
            assert sorted(family_reads) == sorted(replies), family_reads
            print('PASS: health code is deferred, branded splash and touch icon, one bootstrap, parallel membership/profile reads')

            frame.get_by_role('button', name='Добавить запись', exact=True).click()
            expect(frame.get_by_role('heading', name='Что записать?')).to_be_visible()
            old_frame = page.locator('iframe[title="Здоровье"]').element_handle()
            page.evaluate("window.dispatchEvent(new Event('visibilitychange'))")
            deadline = monotonic() + 5
            while len(family_reads) < 6 and monotonic() < deadline:
                page.wait_for_timeout(20)
            assert len(family_reads) == 6, family_reads
            assert old_frame.evaluate('el => el.isConnected')
            expect(frame.get_by_role('heading', name='Что записать?')).to_be_visible()
            print('PASS: foreground auth check preserves the health iframe and open form')

            # A sign-out in another tab must remove the live private screen,
            # even if a response for the old account is still on the way.
            delayed = []
            page.route('**/rest/v1/households?*', lambda route: delayed.append(route))
            page.evaluate("window.dispatchEvent(new Event('visibilitychange'))")
            deadline = monotonic() + 5
            while not delayed and monotonic() < deadline:
                page.wait_for_timeout(20)
            assert len(delayed) == 1
            page.evaluate("""() => {
              localStorage.removeItem('shatrovy-auth');
              window.testBroadcast = new BroadcastChannel('shatrovy-auth');
              window.testBroadcast.postMessage({event: 'SIGNED_OUT', session: null});
            }""")
            expect(page.get_by_label('Email')).to_be_visible()
            delayed.pop().fulfill(json=replies['households'])
            expect(page.get_by_label('Email')).to_be_visible()
            expect(page.locator('iframe[title="Здоровье"]')).to_have_count(0)
            print('PASS: sign-out clears the private screen during a background load')
            assert not client_errors, client_errors
            browser.close()
    finally:
        server.shutdown()


if __name__ == '__main__':
    main()
