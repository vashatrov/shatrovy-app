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

def custom_fields_survive_reload(phone, url):
    names = ['Первое поле', 'Второе поле', 'Третье поле']
    values = ['Один', 'Два', 'Три']
    state = {'state': {}, 'revision': 0}
    pilot_mock(phone, OWNER, state)
    login(phone, url)
    phone.get_by_role('link', name='Дела', exact=True).tap()
    board = phone.frame_locator('iframe[title="Дела"]')
    card = board.locator('[data-drag-task="1"]')
    saved = []
    for name, value in zip(names, values):
        board.locator('#view-more').tap()
        board.locator('#view-options [data-act="fields"]').tap()
        board.locator('[data-panel-act="addfield"]').tap()
        board.locator('#panel [name="name"]').fill(name)
        with phone.expect_response(lambda r: '/rpc/save_private_deeds_pilot' in r.url and r.ok):
            board.locator('#panel button[type="submit"]').tap()
        key = next(k for k, field in state['state']['fields'].items() if field['name'] == name)
        board.get_by_role('button', name='Закрыть', exact=True).tap()
        card.locator('.card').tap()
        board.locator(f'#panel [data-task-field="{key}"]').tap()
        with phone.expect_response(lambda r: '/rpc/save_private_deeds_pilot' in r.url and r.ok):
            board.locator(f'#panel [name="{key}"]').fill(value)
        board.get_by_role('button', name='Назад к карточке').tap()
        board.get_by_role('button', name='Закрыть', exact=True).tap()
        saved.append((key, name, value))
        phone.reload()
        expect(card).to_be_visible()
        for saved_key, saved_name, saved_value in saved:
            chip = card.locator(f'.props [data-property="{saved_key}"]')
            expect(chip).to_have_attribute('title', saved_name)
            expect(chip).to_have_text(saved_value)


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
            if os.getenv('DEEDS_FIELDS_ONLY'):
                custom_fields_survive_reload(browser.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True),url)
                print('Custom fields survive reloads: PASS')
                return
            mac=browser.new_page(viewport={'width':1100,'height':920})
            phone=browser.new_page(viewport={'width':402,'height':874},is_mobile=True,has_touch=True)
            errors=[]
            for page in [mac,phone]:
                page.set_default_timeout(6500)
                page.on('pageerror',lambda error:errors.append(str(error)))
                pilot_mock(page,OWNER,state)
                login(page,url)
            mac.get_by_role('link',name='Дела',exact=True).click()
            board=mac.frame_locator('iframe[title="Дела"]')
            expect(board.get_by_role('heading',name='Дела',exact=True)).to_be_visible()
            menu=board.get_by_role('button',name='Настройки вида')
            menu.click()
            board.get_by_role('button',name='Поля вида').click()
            expect(board.locator('#paneltitle')).to_have_text('Поля карточек канбана')
            board.get_by_role('button',name='Закрыть',exact=True).click()
            row=board.locator('[data-drag-task="7"]')
            expect(row.locator('[data-toggle-step="103"]')).to_be_visible()
            row.locator('[data-act=plan]').click()
            expect(row.locator('[data-act=unplan]')).to_be_visible()

            phone.get_by_role('link',name='Мой дашборд',exact=True).click()
            home=phone.frame_locator('iframe[title="Мой дашборд"]')
            dash=home.frame_locator('iframe[title="Дела на сегодня"]')
            expect(home.get_by_role('heading',name='Календарь')).to_be_attached()
            expect(home.locator('.day-plan')).to_be_hidden()
            expect(home.get_by_role('link',name='Старый список задач')).to_be_attached()
            expect(dash.get_by_role('heading',name='Дела на сегодня 2')).to_be_visible()
            # Set different properties through autosaving editors in separate views.
            row.locator('[data-act=task]').click()
            board.locator('[data-task-field=due]').click()
            board.locator('[name=due]').fill('2027-01-19')
            board.get_by_role('button',name='Назад к карточке').click()
            board.get_by_role('button',name='Закрыть',exact=True).click()
            card=dash.locator('[data-dash-card="7"]')
            card.locator('[data-act=dashexpand]').click()
            # The full board editor and dashboard chips share the same saved properties.
            expect(card.locator('[data-key=due]')).to_contain_text('19',timeout=15000)
            dash.get_by_role('button',name='Поля карточек дашборда').click()
            expect(dash.locator('#paneltitle')).to_have_text('Поля карточек дашборда')
            dash.get_by_role('button',name='Закрыть',exact=True).click()
            def reveal(locator):
                # Auto-scroll in WebKit does not know about the parent's fixed tab bar.
                expect(locator).to_be_visible()
                phone.locator('.sh-main').evaluate('(main, delta) => main.scrollTop += delta', locator.bounding_box()['y']-360)
            step=card.locator('[data-toggle-step="103"]')
            reveal(step)
            step.check()
            expect(dash.locator('#finished-day')).to_have_attribute('open','')
            expect(dash.locator('#finished-day [data-dash-card="7"]')).to_be_visible()
            expect(board.locator('[data-lane="3"] [data-drag-task="7"]')).to_be_attached(timeout=15000)
            mac.reload()
            board=mac.frame_locator('iframe[title="Дела"]')
            done=board.locator('[data-lane="3"] [data-drag-task="7"]')
            expect(done).to_be_visible()
            done.locator('.card').click()
            board.locator('[data-task-field=notes]').click()
            note=board.get_by_role('textbox',name='Заметка')
            note.fill('Первая строка\n'+'Продолжение ' * 45)
            board.get_by_role('button',name='Назад к карточке').click()
            expect(board.locator('[data-task-field=notes]')).to_contain_text('Первая строка')
            board.get_by_role('button',name='Закрыть',exact=True).click()
            expect(done.locator('.kanban-note-preview')).to_contain_text('Первая строка')
            if screenshot:=os.getenv('DEEDS_SCREENSHOT'):
                phone.locator('.sh-main').evaluate('(main) => main.scrollTop=0')
                phone.screenshot(path=screenshot)
            phone.locator('.sh-main').evaluate('(main) => main.scrollTop=0')
            legacy=home.get_by_role('link',name='Старый список задач')
            reveal(legacy)
            legacy.click()
            expect(home.locator('#picker')).to_be_visible()
            partner=browser.new_page()
            pilot_mock(partner,PARTNER,state)
            login(partner,url)
            expect(partner.get_by_role('link',name='Дела',exact=True)).to_have_count(0)
            partner.goto(url+'#/s/deeds')
            expect(partner.locator('iframe[title="Дела"]')).to_have_count(0)
            assert not errors, errors
            custom_fields_survive_reload(browser.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True),url)
            browser.close()
            print('Private deeds pilot UI: PASS')
    finally:
        server.shutdown()

if __name__=='__main__':
    main()
