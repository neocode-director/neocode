# NeoCode Studio — Telegram-бот

Cloudflare Worker `neocodebot` → https://neocodebot.director-neocode.workers.dev · Telegram: @neocode26_bot

## Що вміє

**Для клієнтів** (українська / English):
- меню: Послуги · Ціни · Як ми працюємо · Питання · Відкрити сайт · Змінити мову
- заявка в 4 кроки: послуга → бюджет → опис → контакт → підтвердження
- повідомлення клієнту, коли його заявку взяли в роботу

**Для команди** (група заявок):
- сповіщення про кожну нову заявку — і з сайту, і з бота
- кнопки статусу: В роботу · Виконано · Відхилити · Нова
- `/orders` — нові заявки, `/inwork` — заявки в роботі
- `/setup <код>` — зробити групу групою заявок (код — секрет `SETUP_CODE`)

## Як це працює

- Дані — у Supabase (`public.orders`, `private.bot_sessions`, `private.config`).
- Бот звертається до бази через функції `bot_*`, кожна перевіряє спільний секрет `BOT_SECRET`.
- Нова заявка → тригер `orders_notify` → `POST /notify` у Worker → повідомлення в групу.
- Telegram → `POST /tg` (перевірка заголовка `X-Telegram-Bot-Api-Secret-Token`).
- `GET /init?k=INIT_KEY` — реєструє вебхук, команди та опис бота.

## Секрети Worker'а (НЕ в коді)

| Назва | Що це |
|---|---|
| `BOT_TOKEN` | токен від @BotFather — додає власник у Cloudflare |
| `BOT_SECRET` | спільний секрет із Supabase |
| `TG_WH` | секрет вебхука Telegram |
| `INIT_KEY` | ключ для `/init` |
| `SETUP_CODE` | код для `/setup` у групі |

Змінні: `SB_URL`, `SB_KEY` (publishable), `SITE_URL`.
