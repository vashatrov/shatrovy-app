"""Profile health reminders with one synthetic device; no permission dialog or live credentials."""
import functools
import http.server
import os
import threading
from playwright.sync_api import expect, sync_playwright
from dashboard_test import OWNER, PARTNER, login
from deeds_test import pilot_mock

def main():
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0),
        functools.partial(http.server.SimpleHTTPRequestHandler, directory='site'))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f'http://127.0.0.1:{server.server_port}/tilda-sim.html'
    state = {}
    payloads = []
    try:
        with sync_playwright() as pw:
            engine=os.environ.get('REMINDERS_BROWSER','chromium')
            browser = getattr(pw,engine).launch(**({'executable_path':os.environ['CHROME']} if engine=='chromium' and os.environ.get('CHROME') else {}))
            page = browser.new_page(viewport={'width':320,'height':820},is_mobile=True,has_touch=True)
            page.add_init_script("""Object.defineProperty(window,'pushManager',{value:{
                getSubscription:async()=>window.mockSub??null,
                subscribe:async()=>window.mockSub={
                    endpoint:'https://web.push.apple.com/mock',
                    toJSON(){return {endpoint:this.endpoint,keys:{auth:'A'.repeat(22),p256dh:'B'.repeat(87)}}},
                    unsubscribe:async()=>{window.mockSub=null;return true}
                }
            }}); if (!window.Notification) Object.defineProperty(window,'Notification',{value:class {}}); Object.defineProperty(Notification,'permission',{get:()=>window.mockSub?'granted':'default'});""")
            pilot_mock(page, OWNER, {'state':{}, 'revision':0})
            page.route('**/*.supabase.co/functions/v1/health-reminders',lambda r:r.fulfill(json={'publicKey':'B'*87}))
            page.route('**/*.supabase.co/auth/v1/user',lambda r:r.fulfill(json={'id':OWNER,'email':'fixture@example.invalid'}))
            def handle(route):
                method=route.request.method
                if method=='GET':
                    route.fulfill(json=[state.copy()] if state else [])
                else:
                    values=route.request.post_data_json
                    assert 'owner_id' not in values
                    if method=='PATCH':
                        assert 'owner_id=eq.' + OWNER in route.request.url
                    if not state:
                        state.update(dict(sleep_enabled=True,sleep_time='13:00:00',weight_enabled=True,weight_time='13:00:00',subscription=None))
                    state.update(values)
                    payloads.append(values)
                    route.fulfill(json=state.copy())
            page.route('**/*.supabase.co/rest/v1/private_health_reminder_settings*',handle)
            login(page,url)
            page.goto(url+'#/profile')
            section=page.get_by_role('region',name='Напоминания')
            expect(section.get_by_label('Время напоминания: сон')).to_have_value('13:00')
            expect(section.get_by_label('Время напоминания: вес')).to_have_value('13:00')
            section.get_by_role('button',name='Включить уведомления').click()
            expect(section.get_by_text('Уведомления включены на этом устройстве.')).to_be_visible()
            section.get_by_label('Время напоминания: вес').fill('15:42')
            expect(section.get_by_label('Время напоминания: вес')).to_be_enabled()
            section.get_by_role('checkbox',name='Сон',exact=True).uncheck()
            expect(section.get_by_label('Время напоминания: сон')).to_be_disabled()
            expect(section.get_by_label('Время напоминания: вес')).to_have_value('15:42')
            expect(section.get_by_label('Время напоминания: вес')).to_be_enabled()
            assert state['sleep_enabled'] is False
            section.get_by_role('button',name='Отключить уведомления').click()
            expect(section.get_by_role('button',name='Включить уведомления')).to_be_enabled()
            assert state['subscription'] is None
            page.reload()
            expect(section.get_by_role('checkbox',name='Сон',exact=True)).not_to_be_checked()
            expect(section.get_by_label('Время напоминания: вес')).to_have_value('15:42')
            assert page.locator('.sh-main').evaluate('el => el.scrollWidth <= el.clientWidth + 1')
            if os.environ.get('REMINDERS_SCREENSHOT'):
                section.screenshot(path=os.environ['REMINDERS_SCREENSHOT'])
            guest=browser.new_page(viewport={'width':320,'height':820}, is_mobile=True,has_touch=True)
            pilot_mock(guest,PARTNER,{'state':{},'revision':0})
            login(guest,url)
            guest.goto(url+'#/profile')
            expect(guest.get_by_role('heading',name='Профиль')).to_be_visible()
            expect(guest.get_by_role('region',name='Напоминания')).to_have_count(0)
            assert len(payloads)==4, payloads
            browser.close()
            print('PASS: defaults, opt-in and off, independent daily preferences, persistence, partner and 320px fit')
    finally:
        server.shutdown()

if __name__ == '__main__':
    main()
