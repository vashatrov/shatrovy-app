"""Only a confirmed delete removes an existing food entry; no real records."""
import functools
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
import threading
from urllib.parse import parse_qs, urlparse
from playwright.sync_api import expect, sync_playwright
from dashboard_test import OWNER, login, mock

FOOD = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa'
SLEEP = 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb'


def test_food_delete(page, url):
    rows = [
        {'id': FOOD, 'kind': 'food', 'entry_day': '2026-12-11',
         'fields': {'meal': 'Пробный обед', 'time': '12:00', 'hunger': 4, 'full': 7}, 'revision': 3},
        {'id': SLEEP, 'kind': 'sleep', 'entry_day': '2026-12-11',
         'fields': {'bed': '00:01', 'wake': '08:02', 'dur': '8:01'}, 'revision': 0},
    ]
    state = {'state': {}, 'revision': 0, 'health_rows': rows}
    deletes = []
    mock(page, OWNER, state)

    def removal(route):
        if route.request.method != 'DELETE':
            route.fallback()
            return
        q = parse_qs(urlparse(route.request.url).query)
        assert q == {'select': ['id'], 'owner_id': ['eq.' + OWNER], 'id': ['eq.' + FOOD],
                     'revision': ['eq.3'], 'kind': ['eq.food']}, q
        deletes.append(q)
        if len(deletes) == 1:  # Simulation of a stale read on a different device.
            route.fulfill(json=[])
            return
        rows[:] = [row for row in rows if row['id'] != FOOD]
        route.fulfill(json=[{'id': FOOD}])

    page.route('**/*.supabase.co/rest/v1/private_health_entries?*', removal)
    login(page, url)
    page.goto(url + '#/s/health/food')
    iframe = page.frame_locator('iframe[title="Здоровье"]')
    form = iframe.locator('#entry')
    food = iframe.locator('#block-food').get_by_text('Пробный обед', exact=True)
    view = iframe.locator('#entry-info')

    def edit(item):
        item.click()
        view.get_by_role('button', name='Редактировать', exact=True).click()

    edit(food)
    edit_field = form.get_by_label('Что ел')
    edit_field.fill('Несохранённая правка')
    form.get_by_role('button', name='Удалить запись', exact=True).click()
    expect(form.get_by_text('Удалить эту запись о питании?')).to_be_visible()
    form.get_by_role('button', name='Отмена', exact=True).click()
    expect(edit_field).to_have_value('Несохранённая правка')
    assert not deletes

    form.get_by_role('button', name='Удалить запись', exact=True).click()
    form.get_by_role('button', name='Удалить', exact=True).click()
    expect(form.get_by_role('alert')).to_contain_text('изменилась или уже удалена')
    assert len(rows) == 2

    page.reload()
    edit(food)
    form.get_by_role('button', name='Удалить запись', exact=True).click()
    form.get_by_role('button', name='Удалить', exact=True).click()
    expect(form).to_be_hidden()
    expect(food).to_have_count(0)
    assert len(deletes) == 2 and [row['id'] for row in rows] == [SLEEP]
    page.reload()
    expect(food).to_have_count(0)
    page.goto(url + '#/s/health/sleep')
    edit(iframe.locator('#block-sleep tbody').get_by_role('button', name='Открыть запись:', exact=False))
    expect(form.get_by_role('button', name='Удалить запись', exact=True)).to_have_count(0)
    print('PASS: confirm, cancel, conflict, exact food delete, reload, other kind unaffected')


if __name__ == '__main__':
    with ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(SimpleHTTPRequestHandler, directory='site')) as srv:
        threading.Thread(target=srv.serve_forever, daemon=True).start()
        with sync_playwright() as pw:
            if os.environ.get('HEALTH_BROWSER') == 'webkit':
                browser = pw.webkit.launch()
            else:
                chrome = os.environ.get('CHROME')
                browser = pw.chromium.launch(**({'executable_path': chrome} if chrome else {}))
            page = browser.new_page(viewport={'width': 320, 'height': 720}, is_mobile=True, has_touch=True)
            test_food_delete(page, f'http://127.0.0.1:{srv.server_port}/tilda-sim.html')
            browser.close()
