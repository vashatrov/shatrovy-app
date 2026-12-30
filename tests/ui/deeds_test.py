"""Private pilot: one task across two screens and concurrent form submissions."""
from datetime import datetime, timezone
import functools
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
import re
import threading
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright, expect
from dashboard_test import OWNER, PARTNER, login, mock, open_section

def pilot_mock(page, user, pilot, dashboard=None):
    mock(page,user,dashboard if dashboard is not None else {'state':{},'revision':0})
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
    open_section(phone, 'Дела')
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


def archive_and_cancellation_are_distinct(phone, url):
    state = {'state': {}, 'revision': 0}
    pilot_mock(phone, OWNER, state)
    login(phone, url)
    open_section(phone, 'Дела')
    board = phone.frame_locator('iframe[title="Дела"]')
    task = board.locator('[data-drag-task="7"]')
    title = task.locator('.card').inner_text().split('\n')[0].strip()
    search = board.get_by_role('searchbox')
    before = board.locator('[data-drag-task]').count()
    search.fill(title.upper())
    expect(task).to_be_visible()
    assert board.locator('[data-drag-task]').count() < before
    search.fill('такого дела нет'); expect(board.locator('[data-drag-task]')).to_have_count(0)
    search.fill(''); expect(board.locator('[data-drag-task]')).to_have_count(before)
    task.locator('[data-act=plan]').tap()
    task.locator('[data-act=task]').tap()
    board.locator('[data-task-field=status]').tap()
    board.get_by_role('button', name='Отменено', exact=True).tap()
    board.get_by_role('button', name='Закрыть', exact=True).tap()
    expect(board.locator('[data-lane="4"]').locator('[data-drag-task="7"]')).to_be_visible()
    expect(task.locator('[data-toggle-step="101"]')).to_be_checked()
    expect(task.locator('[data-toggle-step="103"]')).not_to_be_checked()
    expect(task.locator('[data-act=plan], [data-act=unplan]')).to_have_count(0)
    phone.goto(url+'#/s/dashboard')
    today = phone.frame_locator('iframe[title="Мой дашборд"]').frame_locator('iframe[title="Дела на сегодня"]')
    expect(today.get_by_role('heading', name='Дела на сегодня', exact=False)).to_be_visible()
    expect(today.locator('[data-dash-card="7"]')).to_have_count(0)
    phone.goto(url+'#/s/deeds')
    task.locator('[data-act=task]').tap()
    board.get_by_role('button', name='В архив', exact=True).tap()
    with phone.expect_response(lambda r: '/rpc/save_private_deeds_pilot' in r.url and r.ok):
        board.get_by_role('button', name='В архив', exact=True).tap()
    expect(task).to_have_count(0)
    phone.reload()
    def history():
        board.get_by_role('button', name='Настройки вида').tap()
        board.get_by_role('button', name='Архив задач').tap()
    history()
    expect(board.get_by_role('button', name='Собрать первый урок', exact=True)).to_be_visible()
    with phone.expect_response(lambda r: '/rpc/save_private_deeds_pilot' in r.url and r.ok):
        board.get_by_role('button', name='Вернуть', exact=True).tap()
    board.get_by_role('button', name='Закрыть', exact=True).first.tap()
    expect(board.locator('[data-lane="4"]').locator('[data-drag-task="7"]')).to_be_visible()

    # Real migration shape on the same entry point, but only invented data.
    stored=state['state']
    stored['tasks'].extend([
        {'id':2**52+8,'notionId':'a'*32,'title':'История без исходного статуса','sourceStage':'Архив','archived':True,'status':0,'tag':'Исходная категория','planned':'','steps':[]},
        {'id':2**52+9,'notionId':'b'*32,'title':'Импортированная активная','status':0,'tag':'Исходная категория','planned':'','steps':[]}
    ])
    for i in range(264):
        stored['tasks'].append({'id':2**52+20+i,'title':f'Пробная запись {i}','status':3 if i<166 else 0,'planned':'','steps':[]})
    phone.reload()
    first=board.get_by_role('button', name='Импортированная активная', exact=False)
    expect(first).to_be_visible()
    board.get_by_role('button', name='Настройки вида').tap()
    board.locator('[data-act=filter]').tap()
    board.locator('#panel [name=filter]').select_option(label='Исходная категория')
    board.get_by_role('button', name='Применить', exact=True).tap()
    expect(first).to_be_visible()
    expect(board.get_by_role('button', name='Пробная запись 1',exact=True)).to_have_count(0)
    history()
    board.get_by_role('button', name='История без исходного статуса', exact=True).tap()
    expect(board.get_by_role('link', name='Открыть исходник в Notion', exact=False)).to_have_attribute('href', 'https://app.notion.com/p/'+'a'*32)
    board.get_by_role('button', name='Вернуть из архива', exact=True).tap()
    board.locator('#panel [name=status]').select_option(label='В работу')
    with phone.expect_response(lambda r: '/rpc/save_private_deeds_pilot' in r.url and r.ok):
        board.get_by_role('button', name='Вернуть', exact=True).tap()
    expect(board.locator('[data-lane="1"]').get_by_role('button', name='История без исходного статуса', exact=False)).to_be_visible()
    print('Archived, canceled, restored status and large imported board: PASS')


