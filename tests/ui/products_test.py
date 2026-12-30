# Проверка раздела «Продукты» в браузере. Supabase подменён простым сервером в памяти,
# который повторяет поведение процедур списка и истории покупок.
# Запуск: собрать docs/app.js, положить app.js и tilda-sim.html в ./site, затем
#   CHROME=/usr/bin/google-chrome python3 tests/ui/products_test.py
import json, os, threading, http.server, functools, uuid, datetime, re
from urllib.parse import urlparse, parse_qs, unquote
from playwright.sync_api import sync_playwright

PORT = 8766
H = functools.partial(http.server.SimpleHTTPRequestHandler, directory='site')
class Quiet(http.server.ThreadingHTTPServer):
    pass
H.log_message = lambda *a, **k: None
srv = Quiet(('127.0.0.1', PORT), H); threading.Thread(target=srv.serve_forever, daemon=True).start()
BASE = f'http://127.0.0.1:{PORT}/tilda-sim.html'
ME = '11111111-1111-1111-1111-111111111111'; AL = '22222222-2222-2222-2222-222222222222'; HH = '33333333-3333-3333-3333-333333333333'
TOKEN = 'x.eyJzdWIiOiIxMTExMTExMS0xMTExLTExMTEtMTExMS0xMTExMTExMTExMTEiLCJleHAiOjk5OTk5OTk5OTl9.x'
results = []
def check(name, cond, extra=''):
    results.append(('PASS' if cond else 'FAIL') + ' ' + name + (' ' + str(extra) if extra else ''))

def now(): return datetime.datetime.now(datetime.timezone.utc).isoformat()
def norm(s): return re.sub(r'\s+', ' ', (s or '').strip()).lower()
def clean(s):
    t = re.sub(r'\s+', ' ', (s or '').strip()); return t or None

