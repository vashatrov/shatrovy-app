"""Private pilot: one task across two screens and concurrent form submissions."""
import functools
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
import threading
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright, expect
from dashboard_test import OWNER, PARTNER, login, mock

def pilot_mock(page, user, pilot):
    mock(page,user,{'state':{},'revision':0})
    def handle(route):
        path=urlparse(route.request.url).path
        if path=='/rest/v1/private_deeds_pilots':
            data=[] if user!=OWNER else [{'owner_id':OWNER,**pilot}]
            route.fulfill(json=data)
        elif path=='/rest/v1/rpc/save_private_deeds_pilot':
            req=route.request.post_data_json
            if user!=OWNER or req['p_expected']!=pilot['revision']:
                route.fulfill(status=200,content_type='application/json',body='null')
            else:
                pilot.update(state=req['p_state'],revision=pilot['revision']+1)
                route.fulfill(json=pilot['revision'])
        else:
            route.fallback()
    page.route('**/*.supabase.co/**',handle)

def main():
    server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(SimpleHTTPRequestHandler,directory='site'))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    url=f'http://127.0.0.1:{server.server_port}/tilda-sim.html'
    state={'state':{},'revision':0}
    try:
        with sync_playwright() as p:
            engine=os.getenv('DEEDS_BROWSER','chromium')
            args={'executable_path':os.environ['CHROME']} if engine=='chromium' and os.getenv('CHROME') else {}
            browser=getattr(p,engine).launch(**args)
            mac=browser.new_page(viewport={'width':1100,'height':920})
            phone=browser.new_page(viewport={'width':402,'height':874},is_mobile=True,has_touch=True)
            errors=[]
            for page in [mac,phone]:
                page.on('pageerror',lambda error:errors.append(str(error)))
                pilot_mock(page,OWNER,state)
                login(page,url)
            mac.get_by_role('link',name='Дела',exact=True).click()
            board=mac.frame_locator('iframe[title="Дела"]')
            expect(board.get_by_role('heading',name='Дела',exact=True)).to_be_visible()
            row=board.locator('[data-drag-task="7"]')
            row.get_by_role('button',name='На сегодня',exact=True).click()
            expect(row.get_by_role('button',name='✓ На сегодня',exact=True)).to_be_visible()
            phone.get_by_role('link',name='Мой дашборд',exact=True).click()
            dash=phone.frame_locator('iframe[title="Сделать сегодня · пилот"]')
            expect(dash.get_by_role('heading',name='Сделать сегодня 2')).to_be_visible()
            row.locator('[data-act=task]').click()
            dash.locator('[data-act=task][data-id="7"]').click()
            board.locator('[name=due]').fill('2027-01-19')
            board.get_by_role('button',name='Сохранить',exact=True).click()
            expect(board.get_by_role('dialog')).not_to_be_visible()
            long_note = 'Одновременная правка заметки на телефоне\n' + 'Текст заметки. ' * 45
            note = dash.get_by_role('textbox',name='Заметка')
            initial_height = note.evaluate('el => el.clientHeight')
            note.fill(long_note)
            assert note.evaluate('el => el.clientHeight') > initial_height
            dash.get_by_role('button',name='Сохранить',exact=True).click()
            expect(dash.get_by_role('dialog')).not_to_be_visible()
            dash.locator('[data-act=task][data-id="7"]').click()
            expect(dash.locator('[name=due]')).to_have_value('2027-01-19')
            expect(dash.get_by_role('textbox',name='Заметка')).to_have_value(long_note)
            dash.locator('[data-toggle-step="103"]').check()
            dash.get_by_role('button',name='Сохранить',exact=True).click()
            expect(dash.get_by_role('heading',name='Сделано сегодня 1')).to_be_visible()
            mac.reload()
            board=mac.frame_locator('iframe[title="Дела"]')
            expect(board.locator('[data-lane="3"] [data-drag-task="7"]')).to_be_visible()
            board.locator('[data-drag-task="7"] [data-act=task]').click()
            def open_completed(current):
                completed = current.locator('[data-act=task][data-id="7"]')
                expect(completed).to_be_visible()
                # WebKit's synthetic scroll-into-view does not account for
                # the fixed app bottom bar. Swipe to put the card above it.
                phone.bring_to_front()
                phone.locator('.sh-main').evaluate('(main, delta) => main.scrollTop += delta', completed.bounding_box()['y'] - 300)
                completed.click()
            open_completed(dash)
            board.get_by_role('textbox',name='Заметка').fill('Версия с Mac')
            board.get_by_role('button',name='Сохранить',exact=True).click()
            expect(board.get_by_role('dialog')).not_to_be_visible()
            dash.get_by_role('textbox',name='Заметка').fill('Версия с телефона')
            dash.get_by_role('button',name='Сохранить',exact=True).click()
            conflict=phone.get_by_role('dialog')
            expect(conflict.get_by_text('Версия с Mac',exact=True)).to_be_visible()
            expect(conflict.get_by_text('Версия с телефона',exact=True)).to_be_visible()
            conflict.get_by_label('Моя правка').check()
            conflict.get_by_role('button',name='Сохранить выбор').click()
            expect(conflict).not_to_be_visible()
            phone.reload()
            dash=phone.frame_locator('iframe[title="Сделать сегодня · пилот"]')
            open_completed(dash)
            expect(dash.get_by_role('textbox',name='Заметка')).to_have_value('Версия с телефона')
            partner=browser.new_page()
            pilot_mock(partner,PARTNER,state)
            login(partner,url)
            expect(partner.get_by_role('link',name='Дела',exact=True)).to_have_count(0)
            partner.goto(url+'#/s/deeds')
            expect(partner.locator('iframe[title="Дела"]')).to_have_count(0)
            assert not errors, errors
            browser.close()
            print('Private deeds pilot UI: PASS')
    finally:
        server.shutdown()

if __name__=='__main__':
    main()