def calendar_flows_into_deeds(phone, url):
    state = {'state':{},'revision':0}
    legacy = {'state':{},'revision':0}
    pilot_mock(phone,OWNER,state,legacy)
    login(phone,url)
    phone.get_by_role('link',name='Мой день',exact=True).tap()
    home=phone.frame_locator('iframe[title="Мой дашборд"]')
    dash=home.frame_locator('iframe[title="Дела на сегодня"]')
    event=home.locator('.event').filter(has_text='Тестовое событие на весь день')
    title='Тестовое событие на весь день'
    def tap_visible(locator):
        expect(locator).to_be_visible(timeout=7000)
        phone.locator('.sh-main').evaluate('(m,dy)=>m.scrollTop+=dy',locator.bounding_box()['y']-360)
        locator.tap()
    add=event.get_by_role('button',name='Добавить в план')
    with phone.expect_response(lambda r:'/rpc/save_private_deeds_pilot' in r.url and r.ok):
        tap_visible(add)
    tasks=[t for t in state['state']['tasks'] if t.get('calendarEventId')=='all-day']
    assert len(tasks)==1 and tasks[0]['status']==1 and not tasks[0]['due'],tasks
    task_id=tasks[0]['id']
    card=dash.locator(f'[data-dash-card="{task_id}"]')
    expect(card).to_contain_text(title)
    assert legacy['revision']==0
    tap_visible(event.get_by_role('button',name='Открыть задачу'))
    expect(dash.locator('#paneltitle')).to_have_text(title)
    expect(dash.locator('#panel')).to_contain_text('Из Google Календаря · Весь день')
    tap_visible(dash.get_by_role('button',name='Закрыть',exact=True))
    tap_visible(card.locator('[data-act=dashexpand]'))
    with phone.expect_response(lambda r:'/rpc/save_private_deeds_pilot' in r.url and r.ok):
        tap_visible(card.locator('[data-act=unplan]'))
    expect(card).to_have_count(0)
    with phone.expect_response(lambda r:'/rpc/save_private_deeds_pilot' in r.url and r.ok):
        tap_visible(add)
    expect(card).to_be_visible()
    done=card.locator('[data-dash-done]')
    with phone.expect_response(lambda r:'/rpc/save_private_deeds_pilot' in r.url and r.ok):
        tap_visible(done)
    expect(dash.locator(f'#finished-day [data-dash-card="{task_id}"]')).to_be_visible()
    phone.reload()
    expect(event).to_contain_text('Задача выполнена')
    phone.goto(url+'#/s/deeds')
    board=phone.frame_locator('iframe[title="Дела"]')
    expect(board.locator('[data-lane="3"]')).to_have_count(0)
    board.get_by_role('button',name='Видимость колонок',exact=True).click()
    board.locator('#column-options').get_by_role('checkbox',name='Сделано',exact=True).check()
    expect(board.locator(f'[data-lane="3"] [data-drag-task="{task_id}"]')).to_have_count(1)
    assert sum(t.get('calendarEventId')=='all-day' for t in state['state']['tasks'])==1
    assert legacy['revision']==0


