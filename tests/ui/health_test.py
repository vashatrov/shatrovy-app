"""The private journal saves entries and supplies the dashboard without Notion."""
import functools
import http.server
import os
import re
import threading
from datetime import datetime, timedelta, timezone
from zoneinfo import ZoneInfo
from playwright.sync_api import sync_playwright, expect
from dashboard_test import OWNER, PARTNER, login, mock


def main():
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(
        http.server.SimpleHTTPRequestHandler, directory='site'))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f'http://127.0.0.1:{server.server_port}/tilda-sim.html'
    state = {'state': {}, 'revision': 0}
    day = datetime.now(ZoneInfo('Europe/Moscow')).date()
    today = day.isoformat()
    state['health_rows'] = [
        {'id': 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb', 'kind': 'run',
         'entry_day': (day - timedelta(days=1)).isoformat(),
         'fields': {'km': 2.01, 'dur': '16:13', 'paceSeconds': 482, 'type': 'Дорожка',
                    'pulse': 149, 'cadence': 163, 'note': 'Беговой комментарий'}, 'revision': 0},
        {'id': 'cccccccc-cccc-4ccc-8ccc-cccccccccccc', 'kind': 'sleep',
         'entry_day': (day - timedelta(days=1)).isoformat(),
         'fields': {'bed': '00:20', 'wake': '07:35', 'dur': '7:15'}, 'revision': 0},
        {'id': 'dddddddd-dddd-4ddd-8ddd-dddddddddddd', 'kind': 'weight',
         'entry_day': (day - timedelta(days=1)).isoformat(),
         'fields': {'weight': 88.6, 'mood':'Бодро', 'energy':'Okay'}, 'revision': 0},
        {'id': 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', 'kind': 'food',
         'entry_day': (day - timedelta(days=1)).isoformat(),
         'fields': {'meal': 'Овсянка', 'time': '10:00', 'hunger': 5, 'full': 8,
                    'state': 'Спокойно', 'note': 'Пищевой комментарий'}, 'revision': 0},
    ]
    try:
        with sync_playwright() as pw:
            engine = os.environ.get('HEALTH_BROWSER', 'chromium')
            options = {'executable_path': os.environ['CHROME']} if engine == 'chromium' and os.environ.get('CHROME') else {}
            browser = getattr(pw, engine).launch(**options)
            owner = browser.new_page(viewport={'width': int(os.environ.get('HEALTH_WIDTH', '390')), 'height': 844},
                                     screen={'width': 390, 'height': 906}, is_mobile=True, has_touch=True, timezone_id='UTC')
            if os.environ.get('HEALTH_STANDALONE'):
                owner.add_init_script("Object.defineProperty(navigator, 'standalone', {value: true})")
            errors = []
            owner.on('pageerror', lambda e: errors.append(str(e)))
            mock(owner, OWNER, state)
            login(owner, url)
            owner.get_by_role('link', name='Здоровье').click()
            frame = owner.frame_locator('iframe[title="Здоровье"]')
            expect(frame.get_by_role('heading', name='Здоровье')).to_be_visible()
            expect(frame.locator('#day')).to_have_value(today)
            # The journal owns vertical scrolling, not the surrounding mobile shell.
            assert owner.locator('.sh-main').evaluate("""main => {
              const frame = main.querySelector('.sh-health-frame').getBoundingClientRect();
              const bounds = main.getBoundingClientRect();
              const padding = parseFloat(getComputedStyle(main).paddingBottom);
              return getComputedStyle(main).overflowY === 'hidden' &&
                Math.abs(frame.bottom - bounds.bottom) <= 1 &&
                frame.top >= bounds.top && bounds.bottom <= innerHeight + 1 &&
                main.scrollHeight <= main.clientHeight + 1;
            }""")
            expect(frame.locator('html')).to_have_attribute('style', re.compile(r'--journal-safe-bottom: *[0-9]+px'))
            assert frame.locator('html').evaluate('el => getComputedStyle(el).overscrollBehaviorY') == 'none'
            safe_bottom = owner.locator('.sh-main').evaluate('el => parseFloat(getComputedStyle(el).paddingBottom)')
            assert frame.locator('.frame').evaluate('el => parseFloat(getComputedStyle(el).paddingBottom)') >= safe_bottom + 20

            # Simulate Moscow midnight on a device with a different time zone.
            frame.get_by_role('button', name='Вкладки', exact=True).click()
            frame.get_by_role('button', name='Питание', exact=True).click()
            fixed = datetime.fromisoformat(today + 'T21:07:00+00:00') - timedelta(days=1)
            owner.clock.set_fixed_time(fixed.astimezone(timezone.utc))
            food_wiz = frame.locator('#entry-wizard')
            for from_picker, meal, expected_time in [
                (False, 'Творог', '00:07'),
                (True, 'Груша', '23:18'),
            ]:
                if from_picker:
                    owner.clock.set_fixed_time(fixed + timedelta(minutes=5))
                    frame.get_by_role('button', name='Добавить запись', exact=True).click()
                    food_wiz.get_by_role('button', name='Питание', exact=True).click()
                else:
                    frame.get_by_role('button', name='Добавить: питание', exact=True).click()
                meal_field = food_wiz.get_by_label('Что ел')
                next_step = food_wiz.get_by_role('button', name='Дальше', exact=True)
                if not from_picker:
                    meal_field.focus()
                    owner.evaluate("""() => {
                        const v = window.visualViewport;
                        Object.defineProperty(v, 'height', {configurable:true, value:255});
                        Object.defineProperty(v, 'offsetTop', {configurable:true, value:45});
                        v.dispatchEvent(new Event('resize'));
                    }""")
                    expect(frame.locator('html')).to_have_attribute('data-keyboard', '')
                    def fits_workspace():
                        for selector in (food_wiz.locator('.wizard-head button'), meal_field, next_step):
                            rect = selector.bounding_box()
                            assert rect and rect['y'] >= 44 and rect['y'] + rect['height'] <= 300, rect
                            assert selector.evaluate("""el => {
                                const b = el.getBoundingClientRect();
                                return el.contains(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2));
                            }""")
                    fits_workspace()  # No Playwright click/auto-scroll to mask the initial clipping.
                    meal_field.fill(meal)
                    fits_workspace()
                    next_step.click()
                    owner.evaluate("""() => {
                        delete visualViewport.height;
                        delete visualViewport.offsetTop;
                        visualViewport.dispatchEvent(new Event('resize'));
                    }""")
                    expect(frame.locator('html')).not_to_have_attribute('data-keyboard', '')
                else:
                    meal_field.fill(meal)
                    next_step.click()
                food_wiz.get_by_role('button', name='5', exact=True).click()
                food_wiz.get_by_role('button', name='8', exact=True).click()
                food_wiz.get_by_text('Дополнительно', exact=True).click()
                time = food_wiz.get_by_label('Время', exact=True)
                expect(time).to_have_value('00:12' if from_picker else '00:07')
                if from_picker:
                    time.fill(expected_time)
                    food_wiz.get_by_role('button', name='Назад', exact=True).click()
                    food_wiz.get_by_role('button', name='8', exact=True).click()
                    expect(time).to_have_value(expected_time)
                with owner.expect_response(lambda r: r.request.method=='POST' and 'private_health_entries' in r.url) as reply:
                    food_wiz.get_by_role('button', name='Сохранить', exact=True).click()
                assert reply.value.ok
                expect(food_wiz).to_be_hidden()
                row = next(r for r in state['health_rows'] if r['fields'].get('meal') == meal)
                assert row['fields']['time'] == expected_time and row['entry_day'] == today, row
            # All blocks and tabs use the same persistent source.
            frame.get_by_role('button', name='Все блоки', exact=True).click()
            expect(frame.locator('.tracker')).to_have_count(4)
            expect(frame.locator('#health-tabs')).to_be_hidden()
            expect(frame.locator('[data-metric="run"] b')).to_have_text('2,01 км')
            expect(frame.locator('#block-run .chart-foot')).to_contain_text('2,01 км')
            for journal, value in (('run', '2,01 км'), ('weight', '88,6 кг'), ('sleep', '7 ч 15 мин'),
                                   ('food', 'Голод до: 5 из 10'), ('food', 'Сытость после: 8 из 10')):
                block = frame.locator(f'#block-{journal}')
                point = block.get_by_role('button', name=re.compile(re.escape(value))).first
                point.tap()
                expect(point).to_have_attribute('aria-pressed', 'true')
                readout = block.get_by_role('status')
                expect(readout).to_contain_text(value) if journal=='weight' else expect(readout).to_have_text(value)
                expect(readout).to_be_in_viewport()
                expect(frame.locator('#day')).to_have_value(today)
            point = frame.locator('#block-weight').get_by_role('button', name=re.compile('88,6 кг'))
            point.press('Enter')
            expect(frame.locator('#block-weight').get_by_role('status')).to_contain_text('88,6 кг')
            frame.get_by_role('button', name='За день', exact=True).click()
            expect(frame.locator('#block-run .log-empty')).to_contain_text('Нет записей за')
            expect(frame.locator('#block-run table')).to_have_count(0)
            frame.get_by_role('button', name='История', exact=True).click()
            expect(frame.locator('#block-run table')).to_have_count(1)
            for journal, immediately_visible, all_fields in (
                ('run', ['Дата', 'Км', 'Время', 'Темп/км'], ['Тип', 'Пульс', 'Каденс', 'Комментарий']),
                ('food', ['Когда', 'Голод до', 'Сытость после', 'Что ел'], ['Состояние', 'Комментарий']),
                ('sleep', ['Дата', 'Лёг', 'Встал', 'Сон'], ['Состояние', 'Комментарий']),
            ):
                wrap = frame.locator(f'#block-{journal} .table-wrap')
                expect(frame.locator(f'#block-{journal} .table-hint')).to_be_visible()
                assert wrap.evaluate('el => el.scrollWidth > el.clientWidth')
                for label in immediately_visible:
                    head = wrap.get_by_role('columnheader', name=label, exact=True)
                    assert head.evaluate('''th => {
                      const right = th.closest('.table-wrap').getBoundingClientRect().right;
                      return th.getBoundingClientRect().right <= right + 1;
                    }'''), label
                assert wrap.get_by_role('columnheader').evaluate_all(
                    '(cells, labels) => labels.every((label, i) => (cells[i].getAttribute("aria-label") || cells[i].textContent) === label)',
                    immediately_visible
                )
                for label in (immediately_visible + all_fields if journal == 'run' else
                              {'Голод до', 'Сытость после', 'Лёг', 'Встал'}.intersection(immediately_visible)):
                    header = wrap.get_by_role('columnheader', name=label, exact=True)
                    expect(header.locator('svg')).to_be_visible()
                    expect(header).to_have_text('')
                for label in all_fields:
                    expect(wrap.get_by_role('columnheader', name=label, exact=True)).to_be_visible()
                if journal == 'run':
                    row = wrap.locator('tbody tr').first
                    expect(row.locator('td').nth(1)).to_have_text('2,01')
                    expect(row.locator('td').nth(2)).to_have_text('16:13')
                    expect(row.locator('td').nth(3)).to_have_text('8:02')
                    assert row.evaluate("el => [...el.cells].slice(0,7).every(td => getComputedStyle(td).whiteSpace === 'nowrap')")
                    if screen := os.environ.get('RUN_SCREENSHOT'):
                        frame.locator('#block-run .log').screenshot(path=screen)
                assert wrap.evaluate('el => { el.scrollLeft = el.scrollWidth; return el.scrollLeft > 0; }')
            expect(frame.locator('#block-run .table-wrap')).to_contain_text('Беговой комментарий')
            expect(frame.locator('#block-food .table-wrap')).to_contain_text('Пищевой комментарий')
            expect(frame.locator('#block-sleep .table-wrap')).to_contain_text('00:20')
            expect(frame.locator('#block-sleep .table-wrap')).to_contain_text('07:35')
            assert frame.locator('html').evaluate('''() => {
              const scroll = document.scrollingElement;
              const bottom = scroll.scrollHeight - scroll.clientHeight;
              scroll.scrollTop = bottom;
              const reachesBottom = bottom > 0 && Math.abs(scroll.scrollTop - bottom) <= 1;
              scroll.scrollTop = 0;
              return reachesBottom && scroll.scrollTop === 0;
            }''')
            frame.get_by_role('button', name='Вкладки', exact=True).click()
            frame.get_by_role('button', name='Питание', exact=True).click()
            expect(frame.locator('.tracker')).to_have_count(1)
            frame.get_by_role('button', name='Добавить запись', exact=True).click()
            wiz = frame.locator('#entry-wizard')
            expect(wiz.get_by_role('heading', name='Что записать?')).to_be_visible()
            wiz.get_by_role('button', name='Вес', exact=True).click()
            expect(wiz.get_by_role('heading', name='Сколько весишь?')).to_be_visible()
            # Simulate the parent iPhone visual viewport shrinking and panning on keyboard focus.
            owner.evaluate("""() => {
                const v = window.visualViewport;
                Object.defineProperty(v, 'height', {configurable:true, value:430});
                Object.defineProperty(v, 'offsetTop', {configurable:true, value:55});
                v.dispatchEvent(new Event('resize'));
            }""")
            expect(frame.locator('html')).to_have_attribute('style', re.compile(r'--journal-clip-bottom: *[1-9][0-9]+'))
            box = wiz.bounding_box()
            assert box and 54 <= box['y'] and box['y']+box['height'] <= 486, box
            owner.evaluate("""() => {
                const v = window.visualViewport;
                delete v.height;
                delete v.offsetTop;
                v.dispatchEvent(new Event('resize'));
            }""")
            weight = wiz.get_by_label('Вес, кг')
            expect(weight).to_have_attribute('inputmode', 'decimal')
            weight.press_sequentially('87,45')
            expect(weight).to_have_value('87,45')
            wiz.get_by_role('button', name='Добавить замеры', exact=True).click()
            expect(wiz.get_by_role('heading', name='Замеры и самочувствие')).to_be_visible()
            expect(wiz.locator('.wizard-summary')).to_contain_text('87,45 кг')
            mood = wiz.get_by_label('Настроение', exact=True)
            condition = wiz.get_by_label('Состояние', exact=True)
            expect(mood.locator('option')).to_have_count(11)
            expect(condition).to_have_value('')
            mood.select_option('1'); condition.select_option('10')
            wiz.get_by_label('Талия, см').fill('88,2')
            last_measurement = wiz.get_by_label('Нога, см', exact=True)
            expect(last_measurement).to_have_attribute('inputmode','decimal')
            last_measurement.tap()
            owner.evaluate("""() => {
                const v = window.visualViewport;
                Object.defineProperty(v, 'height', {configurable:true, value:255});
                Object.defineProperty(v, 'offsetTop', {configurable:true, value:45});
                v.dispatchEvent(new Event('resize'));
            }""")
            expect(frame.locator('html')).to_have_attribute('data-keyboard-compact','')
            assert last_measurement.evaluate("""async el => {
                await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
                const label = el.closest('label').getBoundingClientRect();
                const box = el.closest('.journal-form-body').getBoundingClientRect();
                const save = el.form.querySelector('#wizard-next').getBoundingClientRect();
                return label.top >= box.top && label.bottom <= box.bottom &&
                    save.top >= label.bottom && save.bottom <= 300;
            }""")
            last_measurement.press_sequentially('58,6')
            expect(last_measurement).to_have_value('58,6')
            if screen := os.environ.get('WEIGHT_SCREEN'):
                owner.screenshot(path=screen,scale='css')
            owner.evaluate("""() => {
                const v = window.visualViewport;
                delete v.height;
                delete v.offsetTop;
                v.dispatchEvent(new Event('resize'));
            }""")
            wiz.get_by_role('button', name='Назад', exact=True).click()
            expect(weight).to_have_value('87.45')
            wiz.get_by_role('button', name='Добавить замеры', exact=True).click()
            expect(mood).to_have_value('1')
            expect(last_measurement).to_have_value('58,6')
            with owner.expect_response(lambda r: r.request.method=='POST' and 'private_health_entries' in r.url) as reply:
                wiz.get_by_role('button', name='Сохранить', exact=True).click()
            payload = reply.value.request.post_data_json['fields']
            assert reply.value.ok and payload == {'weight':87.45,'waist':88.2,'leg':58.6,'moodScore':1,'conditionScore':10},payload
            expect(wiz).to_be_hidden()
            owner.reload()
            expect(frame.locator('#block-weight')).to_be_visible()
            expect(frame.locator('#block-weight tbody').get_by_text('87,45', exact=True)).to_be_visible()
            expect(frame.locator('#block-weight .chart-foot')).to_contain_text('87,45 кг')
            expect(frame.locator('#block-weight tbody').get_by_text('10 / 10', exact=True)).to_be_visible()

            frame.locator('#block-weight tbody').get_by_role('button', name='Открыть запись: 88,6', exact=False).click()
            expect(frame.locator('#entry-info')).to_contain_text('Бодро')
            expect(frame.locator('#entry-info')).to_contain_text('Okay')
            frame.get_by_role('button', name='Редактировать', exact=True).click()
            form = frame.locator('#entry')
            expect(form.locator('#type')).to_be_hidden()
            expect(form.get_by_label('Настроение',exact=True)).to_have_value('')
            condition_edit = form.get_by_label('Состояние',exact=True)
            assert condition_edit.evaluate("el => el.tagName === 'SELECT'")
            condition_edit.select_option('8')

            # Existing weight entry: exercise the text keyboard in the last
            # field; the replacement for the old energy input is a select.
            comment = form.get_by_label('Комментарий',exact=True)
            comment.tap()
            owner.evaluate("""() => {
                const v = window.visualViewport;
                Object.defineProperty(v,'height',{configurable:true,value:255});
                Object.defineProperty(v,'offsetTop',{configurable:true,value:90});
                v.dispatchEvent(new Event('resize'));
            }""")
            expect(frame.locator('html')).to_have_attribute('data-keyboard-compact','')
            assert comment.evaluate("""async el => {
                await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
                const label = el.closest('label').getBoundingClientRect();
                const box = el.closest('.journal-form-body').getBoundingClientRect();
                const save = el.form.querySelector('#edit-food-save').getBoundingClientRect();
                return label.top >= box.top && label.bottom <= box.bottom &&
                    save.height >= 44 && save.top >= label.bottom && save.bottom <= 345;
            }""")
            comment.fill('Проверка клавиатуры')
            owner.evaluate("""() => {
                delete visualViewport.height;
                delete visualViewport.offsetTop;
                visualViewport.dispatchEvent(new Event('resize'));
            }""")
            with owner.expect_response(lambda r: r.request.method=='PATCH' and 'private_health_entries' in r.url) as reply:
                form.get_by_role('button', name='Сохранить', exact=True).click()
            assert reply.value.ok
            edited=reply.value.request.post_data_json['fields']
            assert edited.get('mood')=='Бодро' and edited.get('energy')=='Okay' and edited.get('conditionScore')==8 and edited.get('note')=='Проверка клавиатуры' and 'moodScore' not in edited,edited
            expect(form).to_be_hidden()

            frame.get_by_role('button', name='Добавить: вес', exact=True).click()
            wiz.get_by_label('Вес, кг',exact=True).fill('87,1')
            wiz.locator('input[name=date]').fill(today)
            with owner.expect_response(lambda r: r.request.method=='POST' and 'private_health_entries' in r.url) as reply:
                wiz.get_by_role('button', name='Сохранить', exact=True).click()
            assert reply.value.ok and reply.value.request.post_data_json['fields']=={'weight':87.1}
            expect(wiz).to_be_hidden()
            expect(frame.locator('#block-weight tbody').get_by_text('87,1', exact=True)).to_be_visible()
            # The existing sleep editor must not pan sideways when native
            # date/time/selection controls are visited on a narrow phone.
            owner.goto(url + '#/s/health/sleep')
            frame.locator('#block-sleep tbody').get_by_role('button',name='Открыть запись:',exact=False).first.click()
            frame.get_by_role('button',name='Редактировать',exact=True).click()
            sleep_editor = frame.locator('#entry')
            expect(sleep_editor.locator('[name=bed]')).to_have_value('00:20')
            assert sleep_editor.locator('.journal-form-body').evaluate("""body => {
                const b = body.getBoundingClientRect();
                return body.scrollWidth <= body.clientWidth + 1 && body.scrollLeft === 0 &&
                  [...body.querySelectorAll('input,select,textarea')].every(el => {
                    const r = el.getBoundingClientRect(), l = el.closest('label').getBoundingClientRect();
                    return Math.min(r.left,l.left) >= b.left && Math.max(r.right,l.right) <= b.right + 1;
                  });
            }""")
            sleep_editor.get_by_role('button',name='Закрыть',exact=True).click()
            # The iPhone decimal keyboard can emit a comma, which number inputs may drop.
            owner.goto(url + '#/s/health/run')
            expect(frame.locator('#block-run')).to_be_visible()
            for raw, km in [('2,31', 2.31), ('4.50', 4.5)]:
                frame.get_by_role('button', name='Добавить: бег', exact=True).click()
                wiz.get_by_role('button', name='Улица', exact=True).click()
                distance = wiz.get_by_label('Дистанция, км', exact=True)
                expect(distance).to_have_attribute('type', 'text')
                expect(distance).to_have_attribute('inputmode', 'decimal')
                if raw == '2,31':
                    distance.press_sequentially('0,01')
                    wiz.get_by_role('button', name='Дальше', exact=True).click()
                    expect(wiz.locator('#wizard-error')).to_contain_text('0,05')
                    expect(distance).to_have_value('0,01')
                    distance.fill('')
                distance.press_sequentially(raw)
                expect(distance).to_have_value(raw)
                wiz.get_by_role('button', name='Дальше', exact=True).click()
                wiz.get_by_label('Минуты', exact=True).fill('16')
                wiz.get_by_role('button', name='Дальше', exact=True).click()
                expect(wiz.locator('.wizard-summary')).not_to_contain_text('NaN')
                with owner.expect_response(lambda r: r.request.method=='POST' and 'private_health_entries' in r.url) as reply:
                    wiz.get_by_role('button', name='Сохранить', exact=True).click()
                assert reply.value.ok and reply.value.request.post_data_json['fields']['km'] == km
                expect(wiz).to_be_hidden()
            owner.goto(url + '#/s/health')
            expect(frame.locator('#block-weight')).to_be_visible()
            assert frame.locator('html').evaluate('el => el.scrollWidth <= el.clientWidth + 1')
            owner.screenshot(path='/tmp/shatrovy-health-journal-ui.png')
            owner.goto(url + '#/s/dashboard')
            dashboard = owner.frame_locator('iframe[title="Мой дашборд"]')
            expect(dashboard.locator('#latest').get_by_text('87,1 кг',exact=True)).to_be_visible()
            expect(dashboard.get_by_text('777 кг',exact=True)).to_have_count(0)
            expect(dashboard.get_by_text('Источник · журнал «Здоровье»', exact=True)).to_be_visible()
            dashboard.get_by_role('button', name='Открыть дневники здоровья').click()
            expect(frame.locator('#block-weight')).to_be_visible()
            assert state['revision'] == 0 and not errors, errors
            # Old measurements enter the plot only when its chosen range includes them.
            sample_dates = [(day - timedelta(days=d)).isoformat() for d in (120, 300, 370)]
            state['health_rows'].extend(
                {'id': f'eeeeeeee-eeee-4eee-8eee-eeeeeeeeeee{i}', 'kind': 'weight',
                 'entry_day': date, 'fields': {'weight': 90 + i}, 'revision': 0}
                for i, date in enumerate(sample_dates)
            )
            owner.goto(url + '#/s/health/weight')
            owner.reload()
            plot = frame.locator('#block-weight .plot')
            expect(plot.locator(f'[data-point="{today}"]')).to_have_count(1)
            for label, days in [('7 д', 0), ('30 д', 0), ('90 д', 0), ('Полгода', 1), ('Год', 2), ('Всё', 3)]:
                control = plot.get_by_role('button', name=label, exact=True)
                control.click()
                expect(control).to_have_attribute('aria-pressed', 'true')
                expect(plot.locator('.period button[aria-pressed="true"]')).to_have_count(1)
                for i, date in enumerate(sample_dates):
                    expect(plot.locator(f'[data-point="{date}"]')).to_have_count(int(i < days))
            change = plot.locator('#weight-change')
            elapsed = plot.locator('#weight-elapsed')
            expect(change).to_have_text('−4,9 кг')
            expect(plot.locator('#weight-compare-scope')).to_contain_text('за всю историю')
            reset = plot.get_by_role('button',name='Сбросить',exact=True)
            if reset.is_visible():
                reset.click()
            # Reverse tap order: 120 days ago weighed 90, 300 days ago weighed 91.
            newer = plot.locator(f'[data-point="{sample_dates[0]}"]')
            older = plot.locator(f'[data-point="{sample_dates[1]}"]')
            newer.tap()
            expect(plot.locator('#weight-compare-hint')).to_contain_text('Выбери второй')
            older.tap()
            expect(change).to_have_text('−1 кг')
            expect(elapsed).not_to_have_text('В тот же день')
            expect(plot.locator('#weight-selection circle')).to_have_count(2)
            expect(plot.locator('#weight-compare-stats')).to_contain_text('91 → 90 кг')
            expect(plot.get_by_role('status')).to_contain_text('91 кг')
            plot.get_by_role('button',name='7 д',exact=True).click()
            expect(change).to_have_text('−1 кг')
            expect(plot.locator('#weight-selection circle')).to_have_count(0)
            reset.click()
            expect(change).to_have_text('−4,9 кг')
            expect(reset).to_be_hidden()
            # Isolate a gain without changing actual data.
            for row in state['health_rows']:
                if row['entry_day']==sample_dates[0] and row['kind']=='weight':
                    row['fields']['weight']=92.3
            owner.reload()
            plot.get_by_role('button',name='Всё',exact=True).click()
            older.press('Enter')
            newer.press('Enter')
            expect(change).to_have_text('+1,3 кг')
            expect(plot.locator('#weight-compare-stats')).to_contain_text('Набрано')
            if screen := os.environ.get('WEIGHT_CHART_SCREEN'):
                plot.locator('#weight-compare-hint').scroll_into_view_if_needed()
                plot.screenshot(path=screen,scale='css')
            assert plot.locator('.period').evaluate('''bar => {
                const right = bar.closest('.plot').getBoundingClientRect().right;
                return Array.from(bar.children).every(b => b.getBoundingClientRect().right <= right);
            }''')
            assert frame.locator('html').evaluate('el => el.scrollWidth <= el.clientWidth + 1')
            owner.goto(url + '#/s/health/run')
            expect(frame.locator('#block-run .period button')).to_have_count(3)
            assert not errors, errors
            partner = browser.new_page(viewport={'width': int(os.environ.get('HEALTH_WIDTH', '390')), 'height': 844}, is_mobile=True, has_touch=True)
            mock(partner, PARTNER, state)
            login(partner, url)
            expect(partner.get_by_role('link', name='Здоровье')).to_have_count(0)
            partner.goto(url + '#/s/health')
            expect(partner.get_by_text('Такой страницы нет')).to_be_visible()
            browser.close()
    finally:
        server.shutdown()


if __name__ == '__main__':
    main()