class Fake:
    def __init__(self):
        self.catalog = {}; self.items = {}; self.hist = {}; self.calls = []; self.fail_next = set()
        for n, c, q, u in [('Молоко', 'Молочное', 1, 'л'), ('Гречка', 'Бакалея', 1, 'уп.'), ('Хлеб', 'Хлеб', 1, 'шт.')]:
            i = str(uuid.uuid4())
            self.catalog[i] = dict(id=i, household_id=HH, name=n, category=c, usual_quantity=q, usual_unit=u, note=None,
                                   is_archived=False, created_by=ME, updated_by=ME, created_at=now(), updated_at=now(), version=1)
    def err(self, code, status): return status, {'code': code, 'message': code, 'details': None, 'hint': None}
    def rpc(self, fn, a):
        self.calls.append((fn, a))
        if fn in self.fail_next:
            self.fail_next.discard(fn); return 'abort', None
        if fn == 'shopping_add':
            if a['p_id'] in self.items: return 200, self.items[a['p_id']]
            name = clean(a['p_name'])
            if not name: return self.err('22023', 400)
            cat = a.get('p_catalog_id')
            if cat and (cat not in self.catalog or self.catalog[cat]['is_archived']): cat = None
            if not cat and a.get('p_save_to_catalog'):
                same = [c for c in self.catalog.values() if not c['is_archived'] and norm(c['name']) == norm(name)]
                if same: cat = same[0]['id']
                else:
                    cat = a.get('p_new_catalog_id') or str(uuid.uuid4())
                    self.catalog[cat] = dict(id=cat, household_id=HH, name=name, category=clean(a['p_category']), usual_quantity=a['p_quantity'],
                        usual_unit=clean(a['p_unit']), note=None, is_archived=False, created_by=ME, updated_by=ME, created_at=now(), updated_at=now(), version=1)
            row = dict(id=a['p_id'], household_id=HH, catalog_product_id=cat, name_snapshot=name, category_snapshot=clean(a['p_category']),
                       quantity=a['p_quantity'], unit=clean(a['p_unit']), note=clean(a['p_note']), state='active', added_by=ME, added_at=now(),
                       updated_by=ME, updated_at=now(), purchased_by=None, purchased_at=None, purchased_visible=False, version=1)
            self.items[row['id']] = row; return 200, row
        if fn == 'shopping_update':
            r = self.items.get(a['p_id'])
            if not r: return self.err('PT404', 404)
            if r['state'] != 'active' or r['version'] != a['p_expected_version']: return self.err('PT409', 409)
            r.update(name_snapshot=clean(a['p_name']), category_snapshot=clean(a['p_category']), quantity=a['p_quantity'], unit=clean(a['p_unit']),
                     note=clean(a['p_note']), version=r['version'] + 1, updated_at=now()); return 200, r
        if fn == 'shopping_remove':
            r = self.items[a['p_id']]
            if r['state'] == 'purchased': return self.err('PT409', 409)
            r.update(state='removed', version=r['version'] + 1); return 200, r
        if fn == 'shopping_purchase':
            r = self.items[a['p_id']]
            if r['state'] == 'purchased': return 200, [h for h in self.hist.values() if h['shopping_item_id'] == r['id']][0]
            if r['state'] == 'removed': return self.err('PT409', 409)
            t = now()
            h = self.hist.get(r['id']) or dict(id=str(uuid.uuid4()))
            h.update(household_id=HH, shopping_item_id=r['id'], catalog_product_id=r['catalog_product_id'], name_snapshot=r['name_snapshot'],
                     category_snapshot=r['category_snapshot'], quantity=r['quantity'], unit=r['unit'], note_snapshot=r['note'],
                     purchased_at=t, purchased_by=ME, voided_at=None)
            self.hist[r['id']] = h
            r.update(state='purchased', purchased_by=ME, purchased_at=t, purchased_visible=True, version=r['version'] + 1); return 200, h
        if fn == 'shopping_return_purchased':
            r = self.items[a['p_id']]
            if r['state'] == 'active': return 200, r
            if not r['purchased_visible'] or r['version'] != a['p_expected_version']: return self.err('PT409', 409)
            self.hist[r['id']]['voided_at'] = now()
            r.update(state='active', purchased_by=None, purchased_at=None, purchased_visible=False, version=r['version'] + 1); return 200, r
        if fn == 'shopping_clear_purchased':
            cleared = []
            for item in a['p_items']:
                r = self.items.get(item['id'])
                if r and r['state'] == 'purchased' and r['purchased_visible'] and r['version'] == item['version']:
                    r.update(purchased_visible=False, version=r['version'] + 1)
                    cleared.append(r['id'])
            return 200, cleared
        if fn == 'catalog_save':
            c = self.catalog.get(a['p_id'])
            if not c:
                c = dict(id=a['p_id'], household_id=HH, is_archived=False, created_by=ME, created_at=now(), version=0)
                self.catalog[c['id']] = c
            elif a['p_expected_version'] != c['version']: return self.err('PT409', 409)
            c.update(name=clean(a['p_name']), category=clean(a['p_category']), usual_quantity=a['p_usual_quantity'], usual_unit=clean(a['p_usual_unit']),
                     note=clean(a['p_note']), updated_by=ME, updated_at=now(), version=c['version'] + 1); return 200, c
        if fn == 'catalog_set_archived':
            c = self.catalog[a['p_id']]; c.update(is_archived=a['p_archived'], version=c['version'] + 1); return 200, c
        return 404, {}
    def select(self, table, q):
        if table == 'shopping_items':
            if q.get('state') == ['eq.purchased']:
                return sorted([r for r in self.items.values() if r['state'] == 'purchased' and r['purchased_visible']],
                              key=lambda r: r['purchased_at'], reverse=True)
            return sorted([r for r in self.items.values() if r['state'] == 'active'], key=lambda r: r['added_at'], reverse=True)
        if table == 'product_catalog':
            return sorted(self.catalog.values(), key=lambda c: c['name'])
        if table == 'purchase_history':
            rows = [h for h in self.hist.values() if h['voided_at'] is None]
            s = q.get('name_snapshot', [''])[0]
            if s.startswith('ilike.'):
                needle = unquote(s[6:]).strip('*%').lower(); rows = [h for h in rows if needle in h['name_snapshot'].lower()]
            return sorted(rows, key=lambda h: h['purchased_at'], reverse=True)
        return []