def quick_today(page, url):
    state = {'state': {}, 'revision': 0}
    pilot_mock(page, OWNER, state)
    login(page, url)
    page.get_by_role('link', name='Мой день', exact=True).click()
    dash = page.frame_locator('iframe[title="Мой дашборд"]').frame_locator('iframe[title="Дела на сегодня"]')
    page.set_default_timeout(7000)
    def scroll_to(locator):
        expect(locator).to_be_visible()
        page.locator('.sh-main').evaluate('(m, y) => m.scrollTop += y - 270',locator.bounding_box()['y'])
    plus = dash.get_by_role('button', name='Добавить дело на сегодня', exact=True)
    expect(plus).to_be_visible()
    page.locator('.sh-main').evaluate('(m, y) => m.scrollTop += y - 220', plus.bounding_box()['y'])
    plus.click()
    for theme in ['light', 'dark']:
        offsets = plus.evaluate('''(button, theme) => {
            button.ownerDocument.documentElement.dataset.theme = theme;
            const a = button.getBoundingClientRect(), b = button.querySelector('svg').getBoundingClientRect();
            return [a.width, a.height, Math.abs(a.x+a.width/2-b.x-b.width/2), Math.abs(a.y+a.height/2-b.y-b.height/2)];
        }''', theme)
        assert offsets[0] > 300 and offsets[1] >= 44 and offsets[3] < 1, (theme, offsets)
    form = dash.get_by_role('form', name='Новое дело на сегодня')
    expect(form.get_by_label('Название')).to_be_focused()
    expect(dash.locator('#panel[open]')).to_have_count(0)
    expect(form.locator('[name=tag]')).to_be_hidden()
    form.get_by_label('Название').fill('Быстрое тестовое дело')
    with page.expect_response(lambda r: '/rpc/save_private_deeds_pilot' in r.url and r.ok):
        form.get_by_role('button', name='Добавить на сегодня', exact=True).click()
    quick = next(t for t in state['state']['tasks'] if t['title'] == 'Быстрое тестовое дело')
    assert quick['status'] == 1 and not quick['due'] and quick['planned']

    plus.click()
    form.get_by_label('Название').fill('Тестовое дело с параметрами')
    form.locator('summary').click()
    form.locator('[name=status]').select_option('2')
    form.locator('[name=tag]').select_option(index=1)
    tag = form.locator('[name=tag]').input_value()
    form.locator('[name=priority]').select_option('Высокий')
    form.locator('[name=due]').fill('2026-12-10')
    notes = form.locator('[name=notes]')
    scroll_to(notes)
    notes.fill('Проверить титры и звук')
    for theme in ['dark', 'light']:
        contrasts = form.evaluate("""(f, theme) => {
          f.ownerDocument.documentElement.dataset.theme = theme;
          const lum = c => c.match(/\\d+/g).slice(0,3).map(n=>Number(n)/255).reduce((a,v,i)=>a+[.213,.715,.072][i]*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4),0);
          return [...f.querySelectorAll('select,option,textarea,button.primary')].map(e=>{
            const s=getComputedStyle(e),a=lum(s.color),b=lum(s.backgroundColor);
            return (Math.max(a,b)+.05)/(Math.min(a,b)+.05);
          });
        }""", theme)
        assert min(contrasts)>=4.5, (theme, contrasts)
    path=os.getenv('DEEDS_QUICK_SCREENSHOT')
    if path:
        form.evaluate("el => el.ownerDocument.documentElement.dataset.theme='dark'")
        page.locator('.sh-main').evaluate('(m, y) => m.scrollTop += y - 115', form.bounding_box()['y'])
        page.screenshot(path=path)
    with page.expect_response(lambda r: '/rpc/save_private_deeds_pilot' in r.url and r.ok):
        form.get_by_role('button', name='Добавить на сегодня', exact=True).click()
    rich = next(t for t in state['state']['tasks'] if t['title'] == 'Тестовое дело с параметрами')
    assert (rich['status'],rich['tag'],rich['priority'],rich['due'],rich['notes']) == (2,tag,'Высокий','2026-12-10','Проверить титры и звук')
    assert rich['planned'] == quick['planned']

    page.locator('.sh-main').evaluate('(m, y) => m.scrollTop += y - 220', plus.bounding_box()['y'])
    plus.click()
    picker_toggle = dash.locator('[data-act=todayFromBoard]')
    scroll_to(picker_toggle)
    picker_toggle.click()
    picker = dash.locator('#dash-picker-content')
    expect(picker).to_be_visible()
    expect(dash.locator('#panel[open]')).to_have_count(0)
    # The inline picker is independent of the partially typed new task.
    form.get_by_label('Название').fill('Незаконченный ввод')
    selector = picker.locator('#pickrows input').first
    scroll_to(selector)
    picked_id = int(selector.get_attribute('value'))
    current = next(t for t in state['state']['tasks'] if t['id'] == picked_id)
    old_status, old_due = current['status'], current.get('due')
    with page.expect_response(lambda r: '/rpc/save_private_deeds_pilot' in r.url and r.ok):
        selector.check()
        add_selected = picker.get_by_role('button', name='Добавить выбранные', exact=True)
        scroll_to(add_selected)
        add_selected.click()
    picked = next(t for t in state['state']['tasks'] if t['id'] == picked_id)
    assert (picked['status'],picked.get('due'),picked['planned']) == (old_status,old_due,quick['planned'])
    expect(form.get_by_label('Название')).to_have_value('Незаконченный ввод')
    expect(picker).to_be_hidden()
    form.get_by_role('button', name='Отмена', exact=True).click()

    card = dash.locator(f'[data-dash-card="{quick["id"]}"]')
    scroll_to(card.locator('[data-act=dashexpand]'))
    card.locator('[data-act=dashexpand]').click()
    card.get_by_role('button', name='Изменить название дела').click()
    panel = dash.locator('#panel')
    panel.get_by_label('Название', exact=True).fill('Переименованное дело')
    with page.expect_response(lambda r: '/rpc/save_private_deeds_pilot' in r.url and r.ok):
        panel.get_by_role('button', name='Готово').click()
    expect(card.locator('[data-act=dashexpand]')).to_contain_text('Переименованное дело')
    add_step = card.locator('[data-act=dashaddstep]')
    scroll_to(add_step)
    add_step.click()
    field = panel.get_by_label('Название', exact=True)
    expect(field).to_be_focused()
    assert field.evaluate('(input) => getComputedStyle(input).fontSize') == '16px'
    page.evaluate("""() => {
        Object.defineProperty(visualViewport, 'height', {configurable:true, value:300});
        Object.defineProperty(visualViewport, 'offsetTop', {configurable:true, value:55});
        visualViewport.dispatchEvent(new Event('resize'));
    }""")
    add = panel.get_by_role('button', name='Добавить', exact=True)
    expect(dash.locator('html')).to_have_attribute('style', re.compile(r'--editor-height:\s*[1-2][0-9]{2}px'))
    for element in (field, add):
        rect = element.bounding_box()
        assert rect and rect['y'] >= 54 and rect['y'] + rect['height'] <= 355, rect
    field.fill('Первый шаг')
    with page.expect_response(lambda r: '/rpc/save_private_deeds_pilot' in r.url and r.ok):
        add.click()
    page.evaluate("""() => {
        delete visualViewport.height;
        delete visualViewport.offsetTop;
        visualViewport.dispatchEvent(new Event('resize'));
    }""")
    saved = next(t for t in state['state']['tasks'] if t['id'] == quick['id'])
    step_id = saved['steps'][0]['id']
    edit = card.get_by_role('button', name='Редактировать шаг: Первый шаг', exact=True)
    scroll_to(edit)
    edit.click()
    field.fill('Уточнённый шаг')
    with page.expect_response(lambda r: '/rpc/save_private_deeds_pilot' in r.url and r.ok):
        panel.get_by_role('button', name='Готово').click()
    saved = next(t for t in state['state']['tasks'] if t['id'] == quick['id'])
    assert saved['steps'] == [{'id':step_id,'title':'Уточнённый шаг','done':False}]
    page.goto(url+'#/s/deeds')
    board = page.frame_locator('iframe[title="Дела"]')
    shared = board.locator('[data-lane="1"] [data-drag-task="%s"]' % quick['id'])
    expect(shared).to_have_count(1)
    expect(shared).to_contain_text('Переименованное дело')
    expect(shared).to_contain_text('Уточнённый шаг')
    expect(board.locator('[data-drag-task="%s"]' % rich['id'])).to_have_count(1)
    page.goto(url+'#/s/dashboard')
    page.reload()
    expect(dash.get_by_text('Тестовое дело с параметрами', exact=True)).to_have_count(1)
    scroll_to(card.locator('[data-act=dashsteps]'))
    card.locator('[data-act=dashsteps]').click()
    edit = card.get_by_role('button', name='Редактировать шаг: Уточнённый шаг', exact=True)
    scroll_to(edit)
    edit.click()
    panel.get_by_role('button', name='Удалить шаг', exact=True).click()
    expect(panel.get_by_role('heading', name='Удалить шаг?')).to_be_visible()
    panel.get_by_role('button', name='Отмена', exact=True).click()
    expect(panel.get_by_role('heading', name='Редактировать шаг')).to_be_visible()
    panel.get_by_role('button', name='Удалить шаг', exact=True).click()
    with page.expect_response(lambda r: '/rpc/save_private_deeds_pilot' in r.url and r.ok):
        panel.get_by_role('button', name='Удалить', exact=True).click()
    saved = next(t for t in state['state']['tasks'] if t['id'] == quick['id'])
    assert saved['steps'] == [] and saved['status'] == 1
    page.goto(url+'#/s/deeds')
    expect(shared).to_be_visible()
    expect(shared.locator(f'[data-toggle-step="{step_id}"]')).to_have_count(0)
    print('Quick Today: direct input, separate inline picker, shared titles and steps, 16px controls: PASS')


