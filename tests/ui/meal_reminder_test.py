"""Mobile Health iframe/host contract; no real user data, database or push subscription."""
import os
from datetime import datetime, timezone
from pathlib import Path

from playwright.sync_api import expect, sync_playwright


def main():
    html = (Path(__file__).resolve().parents[2] / 'src/features/health/health.html').read_text()
    html = html.replace('<script>', '<script>function syncAppearance() {}</script><script>', 1)
    with sync_playwright() as pw:
        engine = os.environ.get('HEALTH_BROWSER', 'chromium')
        executable = os.environ.get('CHROME') if engine == 'chromium' else None
        browser = getattr(pw, engine).launch(**({'executable_path': executable} if executable else {}))
        page = browser.new_page(viewport={'width': 320, 'height': 720}, is_mobile=True, has_touch=True, timezone_id='UTC')
        page.on('pageerror', lambda e: errors.append(str(e)))
        errors = []
        page.clock.set_fixed_time(datetime(2026, 12, 12, 11, 0, tzinfo=timezone.utc))
        page.set_content('<meta name="viewport" content="width=device-width, initial-scale=1"><style>body{margin:0}iframe{display:block;width:100vw;height:100dvh;border:0}</style>')
        page.evaluate("""() => {
          window.rows=[]; window.requests=[]; window.active=null; window.pushReady=true; window.fail=false;
          window.openJournal=async (html) => {
            document.querySelector('iframe')?.remove();
            const frame=document.createElement('iframe');
            frame.title='Здоровье'; frame.sandbox='allow-scripts allow-forms'; frame.srcdoc=html;
            const channel=new MessageChannel(), port=channel.port1;
            window.mealPort=port; port.onmessage=({data:r})=>{
              if(r.type==='save'){
                const saved={...r.entry,revision:r.entry.revision===null?0:r.entry.revision+1};
                const editing=window.rows.some(x=>x.id===saved.id);
                window.rows=[saved,...window.rows.filter(x=>x.id!==saved.id)];
                if(!editing&&saved.kind==='food'&&window.active) {
                  const before=window.rows.find(x=>x.id===window.active.mealId);
                  if(before&&saved.date+' '+saved.time>before.date+' '+before.time)window.active=null;
                }
                port.postMessage({type:'saved',request:r.request,entry:saved,mealReminder:window.active});
              }
              if(r.type==='meal-reminder-settings')window.requests.push(r);
              if(r.type==='meal-reminder'){
                window.requests.push(r);
                const row=window.rows.find(x=>x.id===r.entryId);
                const message=window.fail?'Не удалось включить напоминание.':undefined;
                if(!message)window.active=r.action==='cancel'?null:{
                  dueAt:new Date(Date.parse(row.date+'T'+row.time+':00+03:00')+14400000).toISOString(),
                  mealId:r.entryId,
                };
                port.postMessage({type:'meal-reminder-result',request:r.request,mealReminder:window.active,message});
              }
            };
            await new Promise(resolve=>{
              frame.onload=()=>{frame.contentWindow.postMessage({type:'health:init',journal:'food',day:'2026-12-12',entries:window.rows,
                mealReminders:true,mealPushReady:window.pushReady,mealReminder:window.active},'*',[channel.port2]);resolve();};
              document.body.append(frame);
            });
          };
        }""")
        page.evaluate("openJournal", html)
        f = page.frame_locator('iframe')
        offer = f.get_by_role('dialog', name='Еда записана')
        card = f.get_by_role('complementary', name='Напоминание о еде')
        wiz = f.locator('#entry-wizard')

        def record(meal, time, date=None):
            f.get_by_role('button', name='Добавить: питание', exact=True).click()
            wiz.get_by_label('Что ел').fill(meal)
            wiz.get_by_role('button', name='Дальше', exact=True).click()
            wiz.get_by_role('button', name='Пропустить', exact=True).click()
            wiz.get_by_role('button', name='Пропустить', exact=True).click()
            if date:
                wiz.get_by_label('Дата записи').fill(date)
            wiz.get_by_text('Дополнительно', exact=True).click()
            wiz.get_by_label('Время', exact=True).fill(time)
            wiz.get_by_role('button', name='Сохранить', exact=True).click()
            expect(wiz).to_be_hidden()

        # Backdated actual meal still schedules relative to meal time, not time of entry.
        record('Обед', '13:20')
        expect(offer.get_by_text('Обед · 13:20')).to_be_visible()
        confirm = offer.get_by_role('button', name='Напомнить в 17:20')
        expect(confirm).to_be_in_viewport()
        assert offer.evaluate('el => el.scrollWidth <= el.clientWidth')
        page.evaluate('window.fail=true')
        confirm.click()
        expect(offer.get_by_role('alert')).to_have_text('Не удалось включить напоминание.')
        expect(confirm).to_be_enabled()
        page.evaluate('window.fail=false')
        confirm.click()
        expect(offer).to_be_hidden()
        expect(card.get_by_role('heading', name='Сегодня в 17:20')).to_be_visible()
        expect(card.get_by_text('До напоминания 3 ч 20 мин')).to_be_visible()
        assert page.evaluate('requests.at(-1).entryId === rows[0].id')
        assert page.evaluate('rows.length') == 1

        # A fresh visit renders canonical persisted state; a later food save nulls old state.
        page.evaluate('openJournal', html)
        expect(card.get_by_role('heading', name='Сегодня в 17:20')).to_be_visible()
        record('Перекус', '13:40')
        expect(card).to_have_count(0)
        offer.get_by_role('button', name='Не сейчас').click()
        expect(offer).to_be_hidden()
        expect(card).to_have_count(0)

        # Older meal cannot replace the last meal. Expired and future eating times don't prompt.
        record('Завтрак', '11:00')
        expect(offer).to_have_count(0)
        record('Вчера', '12:00', '2026-12-11')
        expect(offer).to_have_count(0)
        record('Будущее', '16:00', '2026-12-12')
        expect(offer).to_have_count(0)

        # Persist only the latest scheduled meal and allow cancelling exact source.
        record('Яблоко', '13:59')
        offer.get_by_role('button', name='Напомнить в 17:59').click()
        expect(card.get_by_role('heading', name='Сегодня в 17:59')).to_be_visible()
        card.get_by_role('button', name='Отменить').click()
        expect(card).to_have_count(0)
        assert page.evaluate("requests.at(-1).action === 'cancel' && requests.at(-1).entryId === rows[0].id")

        # No permission: use Profile link, never misrepresent that a push was scheduled.
        page.evaluate('window.pushReady=false')
        page.evaluate('openJournal', html)
        page.clock.set_fixed_time(datetime(2026, 12, 12, 20, 0, tzinfo=timezone.utc))
        record('Ужин', '22:40')
        offer.get_by_role('button', name='Включить уведомления').click()
        expect(offer).to_be_hidden()
        page.wait_for_function("requests.at(-1)?.type === 'meal-reminder-settings'")
        expect(card).to_have_count(0)

        # Midnight rollover uses Moscow calendar day and shows next-day time.
        page.evaluate('window.pushReady=true')
        page.evaluate('openJournal', html)
        record('Поздний ужин', '22:50')
        offer.get_by_role('button', name='Напомнить завтра в 02:50').click()
        expect(card.get_by_role('heading', name='Завтра в 02:50')).to_be_visible()
        if path := os.environ.get('MEAL_SCREENSHOT'):
            page.screenshot(path=path)
        assert not errors, errors
        print(f'{engine}: 320px, Russian clock, save, permissions, retry, skip, cancel, reload, midnight: PASS')
        browser.close()


if __name__ == '__main__':
    main()
