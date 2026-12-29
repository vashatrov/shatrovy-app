import json, os, threading, http.server, functools, sys
from playwright.sync_api import sync_playwright
PORT=8765
H=functools.partial(http.server.SimpleHTTPRequestHandler, directory='site')
srv=http.server.ThreadingHTTPServer(('127.0.0.1',PORT),H); threading.Thread(target=srv.serve_forever,daemon=True).start()
BASE=f'http://127.0.0.1:{PORT}/tilda-sim.html'
ME='11111111-1111-1111-1111-111111111111'; AL='22222222-2222-2222-2222-222222222222'; HH='33333333-3333-3333-3333-333333333333'
results=[]
def check(name, cond, extra=''):
    results.append(('PASS' if cond else 'FAIL')+' '+name+(' '+str(extra) if extra else ''))

def mock(page, signed_in=True, member=True):
    def handle(route):
        url=route.request.url
        if '/auth/v1/token' in url:
            body=json.loads(route.request.post_data or '{}')
            if body.get('password')=='right':
                return route.fulfill(status=200, content_type='application/json', body=json.dumps({
                  'access_token':'x.eyJzdWIiOiIxMTExMTExMS0xMTExLTExMTEtMTExMS0xMTExMTExMTExMTEiLCJleHAiOjk5OTk5OTk5OTl9.x',
                  'token_type':'bearer','expires_in':3600,'expires_at':9999999999,'refresh_token':'r',
                  'user':{'id':ME,'email':'v@test.invalid','aud':'authenticated','role':'authenticated','app_metadata':{},'user_metadata':{},'created_at':'2026-12-04T00:00:00Z'}}))
            return route.fulfill(status=400, content_type='application/json', body=json.dumps({'code':400,'error_code':'invalid_credentials','msg':'Invalid login credentials'}))
        if '/rest/v1/households' in url:
            return route.fulfill(status=200, content_type='application/json', body=json.dumps([{'id':HH,'name':'Шатровы'}] if member else []))
        if '/rest/v1/household_members' in url:
            return route.fulfill(status=200, content_type='application/json', body=json.dumps([{'user_id':ME,'revoked_at':None},{'user_id':AL,'revoked_at':None}]))
        if '/rest/v1/profiles' in url:
            return route.fulfill(status=200, content_type='application/json', body=json.dumps([{'user_id':ME,'display_name':'Владимир'},{'user_id':AL,'display_name':'Алёна'}]))
        if '/rest/v1/private_dashboards' in url or '/rest/v1/private_deeds_pilots' in url:
            return route.fulfill(status=200, json=[])
        if '/auth/v1/logout' in url:
            return route.fulfill(status=204, body='')
        return route.continue_()
    page.route('**/*.supabase.co/**', handle)