def full_task_step_editing(page, url):
    state={'state':{},'revision':0}
    pilot_mock(page, OWNER, state)
    login(page, url)
    page.set_default_timeout(7000)
    open_section(page, 'Дела')
    board=page.frame_locator('iframe[title="Дела"]')
    card=board.locator('[data-drag-task="7"]')
    panel=board.locator('#panel')
    def task():
        return next(t for t in state['state']['tasks'] if t['id']==7)
    def save():
        return page.expect_response(lambda r: '/rpc/save_private_deeds_pilot' in r.url and r.ok)
    with save():
        card.locator('[data-act=plan]').click()
    card.locator('.card').click()
    expect(panel.get_by_role('heading', name='Собрать первый урок')).to_be_visible()

    # The full-card edit control sits next to the existing arrows and checkbox.
    row=panel.locator('[data-step="101"]')
    edit=row.get_by_role('button',name='Редактировать шаг: Написать план',exact=True)
    expect(row.get_by_role('button',name='Опустить шаг')).to_be_enabled()
    expect(row.get_by_role('checkbox')).to_be_checked()
    edit.click()
    field=panel.get_by_label('Название',exact=True)
    expect(field).to_be_focused()
    assert field.evaluate('(input) => getComputedStyle(input).fontSize')=='16px'
    field.fill('Не сохранять')
    panel.get_by_role('button',name='Назад к карточке').click()
    expect(edit).to_be_focused()
    edit.click()
    expect(field).to_have_value('Написать план')
    field.fill('Уточнить план урока')
    with save():
        panel.get_by_role('button',name='Готово').click()
    expect(row.get_by_role('button',name='Редактировать шаг: Уточнить план урока')).to_be_visible()
    assert task()['steps'][0]=={'id':101,'title':'Уточнить план урока','done':True}

    with save():
        row.get_by_role('button',name='Опустить шаг').click()
    assert [s['id'] for s in task()['steps']]==[102,101,103]
    removable=panel.locator('[data-step="102"]')
    with save():
        removable.get_by_role('checkbox').uncheck()
    assert not task()['steps'][0]['done']
    removable.get_by_role('button',name='Редактировать шаг: Снять примеры',exact=True).click()
    panel.get_by_role('button',name='Удалить шаг',exact=True).click()
    expect(panel.get_by_role('heading',name='Удалить шаг?')).to_be_visible()
    panel.get_by_role('button',name='Отмена',exact=True).click()
    expect(field).to_have_value('Снять примеры')
    assert [s['id'] for s in task()['steps']]==[102,101,103]
    panel.get_by_role('button',name='Удалить шаг',exact=True).click()
    with save():
        panel.get_by_role('button',name='Удалить',exact=True).click()
    expect(panel.get_by_role('heading',name='Собрать первый урок')).to_be_visible()
    expect(removable).to_have_count(0)
    assert [s['id'] for s in task()['steps']]==[101,103]

    # Reopen the dashboard from a fresh page load; same step IDs, labels and done state.
    panel.get_by_role('button',name='Закрыть',exact=True).click()
    page.goto(url+'#/s/dashboard')
    page.reload()
    dash=page.frame_locator('iframe[title="Мой дашборд"]').frame_locator('iframe[title="Дела на сегодня"]')
    shared=dash.locator('[data-dash-card="7"]')
    toggle=shared.locator('[data-act=dashsteps]')
    expect(toggle).to_have_attribute('aria-expanded','false')
    page.locator('.sh-main').evaluate('(m,y) => m.scrollTop += y-250',toggle.bounding_box()['y'])
    toggle.click()
    expect(shared.locator('[data-step="101"]')).to_contain_text('Уточнить план урока')
    expect(shared.locator('[data-toggle-step="101"]')).to_be_checked()
    expect(shared.locator('[data-step="102"]')).to_have_count(0)
    head=shared.locator('[data-act=dashexpand]')
    page.locator('.sh-main').evaluate('(m,y) => m.scrollTop += y-250',head.bounding_box()['y'])
    head.click()
    shared.get_by_role('button',name='Все поля',exact=True).click()
    details=dash.locator('#panel')
    expect(details.get_by_role('button',name='Редактировать шаг: Уточнить план урока')).to_be_visible()
    print('Full task details step rename/delete, arrows, checkboxes and dashboard round-trip: PASS')


