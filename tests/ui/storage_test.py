"""Storage workflow through the built app with a simulated family API."""
import os
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlparse
from uuid import uuid4

from playwright.sync_api import expect, sync_playwright

from films_test import PERSON, mock_database


def check_storage(browser, url, width):
    context = browser.new_context(viewport={"width": width, "height": 740}, is_mobile=True, has_touch=True)
    page = context.new_page()
    mock_database(page)
    tables = {
        "storage_place_types": [{"id": "type", "name": "Шкаф"}],
        "storage_rooms": [],
        "storage_places": [{"id": "closet", "name": "Шкаф", "type_id": "type", "version": 1, "archived_at": None}],
        "storage_items": [],
    }

    def respond(route):
        request = route.request
        address = urlparse(request.url)
        rows = tables[address.path.rsplit("/", 1)[-1]]
        body = request.post_data_json if request.method in ("POST", "PATCH") else {}
        if request.method == "POST":
            row = {
                "id": str(uuid4()), "version": 1, "archived_at": None,
                "placed_on": "2026-12-05", "updated_by": PERSON, **body,
            }
            rows.append(row)
            result = row
        elif request.method in ("PATCH", "DELETE"):
            predicates = parse_qs(address.query)
            key = predicates["id"][0].removeprefix("eq.")
            row = next(item for item in rows if item["id"] == key)
            if request.method == "PATCH":
                row.update(body)
                row["version"] += 1
            else:
                rows.remove(row)
            result = row
        else:
            result = rows
        route.fulfill(json=result)

    page.route("**/rest/v1/storage_*", respond)
    page.goto(url + "#/s/storage")
    page.get_by_label("Email").fill("film@test.invalid")
    page.get_by_label("Пароль").fill("fixture")
    page.get_by_role("button", name="Войти").click()
    page.get_by_role("button", name="Добавить вещь").click()
    dialog = page.get_by_role("dialog")
    dialog.get_by_label("Название", exact=True).fill("Чемодан")
    dialog.get_by_label("Куда перенести: Перенос не запланирован").click()
    dialog.get_by_role("button", name="Шкаф", exact=True).click()
    dialog.get_by_role("button", name="Сохранить").click()
    page.get_by_role("button", name="Переносы").click()
    page.get_by_role("button", name="Чемодан").click()
    dialog.get_by_role("button", name="Чья вещь: Общая").click()
    dialog.get_by_role("button", name="Алёнина", exact=True).click()
    expect(dialog.get_by_role("button", name="Чья вещь: Алёнина")).to_be_visible()
    dialog.get_by_role("button", name="Отметить перенос").click()
    expect(dialog.get_by_role("button", name="Место хранения: Шкаф")).to_be_visible()
    dialog.get_by_role("button", name="В архив").click()
    page.get_by_role("link", name="Архив 1").click()
    expect(page.get_by_role("heading", name="Архив")).to_be_visible()
    page.get_by_role("button", name="Чемодан").click()
    dialog.get_by_role("button", name="Вернуть из архива").click()
    page.get_by_role("button", name="Меню", exact=True).click()
    page.get_by_role("navigation", name="Навигация").get_by_role("button", name="Назад").click()
    page.get_by_role("link", name="Места").click()
    place = page.get_by_role("button", name="Шкаф Шкаф Вещей: 1")
    place.click()
    expect(dialog.get_by_role("button", name="Чемодан")).to_be_visible()
    dialog.get_by_role("button", name="В архив").click()
    page.get_by_role("link", name="Архив 1").click()
    page.get_by_role("button", name="Шкаф Шкаф Вещей: 1").click()
    dialog.get_by_role("button", name="Удалить навсегда").click()
    expect(dialog.get_by_text("Вещи сохранятся", exact=False)).to_be_visible()
    dialog.get_by_role("button", name="Удалить навсегда").click()
    expect(page.get_by_text("Архив пуст")).to_be_visible()
    assert page.locator(".sh-main").evaluate("element => element.scrollWidth <= element.clientWidth")
    if width == 390 and os.environ.get("STORAGE_SCREENSHOT"):
        page.get_by_role("button", name="Меню", exact=True).click()
        page.get_by_role("navigation", name="Навигация").get_by_role("button", name="Назад").click()
        page.screenshot(path=os.environ["STORAGE_SCREENSHOT"])
    context.close()
    print(f"PASS: Storage at {width}px")


if __name__ == "__main__":
    with ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory="site")) as server:
        threading.Thread(target=server.serve_forever, daemon=True).start()
        with sync_playwright() as playwright:
            with playwright.chromium.launch(executable_path=os.environ.get("CHROME") or None) as browser:
                for width in (320, 390):
                    check_storage(browser, f"http://127.0.0.1:{server.server_port}/tilda-sim.html", width)
