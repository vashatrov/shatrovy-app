# Шатровы

Семейное приложение Владимира и Алёны. Только код: документы и данные хранятся в другом месте, секретов здесь нет. Публичный ключ Supabase допустим, он и так виден в браузере; доступ к данным закрывает RLS.

Страница: https://shatrovphoto.ru/shatrovy

## Как устроено

- `src/`: React + TypeScript, собирается Vite в один файл `docs/app.js` (стили встроены).
- `docs/`: готовая сборка, её отдаёт GitHub Pages (`https://vashatrov.github.io/shatrovy-app/`).
- `tilda-loader.html`: код блока T123 на странице Tilda. Он подключает `app.js` с GitHub Pages, поэтому для обновления приложения Tilda перепубликовывать не нужно.
- `supabase/migrations/`: миграции базы по порядку; `supabase/tests/`: проверки изоляции доступа (откатываются).
- `tests/ui/`: проверка интерфейса в браузере на странице с «враждебными» стилями в духе Tilda, Supabase подменяется.

## Команды

    npm ci
    npm run dev        # локально
    npm run build      # проверка типов и сборка в docs/

Проверка интерфейса (Supabase подменён): положить `docs/app.js` и `tests/ui/tilda-sim.html` в папку `site/`, из её родителя запустить

    CHROME=/usr/bin/google-chrome python3 tests/ui/ui_test.py
    CHROME=/usr/bin/google-chrome python3 tests/ui/products_test.py

Проверка доступа в базе: текст из `supabase/tests/*.sql` выполнить в SQL-консоли Supabase. Тест всегда откатывается, результат приходит строкой `RESULTS:` в тексте ошибки.

## Продукты

Каталог (`product_catalog`), активный список (`shopping_items`) и история (`purchase_history`). Клиент только читает таблицы, все изменения идут через процедуры базы (`shopping_add`, `shopping_update`, `shopping_remove`, `shopping_purchase`, `shopping_undo_purchase`, `catalog_save`, `catalog_set_archived`): они проверяют членство, версию записи и делают повтор запроса безопасным. Второй телефон получает изменения через Realtime и перечитывает данные.