def kanban_links_and_history(page,url):
    page.clock.set_fixed_time(datetime(2026,12,10,9,0,tzinfo=timezone.utc))
    tasks=[
        {'id':81,'title':'Обычная задача вне фильтра','tag':'Работа','status':2,'planned':'2026-12-10','steps':[]},
        {'id':82,'title':'Готовая задача','tag':'Работа','status':3,'planned':'2026-12-10','completed':'2026-12-10','steps':[]},
        *[{'id':i,'title':f'Старое дело {i}','tag':'Дом','status':1,'archived':True,'steps':[]} for i in range(90,112)],
        {'id':83,'title':'Архивная задача','tag':'Дом','status':1,'archived':True,'steps':[]},
        {'id':84,'title':'Дело на рабочей доске','tag':'Дом','status':1,'steps':[]},
    ]
    state={'state':{'tasks':tasks,'goals':[],'fields':{},'template':{'visible':[],'values':{}},'view':1,
                    'views':[{'name':'Рабочий канбан','layout':'board','group':'status','visible':['tag'],'filter':'Дом'},
                             {'name':'Таблица','layout':'table','group':'status','visible':['status']}]},'revision':0}
    pilot_mock(page, OWNER, state)
    login(page,url)
    page.set_default_timeout(7000)
    board=page.frame_locator('iframe[title="Дела"]')
    done=board.locator('[data-lane="3"]')
    archive=board.locator('[data-history-lane="archive"]')
    dash=page.frame_locator('iframe[title="Мой дашборд"]').frame_locator('iframe[title="Дела на сегодня"]')

    def jump(id):
        row=dash.locator(f'[data-dash-card="{id}"]')
        head=row.locator('[data-act=dashexpand]')
        expect(head).to_be_visible()
        page.locator('.sh-main').evaluate('(m,y) => m.scrollTop += y-250',head.bounding_box()['y'])
        head.click()
        row.get_by_role('button',name='Показать канбан',exact=True).click()
        expect(page).to_have_url(url+f'#/s/deeds/card_{id}')
        target=board.locator(f'[data-kanban-target="true"][data-drag-task="{id}"] button.card')
        expect(target).to_have_attribute('aria-current','true')
        expect(target).to_be_in_viewport(ratio=.9)
        expect(board.locator(f'[data-drag-task="{id}"]')).to_have_count(1)

    page.get_by_role('link',name='Мой день',exact=True).click()
    jump(81)
    expect(done).to_have_count(0)
    expect(archive).to_have_count(0)
    assert state['revision']==0
    page.go_back()
    expect(page).to_have_url(url+'#/')
    jump(82)
    expect(done.locator('[data-drag-task="82"]')).to_have_count(1)
    expect(archive).to_have_count(0)
    assert state['revision']==0, 'Temporary history reveal must not save a preference'

    page.goto(url+'#/s/deeds/card_83')
    archived_target=archive.locator('[data-kanban-target="true"][data-drag-task="83"] button.card')
    expect(archived_target).to_have_attribute('aria-current','true')
    expect(archived_target).to_be_in_viewport(ratio=.9)
    expect(archive.locator('[data-drag-task="83"]')).not_to_have_attribute('draggable','true')
    page.goto(url+'#/s/deeds')
    board.get_by_role('button',name='Рабочий канбан',exact=True).click()
    eye=board.get_by_role('button',name='Видимость колонок',exact=True)
    expect(eye).to_be_visible()
    assert abs(eye.bounding_box()['y']-board.locator('#view-more').bounding_box()['y']) < 2
    expect(done).to_have_count(0)
    expect(archive).to_have_count(0)
    eye.click()
    menu=board.locator('#column-options')
    backlog=menu.get_by_role('checkbox',name='Бэклог',exact=True)
    done_box=menu.get_by_role('checkbox',name='Сделано',exact=True)
    archive_box=menu.get_by_role('checkbox',name='Архив',exact=True)
    expect(backlog).to_be_checked()
    expect(done_box).not_to_be_checked()
    expect(archive_box).not_to_be_checked()
    with page.expect_response(lambda r: '/rpc/save_private_deeds_pilot' in r.url and r.ok):
        done_box.check()
    expect(eye).to_have_attribute('aria-expanded','true')
    expect(done).to_have_count(1)
    expect(archive).to_have_count(0)
    with page.expect_response(lambda r: '/rpc/save_private_deeds_pilot' in r.url and r.ok):
        backlog.uncheck()
    expect(board.locator('[data-lane="0"]')).to_have_count(0)
    with page.expect_response(lambda r: '/rpc/save_private_deeds_pilot' in r.url and r.ok):
        archive_box.check()
    expect(archive.locator('[data-drag-task="83"]')).to_have_count(1)
    assert state['state']['views'][0]['laneVisibility'] == {'3':True,'0':False,'archive':True}
    archive_box.press('Escape')
    expect(eye).to_be_focused()
    expect(menu).to_be_hidden()
    board.get_by_role('button',name='Таблица',exact=True).click()
    expect(eye).to_be_hidden()
    expect(board.get_by_role('button',name='Готовая задача',exact=True)).to_have_count(1)
    page.reload()
    board.get_by_role('button',name='Рабочий канбан',exact=True).click()
    eye.click()
    expect(backlog).not_to_be_checked()
    expect(done_box).to_be_checked()
    expect(archive_box).to_be_checked()
    with page.expect_response(lambda r: '/rpc/save_private_deeds_pilot' in r.url and r.ok):
        archive_box.uncheck()
    expect(done).to_have_count(1)
    expect(archive).to_have_count(0)
    assert [t['id'] for t in state['state']['tasks']]==[81,82,*range(90,112),83,84]
    print('Dashboard → Kanban identity, target reveal, independent persisted columns, table unchanged: PASS')


