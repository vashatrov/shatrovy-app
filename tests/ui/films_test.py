"""Mobile Films check with a local app build and simulated Supabase responses."""
import os
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse

from playwright.sync_api import expect, sync_playwright


PERSON = "11111111-1111-1111-1111-111111111111"
PARTNER = "22222222-2222-2222-2222-222222222222"
FAMILY = "33333333-3333-3333-3333-333333333333"
TOKEN = "x.eyJzdWIiOiIxMTExMTExMS0xMTExLTExMTEtMTExMS0xMTExMTExMTExMTEiLCJleHAiOjk5OTk5OTk5OTl9.x"


def mock_database(page):
    entries = {}
    choices = set()
    reviews = {}

    def respond(route):
        path = urlparse(route.request.url).path
        if path == "/auth/v1/token":
            result = {
                "access_token": TOKEN, "token_type": "bearer", "expires_in": 3600,
                "expires_at": 9999999999, "refresh_token": "fixture",
                "user": {"id": PERSON, "email": "film@test.invalid", "role": "authenticated",
                         "app_metadata": {}, "user_metadata": {}},
            }
        elif path == "/rest/v1/rpc/film_save":
            args = route.request.post_data_json
            result = {
                "id": args["p_id"], "title": args["p_title"], "payload": args["p_payload"],
                "archived_at": "2026-12-05" if args["p_archived"] else None,
                "version": args["p_version"] + 1, "created_by": PERSON,
            }
            entries[result["id"]] = result
        elif path == "/rest/v1/rpc/film_mark_watched":
            args = route.request.post_data_json
            entry = entries[args["p_id"]]
            entry["payload"]["status"] = "watched"
            entry["version"] += 1
            reviews[entry["id"]] = {
                "entry_id": entry["id"], "user_id": PERSON, "rating": args["p_rating"], "note": args["p_note"],
            }
            result = None
        elif path == "/rest/v1/rpc/film_set_choice":
            args = route.request.post_data_json
            if args["p_selected"]:
                choices.add(args["p_id"])
            else:
                choices.discard(args["p_id"])
            result = None
        else:
            result = {
                "/rest/v1/households": [{"id": FAMILY, "name": "Шатровы"}],
                "/rest/v1/household_members": [
                    {"user_id": person, "revoked_at": None} for person in (PERSON, PARTNER)
                ],
                "/rest/v1/profiles": [
                    {"user_id": PERSON, "display_name": "Владимир"},
                    {"user_id": PARTNER, "display_name": "Алёна"},
                ],
                "/rest/v1/entries": list(entries.values()),
                "/rest/v1/film_personal_reviews": [
                    item for review in reviews.values()
                    for item in (review, {**review, "user_id": PARTNER, "rating": 8, "note": None})
                ],
                "/rest/v1/film_choices": [
                    {"entry_id": entry_id, "user_id": person}
                    for entry_id in choices for person in (PERSON, PARTNER)
                ],
            }.get(path, [])
        route.fulfill(json=result)

    page.route("**/*.supabase.co/**", respond)


