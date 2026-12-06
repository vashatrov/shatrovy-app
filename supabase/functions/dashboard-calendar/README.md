# Основной Google Календарь

Для одного владельца используется отдельный проект **Personal mode** в Google Auth Platform. Только создатель проекта может дать OAuth-разрешение. Этот режим обходится без семидневного срока действия тестового токена. Google всё равно может отозвать токен, например после отзыва доступа владельцем или шести месяцев без использования.

1. В [Personal mode onboarding](https://console.cloud.google.com/auth/overview/personal) создать OAuth-клиент типа **Desktop app** под аккаунтом владельца основного календаря. Для этого же проекта включить **Google Calendar API**.
2. Скачать JSON клиента на свой Mac вне репозитория и выполнить `python3 scripts/authorize-dashboard-calendar.py /путь/к/client.json`. Скрипт открывает OAuth в браузере с PKCE и локальным обратным вызовом. Он просит только `calendar.events.owned.readonly` и записывает три секрета в локальный файл с правами 0600. Ни токен, ни секрет не печатаются.
3. Перенести секреты непосредственно в Supabase через **Edge Functions → Secrets** или через авторизованный CLI `supabase secrets set --project-ref <ref> --env-file ~/.config/shatrovy/calendar.secrets.env`. В репозиторий и чат секреты не передаются.
4. После согласования развернуть `dashboard-calendar` с проверкой JWT. Проверить чтение под владельцем и отказ второму аккаунту перед завершением выпуска.

Запрашиваются только поля карточки из `primary`. Интервал соответствует двум дням дашборда с границей в 07:00 по Москве. Повторения раскрываются Google, даты событий на весь день остаются календарными датами. Результат кэшируется на минуту в памяти экземпляра и выдаётся только после повторной проверки владельца.

Контрактные тесты: `node --test supabase/tests/dashboard_calendar.test.mjs`.

Документация: [Personal mode](https://support.google.com/cloud/answer/15544987), [OAuth для Desktop app](https://developers.google.com/identity/protocols/oauth2/native-app), [обновление OAuth-доступа](https://developers.google.com/identity/protocols/oauth2#expiration), [Calendar Events: list](https://developers.google.com/workspace/calendar/api/v3/reference/events/list).