def hide_attention_only(page, url):
    page.clock.set_fixed_time(datetime(2026,12,11,9,0,tzinfo=timezone.utc))
    tasks=[
        {'id':41,'title':'Дело со сроком','tag':'Дом','status':2,'due':'2026-12-10','planned':'','steps':[{'id':551,'title':'Проверить срок','done':False}]},
        {'id':42,'title':'Дело из вчерашнего плана','tag':'Дом','status':1,'planned':'2026-12-10','steps':[]},
        {'id':43,'title':'В плане сегодня','tag':'Работа','status':1,'planned':'2026-12-11','steps':[]},
    ]
    state={'state':{'tasks':tasks,'goals':[],'fields':{},'template':{'visible':[],'values':{}},
                    'views':[{'name':'Рабочий канбан','layout':'board','group':'status','visible':['tag','due']}]},'revision':0}
    pilot_mock(page, OWNER, state)
    login(page,url)
    page.set_default_timeout(7000)
    page.get_by_role('link',name='Мой день',exact=True).click()
    dash=page.frame_locator('iframe[title="Мой дашборд"]').frame_locator('iframe[title="Дела на сегодня"]')
    attention=dash.locator('.dash-attention')
    row=attention.locator('[data-attention-swipe="41"]')
    card=row.locator('[data-dash-card="41"]')
    heading=card.locator('[data-act=dashexpand]')
    action=row.locator('.dash-attention-action')
    def save():
        return page.expect_response(lambda r: '/rpc/save_private_deeds_pilot' in r.url and r.ok)
    def actual(id):
        return next(t for t in state['state']['tasks'] if t['id']==id)
    cdp=page.context.new_cdp_session(page) if page.context.browser.browser_type.name=='chromium' else None
    def swipe(direction):
        expect(heading).to_be_visible()
        page.locator('.sh-main').evaluate('(m,y) => m.scrollTop += y-300',heading.bounding_box()['y'])
        rect=heading.bounding_box()
        x=rect['x']+rect['width']*.65
        y=rect['y']+rect['height']/2
        if cdp:
            cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y}]})
            for step in range(1,7):
                cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x+direction*95*step/6,'y':y+2}]})
            cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
        else:
            page.mouse.move(x,y)
            page.mouse.down()
            page.mouse.move(x+direction*95,y+2,steps=6)
            page.mouse.up()

    expect(dash.locator('.dash-today [data-dash-card="43"]')).to_be_visible()
    expect(heading).to_have_attribute('aria-expanded','false')
    expect(action).to_be_hidden()
    swipe(-1)
    expect(row).to_have_attribute('data-open','true')
    expect(action).to_be_visible()
    expect(heading).to_have_attribute('aria-expanded','false')
    swipe(1)
    expect(action).to_be_hidden()
    swipe(-1)
    with save():
        action.click()
    expect(card).to_have_count(0)
    expect(attention.locator('[data-dash-card="42"]')).to_be_visible()
    assert {k:v for k,v in actual(41).items() if k!='dashAttentionDismissedFor'}==tasks[0]
    with save():
        attention.get_by_role('button',name='Вернуть',exact=True).click()
    expect(card).to_be_visible()
    assert 'dashAttentionDismissedFor' not in actual(41)

    # The same operation is available to keyboard and pointer users without swiping.
    heading.click()
    fallback=card.get_by_role('button',name='Скрыть из «Требуют внимания»',exact=True)
    expect(fallback).to_be_visible()
    fallback.focus()
    with save():
        fallback.press('Enter')
    expect(card).to_have_count(0)
    page.reload()
    expect(attention.locator('[data-dash-card="42"]')).to_be_visible()
    expect(card).to_have_count(0)
    page.goto(url+'#/s/deeds')
    board=page.frame_locator('iframe[title="Дела"]')
    same_card=board.locator('[data-lane="2"] [data-drag-task="41"]')
    expect(same_card).to_contain_text('Дело со сроком')
    expect(same_card).to_contain_text('10')
    expect(same_card.locator('[data-toggle-step="551"]')).not_to_be_checked()
    assert {k:v for k,v in actual(41).items() if k!='dashAttentionDismissedFor'}==tasks[0]

    # A new deadline is a new reason to pay attention; old dismissal no longer applies.
    same_card.locator('button.card').click()
    board.locator('[data-task-field=due]').click()
    with save():
        board.locator('#panel [name=due]').fill('2026-12-11')
    board.get_by_role('button',name='Назад к карточке').click()
    board.get_by_role('button',name='Закрыть',exact=True).click()
    page.goto(url+'#/s/dashboard')
    expect(card).to_contain_text('Срок сегодня')
    print('Attention swipe and keyboard hide, undo, reload, unchanged Kanban task, new deadline: PASS')


