"""Browser layout on Mac; same workflows and fixtures, no real data."""
import functools
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
import threading
from playwright.sync_api import expect, sync_playwright
from deeds_test import pilot_mock, OWNER, PARTNER, login


def desktop(browser, url):
    page=browser.new_page(viewport={'width':1360,'height':920})
    page.add_init_script("try {localStorage.setItem('shatrovy-theme','dark'); localStorage.setItem('shatrovy-accent','sage')} catch {}")
    state={'state':{},'revision':0}
    today = datetime.now(ZoneInfo('Europe/Moscow')).date()
    comment = 'Темп держал ровно, запись с часов. ' * 14
    health = [{'id':f'10000000-0000-4000-8000-{i+1:012}', 'kind':'run',
                'entry_day':(today-timedelta(days=i)).isoformat(),'revision':0,
                'fields':{'km':2.31,'dur':'18:39','type':'Дорожка','pulse':115,
                          'cadence':156,'note':comment.strip()}} for i in range(4)]
    pilot_mock(page, OWNER, state, {'state':{},'revision':0,'health_rows':health})
    errors=[]
    page.on('pageerror', lambda e: errors.append(str(e)))
    login(page,url)
    sidebar=page.get_by_role('complementary',name='Боковое меню')
    expect(sidebar).to_be_visible()
    dashboard=sidebar.get_by_role('link', name='Раздел: Дашборд', exact=True)
    expect(dashboard).to_be_visible()
    dashboard.click()
    frame=page.frame_locator('iframe[title="Мой дашборд"]')
    expect(frame.locator('html')).to_have_attribute('data-desktop-browser','')
    board=frame.frame_locator('iframe[title="Дела на сегодня"]')
    expect(board.get_by_role('heading',name='План на день')).to_be_visible()
    left=frame.locator('#dashboard-plan-column').bounding_box()
    right=frame.locator('#dashboard-blocks').bounding_box()
    assert left and right and right['x']>=left['x']+left['width']+10 and abs(left['y']-right['y'])<=2,(left,right)
    assert page.locator('.sh-main').evaluate('el => el.scrollWidth <= el.clientWidth')
    if screen:=os.environ.get('DESKTOP_SCREENSHOT'):
        page.screenshot(path=screen)
    frame.get_by_role('button',name='Добавить на сегодня',exact=True).click()
    expect(board.get_by_label('Название',exact=True)).to_be_focused()
    board.get_by_label('Название',exact=True).fill('Проверка браузерной версии')
    with page.expect_response(lambda r:'/rpc/save_private_deeds_pilot' in r.url and r.ok):
        board.locator('#dash-quick-form').get_by_role('button',name='Добавить на сегодня',exact=True).click()
    created=next(t for t in state['state']['tasks'] if t['title']=='Проверка браузерной версии')
    assert created['status']==1 and created.get('planned')

    sidebar.get_by_role('link',name='Раздел: Дела',exact=True).click()
    deeds=page.frame_locator('iframe[title="Дела"]')
    expect(deeds.locator('html')).to_have_attribute('data-desktop-browser','')
    lane=deeds.locator('.lane').first
    expect(lane).to_be_visible()
    saved_card=deeds.locator(f'[data-lane="1"] [data-drag-task="{created["id"]}"] .card')
    expect(saved_card).to_contain_text('Проверка браузерной версии')
    if browser.browser_type.name=='chromium':
        with page.expect_response(lambda r:'/rpc/save_private_deeds_pilot' in r.url and r.ok):
            saved_card.drag_to(deeds.locator('[data-lane="2"]'),target_position={'x':40,'y':20})
        expect(deeds.locator(f'[data-lane="2"] [data-drag-task="{created["id"]}"]')).to_be_visible()
    card=deeds.locator('[data-drag-task="1"] .card')
    card.click()
    panel=deeds.get_by_role('dialog')
    expect(panel).to_be_visible()
    outer=page.locator('iframe[title="Дела"]').bounding_box()
    drawer=panel.bounding_box()
    assert outer and drawer and abs(drawer['x']+drawer['width']-(outer['x']+outer['width']-8))<=2,(outer,drawer)
    panel.get_by_role('button',name='Закрыть',exact=True).click()

    sidebar.get_by_role('link',name='Раздел: Здоровье',exact=True).click()
    journal=page.frame_locator('iframe[title="Здоровье"]')
    expect(journal.locator('html')).to_have_attribute('data-desktop-browser','')
    cells=journal.locator('#block-weight .tracker-content').first
    expect(cells).to_be_visible()
    assert cells.evaluate("(el) => getComputedStyle(el).gridTemplateColumns.split(' ').length === 2")
    assert page.locator('.sh-main').evaluate("el => getComputedStyle(el).overflowY === 'hidden'")
    if not journal.locator('#block-run').is_visible():
        journal.get_by_role('button',name='Бег',exact=True).click()
    run = journal.locator('#block-run')
    wrap = run.locator('.table-wrap')
    for width in (960,1160,1360,1720):
        page.set_viewport_size({'width':width,'height':920})
        expect(wrap.locator('tbody tr')).to_have_count(3)
        for label in ('Дата','Км','Время','Темп/км','Тип','Пульс','Каденс','Комментарий'):
            head = wrap.get_by_role('columnheader',name=label,exact=True)
            expect(head.locator('svg')).to_be_visible()
            expect(head).to_have_attribute('title',label)
        assert wrap.evaluate("""el => {
            const rows = [...el.querySelectorAll('tbody tr')];
            const first = rows[0], note = first.querySelector('.comment-cell');
            return rows[2].getBoundingClientRect().bottom <= el.getBoundingClientRect().bottom + 1 &&
                [...first.cells].slice(0,7).every(cell => {
                  const value = document.createRange();
                  value.selectNodeContents(cell.querySelector('button') || cell);
                  return value.getClientRects().length === 1 &&
                      value.getBoundingClientRect().width <= cell.clientWidth - 12;
                }) && note.scrollWidth > note.clientWidth &&
                getComputedStyle(note).textOverflow === 'ellipsis' &&
                (el.scrollWidth > el.clientWidth) ===
                    (getComputedStyle(el.previousElementSibling).display !== 'none');
        }"""), width
    if screen:=os.environ.get('RUN_SCREENSHOT'):
        wrap.scroll_into_view_if_needed()
        run.locator('.log').screenshot(path=screen)
    wrap.get_by_role('button', name='Открыть запись:',exact=False).first.click()
    expect(journal.locator('#entry-info')).to_contain_text(comment.strip())
    journal.locator('#entry-info').get_by_role('button',name='Закрыть детали',exact=True).click()
    run.get_by_role('button',name='Вся история').click()
    expect(wrap.locator('tbody tr')).to_have_count(4)
    run.get_by_role('button',name='Свернуть историю').click()
    expect(wrap.locator('tbody tr')).to_have_count(3)
    page.locator('.sh-desktop-toolbar').get_by_role('link',name='Поиск по приложению').click()
    expect(page.get_by_role('heading',name='Поиск',exact=True)).to_be_visible()
    sidebar.get_by_role('link',name='Семья',exact=True).click()
    page.keyboard.press('Control+k')
    expect(page.get_by_role('heading',name='Поиск',exact=True)).to_be_visible()

    # Real narrow viewport uses unchanged mobile controls and hides desktop-only UI.
    page.set_viewport_size({'width':390,'height':844})
    expect(page.locator('.sh-desktop-toolbar')).to_be_hidden()
    expect(page.get_by_role('navigation',name='Навигация')).to_be_visible()
    assert not errors,errors

    partner=browser.new_page(viewport={'width':1360,'height':920})
    pilot_mock(partner,PARTNER,{'state':{},'revision':0})
    login(partner,url)
    for label in ('Дашборд','Дела','Здоровье'):
        expect(partner.get_by_role('link',name='Раздел: '+label,exact=True)).to_have_count(0)
    expect(partner.get_by_role('link',name='Раздел: Продукты')).to_be_visible()
    print('PASS: desktop navigation/access, dashboard columns, drawer, health split, keyboard and mobile')


if __name__=='__main__':
    with ThreadingHTTPServer(('127.0.0.1',0),functools.partial(SimpleHTTPRequestHandler,directory='site')) as srv:
        threading.Thread(target=srv.serve_forever,daemon=True).start()
        with sync_playwright() as pw:
            if os.environ.get('DESKTOP_BROWSER')=='webkit':
                browser=pw.webkit.launch()
            else:
                chrome=os.environ.get('CHROME')
                browser=pw.chromium.launch(**({'executable_path': chrome} if chrome else {}))
            desktop(browser,f'http://127.0.0.1:{srv.server_port}/tilda-sim.html')
            browser.close()