def mock(page, fake):
    def handle(route):
        req = route.request; url = req.url; u = urlparse(url)
        if '/auth/v1/token' in url:
            return route.fulfill(status=200, content_type='application/json', body=json.dumps({
                'access_token': TOKEN, 'token_type': 'bearer', 'expires_in': 3600, 'expires_at': 9999999999, 'refresh_token': 'r',
                'user': {'id': ME, 'email': 'v@test.invalid', 'aud': 'authenticated', 'role': 'authenticated', 'app_metadata': {}, 'user_metadata': {}, 'created_at': '2026-12-04T00:00:00Z'}}))
        if '/rest/v1/households' in url:
            return route.fulfill(status=200, content_type='application/json', body=json.dumps([{'id': HH, 'name': 'Шатровы'}]))
        if '/rest/v1/household_members' in url:
            return route.fulfill(status=200, content_type='application/json', body=json.dumps([{'user_id': ME, 'revoked_at': None}, {'user_id': AL, 'revoked_at': None}]))
        if '/rest/v1/profiles' in url:
            return route.fulfill(status=200, content_type='application/json', body=json.dumps([{'user_id': ME, 'display_name': 'Владимир'}, {'user_id': AL, 'display_name': 'Алёна'}]))
        m = re.search(r'/rest/v1/rpc/(\w+)', u.path)
        if m:
            status, body = fake.rpc(m.group(1), json.loads(req.post_data or '{}'))
            if status == 'abort': return route.abort('internetdisconnected')
            return route.fulfill(status=status, content_type='application/json', body=json.dumps(body))
        m = re.search(r'/rest/v1/(\w+)', u.path)
        if m:
            return route.fulfill(status=200, content_type='application/json', body=json.dumps(fake.select(m.group(1), parse_qs(u.query))))
        return route.abort()
    page.route('**/*.supabase.co/**', handle)

def login(pg):
    pg.goto(BASE); pg.get_by_label('Email').fill('v@test.invalid'); pg.get_by_label('Пароль').fill('right')
    pg.get_by_role('button', name='Войти').click(); pg.locator('#sh-root .sh-home').wait_for(timeout=8000)

def active_names(pg):
    return pg.locator('#sh-root .sh-check').evaluate_all("els => els.map(e => e.getAttribute('aria-label'))")