def check_mobile(browser, url, width):
    context = browser.new_context(viewport={"width": width, "height": 740}, is_mobile=True, has_touch=True,
                                  user_agent="Mozilla/5.0 (iPhone; CPU iPhone OS 26_0 like Mac OS X) AppleWebKit/605.1.15")
    page = context.new_page()
    mock_database(page)
    page.goto(url + "#/s/films")
    page.get_by_label("Email").fill("film@test.invalid")
    page.get_by_label("Пароль").fill("fixture")
    page.get_by_role("button", name="Войти").click()
    page.get_by_role("button", name="Добавить фильм").click()
    dialog = page.get_by_role("dialog")
    expect(dialog).to_be_focused()
    submit = dialog.get_by_role("button", name="Добавить", exact=True)
    expect(submit).to_be_disabled()
    expect(dialog.locator(".sh-sheet-head").get_by_role("button", name="Добавить", exact=True)).to_be_visible()
    expect(dialog.locator(".sh-sheet-foot")).to_have_count(0)
    dialog.get_by_label("Название").fill("Матрица")
    # Simulate the iPhone top inset and a viewport shortened by the keyboard.
    page.evaluate("""() => {
        document.querySelector('#sh-root').style.setProperty('--safe-top', '58px');
        document.querySelector('#sh-root').style.setProperty('--safe-bottom', '34px');
        const v = window.visualViewport;
        Object.defineProperty(v, 'offsetTop', {configurable:true, value:82});
        Object.defineProperty(v, 'height', {configurable:true, value:innerHeight-322});
        v.dispatchEvent(new Event('resize'));
    }""")
    backdrop = dialog.locator("..")
    expect(backdrop).to_have_attribute("data-keyboard", "")
    assert backdrop.bounding_box()["y"] == 0
    assert backdrop.bounding_box()["height"] == page.viewport_size["height"]
    assert backdrop.evaluate("element => getComputedStyle(element).backgroundColor") == "rgb(255, 255, 255)"
    rect = dialog.bounding_box()
    assert abs(rect["y"] - 82) <= 1, rect
    # Leave space for the native iPhone accessory bar, not just the keyboard.
    assert abs(rect["y"] + rect["height"] - (page.viewport_size["height"] - 240 - 48)) <= 1, rect
    button = submit.bounding_box()
    assert button["y"] >= 82 and button["y"] + button["height"] <= rect["y"] + rect["height"]
    assert dialog.evaluate("element => getComputedStyle(element).paddingBottom") == "0px"
    assert dialog.locator(".sh-sheet-body").evaluate("element => element.scrollHeight > element.clientHeight")
    page.evaluate("""() => {
        document.querySelector('#sh-root').style.removeProperty('--safe-top');
        document.querySelector('#sh-root').style.removeProperty('--safe-bottom');
        delete visualViewport.offsetTop;
        delete visualViewport.height;
        visualViewport.dispatchEvent(new Event('resize'));
    }""")
    expect(backdrop).not_to_have_attribute("data-keyboard", "")
    dialog.get_by_text("Создать карточку человека").click()
    dialog.get_by_label("Имя или обращение").fill("Миша")
    dialog.get_by_role("button", name="Создать и выбрать").click()
    expect(dialog.get_by_label("Кто посоветовал")).to_have_value("Миша")
    dialog.get_by_label("Год").fill("1999")
    dialog.get_by_text("Жанры", exact=False).first.click()
    dialog.get_by_role("button", name="Фантастика", exact=True).click()
    dialog.get_by_label("Ссылка").fill("https://example.com/matrix")
    # The header action remains reachable while the form body scrolls.
    dialog.get_by_role("button", name="Добавить", exact=True).click()
    expect(dialog).to_have_count(0)
    page.get_by_label("Сортировка").select_option("recommended")
    expect(page.get_by_role("heading", name="Миша")).to_be_visible()
    page.get_by_label("Сортировка").select_option("release-new")
    expect(page.get_by_role("heading", name="1999")).to_be_visible()
    page.get_by_label("Сортировка").select_option("default")
    page.get_by_role("button", name="Добавить фильм").click()
    dialog.get_by_label("Кто посоветовал").select_option("Миша")
    dialog.get_by_role("button", name="Закрыть").click()
    card = page.get_by_role("listitem").filter(has_text="Матрица")
    expect(card.get_by_text("Фильм · 1999 · Фантастика")).to_be_visible()
    expect(card.locator(".sh-film-list-thumb")).to_be_visible()
    assert card.bounding_box()["height"] < 100
    expect(card.get_by_role("button", name="Матрица", exact=True)).to_be_visible()
    expect(card.get_by_role("button", name="На сегодня: Матрица")).to_have_count(0)
    if width == 390 and os.environ.get("FILMS_SCREENSHOT"):
        page.screenshot(path=os.environ["FILMS_SCREENSHOT"])
    card.get_by_role("button", name="Матрица", exact=True).click()
    choice = dialog.get_by_role("button", name="На сегодня: Матрица")
    choice.click()
    expect(dialog.get_by_text("Оба хотят посмотреть сегодня")).to_be_visible()
    expect(card.locator(".sh-film-list-row")).to_have_class("sh-film-list-row sh-film-list-match")
    choice.click()
    expect(card.locator(".sh-film-list-row")).to_have_class("sh-film-list-row")
    expect(dialog.get_by_text("Владимир", exact=True)).to_be_visible()
    expect(dialog.get_by_label("Кто посоветовал")).to_have_value("Миша")
    expect(dialog.get_by_role("link", name="Открыть ссылку")).to_have_attribute("href", "https://example.com/matrix")
    dialog.get_by_role("button", name="Название: Матрица").click()
    dialog.get_by_role("textbox", name="Название", exact=True).fill("Матрица — фильм")
    dialog.get_by_role("button", name="Сохранить").click()
    expect(dialog.get_by_role("heading", name="Матрица — фильм")).to_be_visible()
    dialog.get_by_role("button", name="Посмотрели").click()
    dialog.get_by_label("Оценка от 1 до 10").select_option("9")
    dialog.get_by_label("Заметка после просмотра").fill("Класс")
    dialog.get_by_role("button", name="Сохранить").click()
    expect(page.get_by_role("link", name="Посмотрели")).to_have_attribute("aria-current", "page")
    expect(dialog.get_by_text("9/10 · Класс")).to_be_visible()
    dialog.get_by_role("button", name="Закрыть").click()
    expect(card.get_by_role("img", name="Оценки: Володя 9 из 10, Алёна 8 из 10")).to_be_visible()
    expect(card.get_by_role("button", name="Изменить оценку и заметку")).to_have_count(0)
    card.get_by_role("button", name="Матрица — фильм. Оценки: Володя 9 из 10, Алёна 8 из 10", exact=True).click()
    dialog.get_by_role("button", name="Действия: Матрица — фильм").click()
    dialog.get_by_role("button", name="Изменить оценку и заметку").click()
    expect(dialog.get_by_label("Заметка после просмотра")).to_have_value("Класс")
    dialog.get_by_role("button", name="Закрыть").click()
    card.get_by_role("button", name="Матрица — фильм. Оценки: Володя 9 из 10, Алёна 8 из 10", exact=True).click()
    dialog.get_by_role("button", name="Действия: Матрица — фильм").click()
    dialog.get_by_role("button", name="В архив").click()
    page.get_by_role("link", name="Архив 1").click()
    expect(page.get_by_role("heading", name="Архив")).to_be_visible()
    expect(card).to_be_visible()
    page.get_by_role("button", name="Меню", exact=True).click()
    page.get_by_role("navigation", name="Навигация").get_by_role("button", name="Назад").click()
    expect(page.get_by_role("link", name="Посмотрели")).to_have_attribute("aria-current", "page")
    assert page.locator(".sh-main").evaluate("element => element.scrollWidth <= element.clientWidth")
    context.close()
    print(f"PASS: Films at {width}px")


if __name__ == "__main__":
    with ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory="site")) as server:
        threading.Thread(target=server.serve_forever, daemon=True).start()
        with sync_playwright() as playwright:
            for width in (320, 390):
                with playwright.chromium.launch(executable_path=os.environ.get("CHROME") or None) as browser:
                    check_mobile(browser, f"http://127.0.0.1:{server.server_port}/tilda-sim.html", width)