def plan_rollover(page, url):
    # 06:59:59 on the 10th in Moscow, although the emulated phone is in another zone.
    page.clock.set_fixed_time(datetime(2026, 12, 10, 3, 59, 59, tzinfo=timezone.utc))
    tasks = [
        {'id':11,'title':'Незакрытое дело','planned':'2026-12-09','status':1,'due':'2026-12-11','steps':[]},
        {'id':12,'title':'Закрыто ночью','planned':'2026-12-09','status':3,'completed':'2026-12-09','steps':[]},
        {'id':13,'title':'Реально просрочено','planned':'','status':2,'due':'2026-12-09','steps':[]},
        {'id':14,'title':'Запланировано на утро','planned':'2026-12-10','status':1,'steps':[]},
    ]
    state = {'state': {'tasks':tasks, 'views':[{'name':'Канбан','layout':'board','group':'status','visible':['tag','due']}],
                       'goals':[], 'fields':{}, 'template': {'visible':[], 'values':{}}}, 'revision':0}
    pilot_mock(page, OWNER, state)
    login(page, url)
    page.get_by_role('link', name='Мой день', exact=True).click()
    dash=page.frame_locator('iframe[title="Мой дашборд"]').frame_locator('iframe[title="Дела на сегодня"]')
    expect(dash.locator('.dash-today [data-dash-card="11"]')).to_be_visible()
    expect(dash.locator('.dash-finished [data-dash-card="12"]')).to_be_visible()
    expect(dash.locator('.dash-urgent [data-dash-card="13"]')).to_contain_text('Просрочено')
    urgent_box, today_box = dash.locator('.dash-urgent').bounding_box(), dash.locator('.dash-today').bounding_box()
    assert urgent_box['y'] + urgent_box['height'] <= today_box['y'], 'Urgent tasks go above the day plan'
    expect(dash.locator('[data-dash-card="14"]')).to_have_count(0)
    page.clock.set_fixed_time(datetime(2026, 12, 10, 4, 0, tzinfo=timezone.utc))
    # Simulate return to the still-mounted app without a reload.
    dash.locator('.dash-today').evaluate("(el) => el.ownerDocument.defaultView.dispatchEvent(new Event('focus'))")
    expect(dash.locator('.dash-today [data-dash-card="14"]')).to_be_visible()
    expect(dash.locator('.dash-leftover [data-dash-card="11"]')).to_contain_text('Не сделано в прошлый день')
    expect(dash.locator('[data-dash-card="12"]')).to_have_count(0)
    assert state['revision'] == 0
    assert (tasks[0]['status'],tasks[0]['due'],tasks[0]['planned']) == (1,'2026-12-11','2026-12-09')
    print('Today plan rollover at 07:00 MSK without data writes: PASS')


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
            if os.getenv('DEEDS_ATTENTION_ONLY'):
                hide_attention_only(browser.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True),url)
                return
            if os.getenv('DEEDS_ROLLOVER_ONLY'):
                plan_rollover(browser.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,timezone_id='Asia/Yekaterinburg'),url)
                return
            if os.getenv('DEEDS_DETAIL_STEPS_ONLY'):
                full_task_step_editing(browser.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True),url)
                return
            if os.getenv('DEEDS_KANBAN_LINKS_ONLY'):
                kanban_links_and_history(browser.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True),url)
                return
            if os.getenv('DEEDS_QUICK_ONLY'):
                quick_today(browser.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True),url)
                return
            if os.getenv('DEEDS_CALENDAR_ONLY'):
                calendar_flows_into_deeds(browser.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True),url)
                print('Calendar task links and deduplication: PASS')
                return
            if os.getenv('DEEDS_HISTORY_ONLY'):
                archive_and_cancellation_are_distinct(browser.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True),url)
                return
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
            def persisted(page, matches):
                return page.expect_response(lambda r: '/rpc/save_private_deeds_pilot' in r.url and r.ok and
                    any(t.get('id')==7 and matches(t) for t in r.request.post_data_json.get('p_state',{}).get('tasks',[])))
            with persisted(mac, lambda t: bool(t.get('planned'))):
                row.locator('[data-act=plan]').click()
            expect(row.locator('[data-act=unplan]')).to_be_visible()

            phone.get_by_role('link',name='Мой день',exact=True).click()
            home=phone.frame_locator('iframe[title="Мой дашборд"]')
            dash=home.frame_locator('iframe[title="Дела на сегодня"]')
            expect(home.get_by_role('heading',name='Календарь')).to_be_attached()
            expect(home.locator('.day-plan')).to_be_hidden()
            expect(home.locator('#deeds-legacy')).to_be_attached()
            # «Мой день» is the first screen now, so it was loaded before the plan changed elsewhere.
            expect(dash.locator('.lu-progress')).to_contain_text('0 из 2 выполнено',timeout=15000)
            # Set different properties through autosaving editors in separate views.
            row.locator('[data-act=task]').click()
            board.locator('[data-task-field=due]').click()
            with persisted(mac, lambda t: t.get('due')=='2027-01-19'):
                board.locator('[name=due]').fill('2027-01-19')
            board.get_by_role('button',name='Назад к карточке').click()
            board.get_by_role('button',name='Закрыть',exact=True).click()
            card=dash.locator('[data-dash-card="7"]')
            card.locator('[data-act=dashexpand]').click()
            # The full board editor and dashboard chips share the same saved properties.
            expect(card.locator('[data-key=due]')).to_contain_text('19',timeout=15000)
            phone.locator('.sh-main').evaluate('(main) => main.scrollTop=0')
            home.get_by_role('link',name='Настроить день').click()
            home.get_by_role('button',name='Поля карточек дел').click()
            expect(dash.locator('#paneltitle')).to_have_text('Поля карточек дашборда')
            dash.get_by_role('button',name='Закрыть',exact=True).click()
            def reveal(locator):
                # Auto-scroll in WebKit does not know about the parent's fixed tab bar.
                expect(locator).to_be_visible()
                phone.locator('.sh-main').evaluate('(main, delta) => main.scrollTop += delta', locator.bounding_box()['y']-360)
            step=card.locator('[data-toggle-step="103"]')
            reveal(step)
            with persisted(phone, lambda t: t.get('status')==3):
                step.check()
            expect(dash.locator('#finished-day')).to_have_attribute('open','')
            expect(dash.locator('#finished-day [data-dash-card="7"]')).to_be_visible()
            board.get_by_role('button',name='Видимость колонок',exact=True).click()
            with mac.expect_response(lambda r: '/rpc/save_private_deeds_pilot' in r.url and r.ok):
                board.locator('#column-options').get_by_role('checkbox',name='Сделано',exact=True).check()
            board.get_by_role('button',name='Видимость колонок',exact=True).click()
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
            home.get_by_role('link',name='Настроить день').click()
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
            hide_attention_only(browser.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True),url)
            quick_today(browser.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True),url)
            plan_rollover(browser.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,timezone_id='Asia/Yekaterinburg'),url)
            full_task_step_editing(browser.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True),url)
            kanban_links_and_history(browser.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True),url)
            calendar_flows_into_deeds(browser.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True),url)
            custom_fields_survive_reload(browser.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True),url)
            archive_and_cancellation_are_distinct(browser.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True),url)
            browser.close()
            print('Private deeds pilot UI: PASS')
    finally:
        server.shutdown()

if __name__=='__main__':
    main()