with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME') or None)
    errors = []
    fake = Fake()
    ctx = b.new_context(viewport={'width': 375, 'height': 812}, device_scale_factor=2, is_mobile=True, has_touch=True)
    pg = ctx.new_page(); pg.on('pageerror', lambda e: errors.append(str(e)))
    mock(pg, fake); login(pg)

    pg.goto(BASE + '#/s/products'); pg.get_by_text('Список покупок пуст').wait_for(timeout=8000)
    check('пустой список: своё состояние', True)
    check('три вкладки', pg.locator('#sh-root .sh-tabs-item').count() == 3)
    pg.screenshot(path='p01-empty-375.png')

    box = pg.get_by_label('Название продукта')
    box.fill('мол')
    pg.get_by_role('button', name='Добавить Молоко из каталога').click()
    pg.get_by_role('button', name='Отметить Молоко купленным').wait_for(timeout=5000)
    check('совпадение каталога добавляется одним касанием', True)
    check('из каталога подставлено привычное количество', '1 л' in pg.locator('#sh-root .sh-item', has_text='Молоко').inner_text())
    check('поле ввода очищено после добавления', box.input_value() == '')

    box.fill('Сыр косичка'); pg.get_by_label('Количество').first.fill('abc'); box.press('Enter')
    check('неверное количество: понятная ошибка', pg.get_by_role('alert').first.inner_text().startswith('Количество'))
    pg.get_by_label('Количество').first.fill('0,3'); pg.get_by_label('Единица').first.select_option('кг')
    pg.get_by_role('button', name='Добавить', exact=True).click()
    pg.get_by_role('button', name='Отметить Сыр косичка купленным').wait_for(timeout=5000)
    row = pg.locator('#sh-root .sh-item', has_text='Сыр косичка').inner_text()
    check('новый продукт с десятичной запятой', '0,3 кг' in row, row.replace('\n', ' '))
    check('новый продукт сохранён в каталог', any(c['name'] == 'Сыр косичка' for c in fake.catalog.values()))
    pg.screenshot(path='p02-list-375.png')

    box.fill('Сыр')
    pg.get_by_text('Похожее уже в списке').wait_for(timeout=3000); check('похожая строка: мягкое предупреждение', True)
    box.fill('')

    # Повтор: тот же продукт из каталога -> выбор
    box.fill('Молоко'); pg.get_by_role('button', name='Добавить Молоко из каталога').click()
    pg.get_by_role('dialog', name='Уже в списке').wait_for(timeout=3000)
    check('дубль: три варианта', pg.get_by_role('dialog').get_by_role('button').count() == 4, 'вкл. «Закрыть»')
    pg.screenshot(path='p03-dup-375.png')
    pg.get_by_role('button', name='Увеличить количество до 2 л').click()
    pg.wait_for_function("document.querySelector('#sh-root').innerText.includes('2 л')", timeout=5000)
    check('дубль: количество увеличено, строк не прибавилось', len([n for n in active_names(pg) if 'Молоко' in n]) == 1)

    # Покупка, «Вернуть», двойной тап
    pg.get_by_role('button', name='Отметить Молоко купленным').click()
    pg.get_by_text('Куплено: Молоко').wait_for(timeout=5000)
    check('после «Куплено» строка уходит из списка', not any('Молоко' in n for n in active_names(pg)))
    pg.get_by_role('button', name='Вернуть: Молоко').click()
    pg.get_by_role('button', name='Отметить Молоко купленным').wait_for(timeout=5000)
    check('«Вернуть» возвращает строку', True)
    n0 = len([c for c in fake.calls if c[0] == 'shopping_purchase'])
    btn = pg.get_by_role('button', name='Отметить Молоко купленным')
    btn.dispatch_event('click'); btn.dispatch_event('click')
    pg.get_by_text('Куплено: Молоко').wait_for(timeout=5000)
    n1 = len([c for c in fake.calls if c[0] == 'shopping_purchase'])
    check('двойной тап: один запрос покупки', n1 - n0 == 1, n1 - n0)

    # Ошибка сети при покупке и повтор
    fake.fail_next.add('shopping_purchase')
    pg.get_by_role('button', name='Отметить Сыр косичка купленным').click()
    pg.get_by_text('Не отмечено: Сыр косичка').wait_for(timeout=5000)
    check('ошибка сети: строка остаётся в списке', any('Сыр косичка' in n for n in active_names(pg)))
    pg.screenshot(path='p04-error-375.png')
    pg.get_by_role('button', name='Повторить').click()
    pg.get_by_text('Куплено: Сыр косичка').wait_for(timeout=5000); check('«Повторить» отмечает покупку', True)

    # Купленное видно после перезагрузки. Очистка оставляет историю.
    pg.reload()
    cleared_button = pg.get_by_role('button', name='Очистить купленное')
    cleared_button.wait_for(timeout=5000)
    check('купленное видно после перезагрузки', pg.get_by_role('button', name='Вернуть: Молоко').is_visible())
    cleared_button.click()
    cleared_button.wait_for(state='detached', timeout=5000)
    check('очистка сохранила историю', any(h['name_snapshot'] == 'Молоко' and h['voided_at'] is None for h in fake.hist.values()))
    pg.reload()
    pg.get_by_placeholder('Что купить?').wait_for(timeout=5000)
    check('очищенные строки не возвращаются после перезагрузки', not cleared_button.is_visible())

    # Правка, конфликт, «Убрать»
    box.fill('Хлеб'); box.press('Enter')
    pg.get_by_role('button', name='Изменить Хлеб').wait_for(timeout=5000)
    pg.get_by_role('button', name='Изменить Хлеб').click()
    dlg = pg.get_by_role('dialog', name='Покупка'); dlg.wait_for()
    dlg.get_by_label('Количество').fill('2'); dlg.get_by_role('button', name='Сохранить').click()
    dlg.wait_for(state='detached', timeout=5000)
    check('правка количества', '2 шт.' in pg.locator('#sh-root .sh-item', has_text='Хлеб').inner_text())
    pg.get_by_role('button', name='Изменить Хлеб').click(); dlg.wait_for()
    hid = [r for r in fake.items.values() if r['name_snapshot'] == 'Хлеб'][0]; hid['version'] += 1  # правка «с другого телефона»
    dlg.get_by_label('Примечание').fill('бородинский'); dlg.get_by_role('button', name='Сохранить').click()
    pg.get_by_text('Запись изменилась на другом устройстве').wait_for(timeout=5000)
    check('конфликт версий показан понятным текстом', True)
    check('при конфликте введённый текст не пропал', dlg.get_by_label('Примечание').input_value() == 'бородинский')
    pg.screenshot(path='p05-conflict-375.png')
    dlg.get_by_role('button', name='Убрать из списка').click()
    pg.get_by_text('Убрано из списка: Хлеб').wait_for(timeout=5000)
    check('«Убрать из списка» без покупки', not any('Хлеб' in n for n in active_names(pg)))

    # В файле только активные позиции.
    box.fill('Огурцы'); box.press('Enter')
    pg.get_by_role('button', name='Изменить Огурцы').wait_for(timeout=5000)
    with pg.expect_download() as exported:
        pg.get_by_role('button', name='Скачать список файлом').click()
    exported_file = exported.value.path()
    with open(exported_file, encoding='utf-8') as file:
        exported_text = file.read()
    check('выгрузка содержит активную покупку', 'Огурцы' in exported_text)
    check('выгрузка исключает купленные позиции', 'Молоко' not in exported_text and 'Сыр косичка' not in exported_text)

    # История и повтор
    pg.get_by_role('link', name='История').click()
    pg.get_by_role('button', name='Добавить Молоко в список снова').wait_for(timeout=5000)
    txt = pg.locator('#sh-root .sh-products').inner_text()
    check('история: кто купил', 'Купил(а) Владимир' in txt)
    check('убранная строка не попала в историю', 'Хлеб' not in txt)
    pg.screenshot(path='p06-history-375.png')
    pg.get_by_label('Поиск в истории').fill('сыр'); pg.wait_for_timeout(700)
    check('поиск в истории', pg.locator('#sh-root .sh-item').count() == 1)
    pg.get_by_label('Поиск в истории').fill('')
    pg.get_by_role('button', name='Добавить Молоко в список снова').click()
    pg.get_by_text('Добавлено: Молоко').wait_for(timeout=5000)
    check('повтор из истории в список', any(r['name_snapshot'] == 'Молоко' and r['state'] == 'active' for r in fake.items.values()))

    # Каталог: архив
    pg.get_by_role('link', name='Каталог').click()
    pg.get_by_role('button', name='Изменить Гречка в каталоге').click()
    pg.get_by_role('button', name='Убрать в архив').click()
    pg.get_by_text('Гречка: в архиве').wait_for(timeout=5000)
    check('архив убирает из каталога', pg.get_by_role('button', name='Изменить Гречка в каталоге').count() == 0)
    pg.get_by_text('В архиве', exact=True).click()
    check('архив виден отдельно', pg.get_by_role('button', name='Изменить Гречка в каталоге').count() == 1)
    pg.get_by_text('Активные', exact=True).click()
    pg.get_by_role('button', name='Новый продукт').click()
    d2 = pg.get_by_role('dialog', name='Новый продукт'); d2.get_by_label('Название').fill('молоко')
    check('каталог: предупреждение о дубле', d2.get_by_text('В каталоге уже есть').count() == 1)
    d2.get_by_label('Название').fill('Сметана 20%'); d2.get_by_label('Категория').select_option('Молочное')
    save = d2.get_by_role('button', name='Сохранить')
    pg.set_viewport_size({'width': 320, 'height': 568})
    pg.evaluate("document.getElementById('sh-root').style.setProperty('--safe-bottom', '34px')")
    def save_is_reachable():
        return save.evaluate('''btn => {
            const rect = btn.getBoundingClientRect();
            const viewport = window.visualViewport;
            const bottom = viewport.offsetTop + viewport.height;
            return rect.top >= viewport.offsetTop && rect.bottom <= bottom &&
                [rect.top + 2, rect.bottom - 2].every(y =>
                    btn.contains(document.elementFromPoint(rect.left + rect.width / 2, y)));
        }''')
    check('каталог 320×568: вся кнопка доступна с нижней безопасной зоной', save_is_reachable())
    pg.evaluate('''() => {
        Object.defineProperty(visualViewport, 'height', {configurable: true, value: 330});
        visualViewport.dispatchEvent(new Event('resize'));
    }''')
    pg.wait_for_function("document.querySelector('.sh-sheet-backdrop').hasAttribute('data-keyboard')")
    check('каталог: кнопка остаётся над имитацией клавиатуры', save_is_reachable())
    rect = save.bounding_box()
    pg.mouse.click(rect['x'] + rect['width'] / 2, rect['y'] + rect['height'] / 2)
    d2.wait_for(state='detached', timeout=5000)
    pg.evaluate("delete visualViewport.height")
    pg.set_viewport_size({'width': 375, 'height': 812})
    pg.evaluate("document.getElementById('sh-root').style.removeProperty('--safe-bottom')")
    check('новый продукт в каталоге', pg.get_by_role('button', name='Изменить Сметана 20% в каталоге').count() == 1)
    pg.screenshot(path='p07-catalog-375.png')
    pg.reload(); pg.get_by_role('heading', name='Продукты').wait_for(timeout=8000)
    check('прямая ссылка на вкладку после перезагрузки', pg.locator('#sh-root .sh-tabs-item[aria-current=page]').inner_text().startswith('Каталог'))

    pg.set_viewport_size({'width': 320, 'height': 640}); pg.goto(BASE + '#/s/products')
    pg.get_by_label('Название продукта').wait_for()
    pg.get_by_label('Название продукта').fill('Йогурт')
    sw = pg.evaluate("document.querySelector('#sh-root .sh-main').scrollWidth <= document.querySelector('#sh-root .sh-main').clientWidth")
    check('нет горизонтальной прокрутки на 320', sw)
    quick = pg.get_by_role('form', name='Добавить продукт')
    check('поле добавления без внешней карточки', quick.evaluate(
        "form => getComputedStyle(form).backgroundColor === 'rgba(0, 0, 0, 0)'"))
    add = quick.get_by_role('button', name='Добавить', exact=True)
    check('плюс круглый, 44×44', add.evaluate('''btn => {
        const {width, height} = btn.getBoundingClientRect();
        return width === 44 && height === 44 && getComputedStyle(btn).borderRadius === '50%';
    }'''))
    pg.screenshot(path='p08-list-320.png')
    small = pg.evaluate("""[...document.querySelectorAll('#sh-root .sh-check, #sh-root .sh-add-btn, #sh-root .sh-quick-add')]
        .filter(e => { const r = e.getBoundingClientRect(); return r.width < 44 || r.height < 44 }).length""")
    check('кнопки не меньше 44×44', small == 0, small)
    ctx.close()

    ctx = b.new_context(viewport={'width': 1280, 'height': 800}, color_scheme='dark')
    pg = ctx.new_page(); pg.on('pageerror', lambda e: errors.append(str(e))); mock(pg, fake); login(pg)
    pg.goto(BASE + '#/s/products'); pg.get_by_role('heading', name='Продукты').wait_for(timeout=8000)
    pg.wait_for_timeout(400); pg.screenshot(path='p09-list-1280-dark.png')
    pg.get_by_role('button', name='Изменить Молоко').click(); pg.get_by_role('dialog').wait_for()
    pg.keyboard.press('Escape'); pg.get_by_role('dialog').wait_for(state='detached', timeout=3000)
    check('Esc закрывает панель', True)
    pg.goto(BASE + '#/')
    buy = pg.locator('.sh-home').get_by_role('button', name='Отметить Молоко купленным')
    buy.click(); buy.wait_for(state='detached', timeout=5000)
    check('покупка в одно касание с главной', any(r['name_snapshot'] == 'Молоко' and r['state'] == 'purchased' for r in fake.items.values()))
    ctx.close()
    check('нет JS-ошибок на странице', not errors, errors[:3])
    b.close()
print('\n'.join(results)); srv.shutdown()