with sync_playwright() as p:
    engine=os.getenv('SHELL_BROWSER','chromium')
    b=getattr(p,engine).launch(**({'executable_path':os.environ.get('CHROME') or None} if engine=='chromium' else {}))
    errors=[]
    # 1. Вход на телефоне, неверный пароль
    ctx=b.new_context(viewport={'width':375,'height':812}, device_scale_factor=2, is_mobile=True, has_touch=True)
    pg=ctx.new_page(); pg.on('pageerror', lambda e: errors.append(str(e)))
    mock(pg)
    pg.goto(BASE); pg.get_by_role('button', name='Войти').wait_for()
    pg.screenshot(path='01-login-375.png')
    vp=pg.evaluate("document.querySelector('meta[name=viewport]').content")
    check('viewport-fit добавлен', 'viewport-fit=cover' in vp, vp)
    check('apple мета-тег', pg.evaluate("!!document.querySelector('meta[name=apple-mobile-web-app-title]')"))
    pg.get_by_role('button', name='Войти').click()
    check('пустая форма: подсказка', pg.get_by_role('alert').inner_text()=='Введите email и пароль.')
    pg.get_by_label('Email').fill('v@test.invalid'); pg.get_by_label('Пароль').fill('wrong')
    pg.get_by_role('button', name='Войти').click()
    pg.get_by_text('Неверный email или пароль.').wait_for(timeout=5000)
    check('неверный пароль: понятная ошибка', True)
    pg.screenshot(path='02-login-error.png')
    # стили Tilda не протекли
    h1=pg.evaluate("getComputedStyle(document.querySelector('#sh-root .sh-page-title')).color")
    check('стили Tilda не меняют заголовок', h1!='rgb(0, 0, 255)', h1)
    # 2. Верный пароль -> главная
    pg.get_by_label('Пароль').fill('right'); pg.get_by_role('button', name='Войти').click()
    pg.locator('#sh-root .sh-home').wait_for(timeout=5000)
    nav=pg.get_by_role('navigation', name='Навигация')
    labels=[x.strip() for x in nav.get_by_role('link').all_text_contents()]
    check('внизу только рабочие семейные разделы', labels==['Главная', 'Продукты', 'Фильмы', 'Хранение'], labels)
    shows_all=pg.get_by_role('button', name='Все разделы', exact=True)
    check('остальные разделы скрыты по умолчанию', shows_all.get_attribute('aria-expanded')=='false'
          and not pg.get_by_role('link', name='Игры', exact=True).count())
    shows_all.click()
    other=pg.locator('#sh-other-sections')
    check('Все разделы раскрывает 10 дополнительных разделов', other.get_by_role('link').count()==10
          and other.get_by_role('link', name='Запомнить', exact=True).is_visible()
          and other.get_by_role('link', name='Игры', exact=True).is_visible())
    pg.get_by_role('button', name='Скрыть остальные разделы', exact=True).click()
    check('остальные разделы снова скрыты', shows_all.get_attribute('aria-expanded')=='false'
          and not other.is_visible())
    check('приветствие по имени', pg.get_by_text('Привет, Владимир').is_visible())
    sw=pg.evaluate("document.querySelector('#sh-root .sh-main').scrollWidth <= document.querySelector('#sh-root .sh-main').clientWidth")
    check('нет горизонтальной прокрутки на 375', sw)
    pg.screenshot(path='03-home-375.png', full_page=False)
    home_tab=nav.get_by_role('link', name='Главная')
    check('на первом экране активна Главная', home_tab.get_attribute('aria-current')=='page')
    main_box=pg.locator('.sh-main').bounding_box(); nav_box=nav.bounding_box()
    room=pg.locator('.sh-main').evaluate('el => parseFloat(getComputedStyle(el).paddingBottom)')
    check('под плавающим меню есть место для последней строки', main_box['y']+main_box['height']-nav_box['y']<=room and nav_box['y']+nav_box['height']<=812, (main_box, nav_box, room))
    pg.get_by_role('button', name='Меню').click(); pg.get_by_role('dialog', name='Меню').get_by_role('link', name='Профиль', exact=True).click(); pg.get_by_role('heading', name='Профиль').wait_for(); home_tab.click()
    pg.locator('#sh-root .sh-home').wait_for(); check('профиль открывается с главной', True)
    # переход в раздел и возврат свайпом только с края
    shows_all.click()
    pg.locator('#sh-other-sections').get_by_role('link', name='Наша квартира', exact=True).click()
    pg.get_by_role('heading', name='Наша квартира').wait_for()
    check('раздел открывается', '#/s/apartment' in pg.url, pg.url)
    check('постоянная кнопка назад скрыта', not pg.locator('.sh-back').is_visible())
    edge=pg.locator('.sh-swipe-edge')
    assert edge.is_visible()
    def swipe(x0, y0, x1, y1):
        if engine=='chromium':
            cdp=ctx.new_cdp_session(pg)
            cdp.send('Input.dispatchTouchEvent', {'type':'touchStart','touchPoints':[{'x':x0,'y':y0}]})
            for i in range(1,6):
                cdp.send('Input.dispatchTouchEvent', {'type':'touchMove','touchPoints':[{'x':x0+(x1-x0)*i/5,'y':y0+(y1-y0)*i/5}]})
            cdp.send('Input.dispatchTouchEvent', {'type':'touchEnd','touchPoints':[]})
            cdp.detach()
        else:
            pg.evaluate('([x,y,endX,endY])=>{const target=document.elementFromPoint(x,y);const finger=(clientX,clientY)=>({identifier:1,clientX,clientY});const dispatch=(type,touches,changedTouches)=>{const event=new Event(type,{bubbles:true});Object.assign(event,{touches,changedTouches});target.dispatchEvent(event)};dispatch("touchstart",[finger(x,y)],[]);dispatch("touchend",[],[finger(endX,endY)]);}',[x0,y0,x1,y1])
    swipe(80,240,240,245)
    swipe(9,240,70,380)
    check('свайп внутри экрана и прокрутка у края не возвращают назад', '#/s/apartment' in pg.url, pg.url)
    swipe(9,240,130,243)
    pg.get_by_role('heading', name='Привет, Владимир!').wait_for()
    check('свайп вправо с левого края возвращает назад', pg.url.endswith('#/') or pg.url==BASE)
    shows_all.click()
    pg.locator('#sh-other-sections').get_by_role('link', name='Наша квартира', exact=True).click()
    pg.reload(); pg.get_by_role('heading', name='Наша квартира').wait_for(timeout=5000)
    check('после перезагрузки остаётся раздел', True)
    pg.screenshot(path='04-section-375.png')
    check('внутри остальных разделов активна Главная', home_tab.get_attribute('aria-current')=='page')
    home_tab.tap()
    pg.locator('#sh-root .sh-home').wait_for()
    check('Главная открывается из прямой ссылки', pg.get_by_role('heading', name='Привет, Владимир!').is_visible())
    pg.goto(BASE+'#/sections')
    pg.locator('#sh-root .sh-home').wait_for()
    check('старая ссылка /sections открывает семейный экран', pg.get_by_role('heading', name='Привет, Владимир!').is_visible())
    pg.goto(BASE+'#/nope'); pg.get_by_text('Такой страницы нет').wait_for(); check('404 понятная', True)
    pg.goto(BASE+'#/s/unknown'); pg.get_by_text('Такой страницы нет').wait_for(); check('неизвестный раздел -> 404', True)
    pg.goto(BASE+'#/profile'); pg.get_by_role('heading', name='Профиль').wait_for()
    check('профиль: участники', pg.get_by_text('Участники: Владимир и Алёна').is_visible())
    pg.goto(BASE+'#/appearance'); pg.get_by_role('heading', name='Оформление').wait_for()
    pg.get_by_text('Графит', exact=True).click(); pg.wait_for_function("document.getElementById('sh-root').dataset.theme==='dark'", timeout=3000)
    check('тёмная тема', pg.evaluate("document.getElementById('sh-root').dataset.theme")=='dark')
    pg.screenshot(path='05-profile-dark-375.png')
    pg.get_by_text('Как в системе', exact=True).click()
    # узкий 320
    pg.set_viewport_size({'width':320,'height':640}); pg.goto(BASE+'#/')
    pg.locator('#sh-root .sh-home').wait_for()
    sw=pg.evaluate("document.querySelector('#sh-root .sh-main').scrollWidth <= document.querySelector('#sh-root .sh-main').clientWidth")
    check('нет горизонтальной прокрутки на 320', sw); pg.screenshot(path='06-home-320.png')
    # выход
    pg.goto(BASE+'#/profile'); pg.get_by_role('button', name='Выйти').click()
    pg.get_by_role('button', name='Войти').wait_for(timeout=5000); check('выход возвращает на вход', True)
    ctx.close()
    # 3. Mac 1280
    ctx=b.new_context(viewport={'width':1280,'height':800})
    pg=ctx.new_page(); pg.on('pageerror', lambda e: errors.append(str(e))); mock(pg)
    pg.goto(BASE); pg.get_by_label('Email').fill('v@test.invalid'); pg.get_by_label('Пароль').fill('right'); pg.keyboard.press('Enter')
    pg.locator('#sh-root .sh-home').wait_for(timeout=5000)
    side = pg.locator('#sh-root .sh-sidebar')
    check('на Mac три семейных раздела открыты сразу', side.locator('.sh-sidebar-links a:visible').count() == 6)
    side.locator('summary').click()
    links=side.locator('.sh-sidebar-links a:visible').count()
    check('остальные разделы доступны на Mac', links == 16, links)
    side.locator('summary').click()
    check('на Mac остаётся боковая панель, без мобильного меню', not pg.locator('.sh-bottom-nav').is_visible())
    if engine=='chromium':
        pg.keyboard.press('Tab'); f=pg.evaluate("document.activeElement.className"); check('фокус клавиатурой работает', 'sh-' in f, f)
    else: # Desktop WebKit's default preference skips links when tabbing.
        pg.locator('.sh-sidebar-links a >> nth=0').focus()
        check('ссылка боковой панели получает фокус', pg.locator('.sh-sidebar-links a >> nth=0').evaluate('el => document.activeElement===el'))
    pg.screenshot(path='07-home-1280.png')
    pg.locator('#sh-root .sh-sidebar-links a', has_text='Фильмы').click(); pg.get_by_role('heading', name='Фильмы').wait_for()
    pg.screenshot(path='08-section-1280.png')
    ctx.close()
    # 4. Нет членства
    ctx=b.new_context(viewport={'width':375,'height':812}); pg=ctx.new_page(); mock(pg, member=False)
    pg.goto(BASE); pg.get_by_label('Email').fill('x@test.invalid'); pg.get_by_label('Пароль').fill('right'); pg.get_by_role('button', name='Войти').click()
    pg.get_by_text('Пространство не подключено').wait_for(timeout=5000); check('без членства: своё состояние', True)
    ctx.close()
    check('нет JS-ошибок на странице', not errors, errors[:3])
    b.close()
print('\n'.join(results)); srv.shutdown()
