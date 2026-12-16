// NeoCode Studio — Telegram-бот (Cloudflare Worker)
// Секрети (Cloudflare → Worker neocode-bot → Settings → Variables and Secrets):
//   BOT_TOKEN   — токен від @BotFather (вставляє власник)
//   BOT_SECRET  — спільний секрет із Supabase (private.config.bot_secret)
//   TG_WH       — секрет вебхука Telegram
//   INIT_KEY    — ключ для /init (реєстрація вебхука)
//   SETUP_CODE  — код для команди /setup у групі заявок
// Змінні: SB_URL, SB_KEY (publishable), SITE_URL

const T = {
  uk: {
    hello: n => `Привіт${n ? ', ' + n : ''}! 👋\n\nЦе <b>NeoCode Studio</b> — робимо сайти та Telegram-боти під ключ, які приносять замовлення.\n\nОберіть, що вас цікавить:`,
    menu: 'Головне меню:',
    b_services: '🧩 Послуги', b_prices: '💰 Ціни', b_steps: '🚀 Як ми працюємо', b_faq: '❓ Питання',
    b_order: '📝 Залишити заявку', b_site: '🌐 Відкрити сайт', b_lang: '🌍 English', b_back: '⬅️ Меню',
    services: '<b>Що ми робимо</b>\n\n🖥 <b>Лендінг</b> — яскрава сторінка з анімаціями, що перетворює відвідувачів на заявки.\n\n🛒 <b>Інтернет-магазин</b> — каталог, кошик та онлайн-оплата.\n\n🤖 <b>Telegram-бот</b> — приймає замовлення, відповідає на питання, нагадує клієнтам.\n\n⚡ <b>Сайт + бот</b> — заявки з сайту одразу падають у бот і таблицю.',
    prices: '<b>Ціни</b>\n\n• <b>Старт</b> — від 250 ₴\nЛендінг або простий бот, адаптив, форма заявок\n\n• <b>Бізнес</b> — від 750 ₴ ⭐\nСайт з анімаціями + бот з каталогом, онлайн-оплата, сповіщення\n\n• <b>Магазин</b> — від 1 000 ₴\nІнтернет-магазин, бот-магазин, адмін-панель\n\nТочну вартість порахуємо за 1 день — залиште заявку.',
    steps: '<b>Як ми працюємо</b>\n\n1️⃣ <b>Заявка</b> — розповідаєте про задачу, ми даємо ціну\n2️⃣ <b>Дизайн</b> — показуємо макет ще до розробки\n3️⃣ <b>Розробка</b> — програмуємо, підключаємо оплату, тестуємо\n4️⃣ <b>Запуск</b> — публікуємо, навчаємо, підтримуємо',
    faq: '<b>Часті питання</b>\n\n<b>Скільки часу займає розробка?</b>\nЛендінг або бот — від 5 днів, сайт з ботом — 2–3 тижні, магазин — від 3 тижнів.\n\n<b>Треба розумітися в програмуванні?</b>\nНі, ми все налаштуємо і покажемо.\n\n<b>Як оплата?</b>\nЗазвичай 50% на старті і 50% після запуску.\n\n<b>Сайт працюватиме на телефоні?</b>\nТак, кожен сайт адаптивний.',
    q_service: '📝 <b>Заявка · крок 1 з 4</b>\n\nЩо вам потрібно?',
    services_list: ['Лендінг', 'Інтернет-магазин', 'Telegram-бот', 'Сайт + бот', 'Інше'],
    q_budget: '📝 <b>Крок 2 з 4</b>\n\nЯкий бюджет?',
    budgets: ['До 500 ₴', '500 – 1 000 ₴', '1 000 – 3 000 ₴', 'Понад 3 000 ₴', 'Ще не знаю'],
    q_message: '📝 <b>Крок 3 з 4</b>\n\nКоротко опишіть задачу одним повідомленням.\n<i>Наприклад: магазин квітів, потрібен сайт з каталогом і бот для замовлень</i>',
    b_skip: 'Пропустити ➡️',
    q_contact: '📝 <b>Крок 4 з 4</b>\n\nЯк з вами зв’язатися? Натисніть кнопку або напишіть телефон чи @нік.',
    b_use_tg: n => `✅ Пишіть мені сюди (@${n})`, b_share_phone: '📱 Поділитися номером',
    confirm: o => `<b>Перевірте заявку</b>\n\n🧩 ${esc(o.service)}\n💰 ${esc(o.budget)}\n📝 ${esc(o.message || '—')}\n📞 ${esc(o.contact)}`,
    b_send: '🚀 Надіслати', b_cancel: '✖️ Скасувати',
    sent: id => `✅ <b>Заявку №${id} надіслано!</b>\n\nМи зв’яжемося з вами найближчим часом. Дякуємо, що обрали NeoCode 🧡`,
    cancelled: 'Заявку скасовано.', error: 'Сталася помилка 😔 Спробуйте ще раз трохи згодом.',
    unknown: 'Скористайтеся меню нижче 👇', too_long: 'Задовге повідомлення, скоротіть, будь ласка.'
  },
  en: {
    hello: n => `Hi${n ? ', ' + n : ''}! 👋\n\nThis is <b>NeoCode Studio</b> — we build websites and Telegram bots that bring you orders.\n\nWhat are you interested in?`,
    menu: 'Main menu:',
    b_services: '🧩 Services', b_prices: '💰 Prices', b_steps: '🚀 How we work', b_faq: '❓ FAQ',
    b_order: '📝 Request a quote', b_site: '🌐 Open website', b_lang: '🌍 Українська', b_back: '⬅️ Menu',
    services: '<b>What we do</b>\n\n🖥 <b>Landing page</b> — a bright animated page that turns visitors into leads.\n\n🛒 <b>Online store</b> — catalog, cart and online payments.\n\n🤖 <b>Telegram bot</b> — takes orders, answers questions, reminds customers.\n\n⚡ <b>Website + bot</b> — website leads go straight to the bot and a spreadsheet.',
    prices: '<b>Prices</b>\n\n• <b>Start</b> — from 250 ₴\nLanding page or simple bot, mobile-ready, lead form\n\n• <b>Business</b> — from 750 ₴ ⭐\nAnimated website + catalog bot, online payments, notifications\n\n• <b>Store</b> — from 1 000 ₴\nOnline store, store bot, admin panel\n\nWe’ll give an exact quote within 1 day — just send a request.',
    steps: '<b>How we work</b>\n\n1️⃣ <b>Request</b> — tell us the task, we give a price\n2️⃣ <b>Design</b> — you see the mockup before development\n3️⃣ <b>Development</b> — coding, payments, testing\n4️⃣ <b>Launch</b> — we publish, train you and support you',
    faq: '<b>FAQ</b>\n\n<b>How long does it take?</b>\nLanding or bot — from 5 days, website + bot — 2–3 weeks, store — from 3 weeks.\n\n<b>Do I need coding skills?</b>\nNo, we set everything up and show you how it works.\n\n<b>How do I pay?</b>\nUsually 50% upfront and 50% after launch.\n\n<b>Will it work on phones?</b>\nYes, every site is mobile-friendly.',
    q_service: '📝 <b>Request · step 1 of 4</b>\n\nWhat do you need?',
    services_list: ['Landing page', 'Online store', 'Telegram bot', 'Website + bot', 'Other'],
    q_budget: '📝 <b>Step 2 of 4</b>\n\nWhat is your budget?',
    budgets: ['Under 500 ₴', '500 – 1 000 ₴', '1 000 – 3 000 ₴', 'Over 3 000 ₴', 'Not sure yet'],
    q_message: '📝 <b>Step 3 of 4</b>\n\nBriefly describe the task in one message.\n<i>E.g.: flower shop, need a catalog website and an ordering bot</i>',
    b_skip: 'Skip ➡️',
    q_contact: '📝 <b>Step 4 of 4</b>\n\nHow can we reach you? Tap a button or type a phone number or @username.',
    b_use_tg: n => `✅ Message me here (@${n})`, b_share_phone: '📱 Share my number',
    confirm: o => `<b>Check your request</b>\n\n🧩 ${esc(o.service)}\n💰 ${esc(o.budget)}\n📝 ${esc(o.message || '—')}\n📞 ${esc(o.contact)}`,
    b_send: '🚀 Send', b_cancel: '✖️ Cancel',
    sent: id => `✅ <b>Request #${id} sent!</b>\n\nWe’ll get back to you shortly. Thank you for choosing NeoCode 🧡`,
    cancelled: 'Request cancelled.', error: 'Something went wrong 😔 Please try again a bit later.',
    unknown: 'Please use the menu below 👇', too_long: 'Message is too long, please shorten it.'
  }
};
const STATUS = { new: '🆕 Нова', in_progress: '🔧 В роботі', done: '✅ Виконана', rejected: '✖️ Відхилена' };

function esc(s) { return String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]); }

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    try {
      if (req.method === 'POST' && url.pathname === '/tg') {
        if (req.headers.get('x-telegram-bot-api-secret-token') !== env.TG_WH) return new Response('forbidden', { status: 403 });
        const upd = await req.json();
        ctx.waitUntil(handleUpdate(upd, env).catch(e => console.error('update', e)));
        return new Response('ok');
      }
      if (req.method === 'POST' && url.pathname === '/notify') {
        if (req.headers.get('x-bot-secret') !== env.BOT_SECRET) return new Response('forbidden', { status: 403 });
        const { id } = await req.json();
        ctx.waitUntil(notifyAdmins(env, id).catch(e => console.error('notify', e)));
        return new Response('ok');
      }
      if (url.pathname === '/init') {
        if (url.searchParams.get('k') !== env.INIT_KEY) return new Response('forbidden', { status: 403 });
        if (!env.BOT_TOKEN) return json({ ok: false, error: 'BOT_TOKEN is not set yet' });
        const wh = await tg(env, 'setWebhook', { url: `${url.origin}/tg`, secret_token: env.TG_WH, allowed_updates: ['message', 'callback_query'], drop_pending_updates: true });
        const cmds = await tg(env, 'setMyCommands', { commands: [{ command: 'start', description: 'Головне меню / Main menu' }, { command: 'order', description: 'Залишити заявку / Request a quote' }] });
        await tg(env, 'setMyCommands', { language_code: 'en', commands: [{ command: 'start', description: 'Main menu' }, { command: 'order', description: 'Request a quote' }] });
        await tg(env, 'setMyDescription', { description: 'NeoCode Studio — сайти та Telegram-боти під ключ. Ціни, етапи роботи та заявка за 1 хвилину.' });
        await tg(env, 'setMyShortDescription', { short_description: 'Сайти та Telegram-боти під ключ 🚀' });
        const me = await tg(env, 'getMe', {});
        return json({ webhook: wh, commands: cmds, bot: me.result?.username });
      }
      if (url.pathname === '/') return new Response('NeoCode Studio bot is running');
      return new Response('not found', { status: 404 });
    } catch (e) {
      console.error(e);
      return new Response('error', { status: 500 });
    }
  }
};

function json(o) { return new Response(JSON.stringify(o, null, 2), { headers: { 'content-type': 'application/json' } }); }

async function tg(env, method, body) {
  const r = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/${method}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
  const j = await r.json();
  if (!j.ok) console.error('tg', method, j.description);
  return j;
}

async function rpc(env, fn, args) {
  const r = await fetch(`${env.SB_URL}/rest/v1/rpc/${fn}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', apikey: env.SB_KEY, authorization: `Bearer ${env.SB_KEY}` },
    body: JSON.stringify({ p_secret: env.BOT_SECRET, ...args })
  });
  if (!r.ok) throw new Error(`rpc ${fn} ${r.status} ${await r.text()}`);
  const t = await r.text();
  return t ? JSON.parse(t) : null;
}

const getSession = (env, chat) => rpc(env, 'bot_get_session', { p_chat: chat });
const setSession = (env, chat, lang, state) => rpc(env, 'bot_set_session', { p_chat: chat, p_lang: lang, p_state: state });

function menuKb(t, env) {
  return { inline_keyboard: [
    [{ text: t.b_services, callback_data: 'm:services' }, { text: t.b_prices, callback_data: 'm:prices' }],
    [{ text: t.b_steps, callback_data: 'm:steps' }, { text: t.b_faq, callback_data: 'm:faq' }],
    [{ text: t.b_order, callback_data: 'o:start' }],
    [{ text: t.b_site, url: env.SITE_URL }, { text: t.b_lang, callback_data: 'lang:toggle' }]
  ] };
}
const backKb = t => ({ inline_keyboard: [[{ text: t.b_order, callback_data: 'o:start' }], [{ text: t.b_back, callback_data: 'm:menu' }]] });

async function handleUpdate(upd, env) {
  if (upd.callback_query) return handleCallback(upd.callback_query, env);
  const m = upd.message;
  if (!m || !m.chat) return;
  const chat = m.chat.id;
  const text = (m.text || '').trim();

  // Група заявок: лише службові команди
  if (m.chat.type !== 'private') {
    const [cmd, arg] = text.split(/\s+/);
    const c = (cmd || '').split('@')[0];
    if (c === '/setup') {
      if (arg === env.SETUP_CODE) {
        await rpc(env, 'bot_set_config', { p_key: 'admin_chat_id', p_value: String(chat) });
        await tg(env, 'sendMessage', { chat_id: chat, text: '✅ Готово! Сюди надходитимуть усі нові заявки NeoCode.\n\nКоманди:\n/orders — нові заявки\n/inwork — заявки в роботі' });
      } else {
        await tg(env, 'sendMessage', { chat_id: chat, text: '❌ Невірний код.' });
      }
    } else if (c === '/orders' || c === '/inwork') {
      if (String(chat) !== String(await rpc(env, 'bot_get_config', { p_key: 'admin_chat_id' }))) return;
      const list = await rpc(env, 'bot_list_orders', { p_status: c === '/orders' ? 'new' : 'in_progress' });
      if (!list.length) return tg(env, 'sendMessage', { chat_id: chat, text: c === '/orders' ? 'Нових заявок немає 👌' : 'Заявок у роботі немає.' });
      for (const o of list.slice().reverse()) await tg(env, 'sendMessage', { chat_id: chat, text: orderCard(o), parse_mode: 'HTML', reply_markup: statusKb(o) });
    }
    return;
  }

  const s = await getSession(env, chat);
  let lang = s.lang || ((m.from?.language_code || '').startsWith('en') ? 'en' : 'uk');
  const t = T[lang];
  const st = s.state || {};

  if (text === '/start' || text === '/menu') {
    await setSession(env, chat, lang, {});
    return tg(env, 'sendMessage', { chat_id: chat, text: t.hello(esc(m.from?.first_name)), parse_mode: 'HTML', reply_markup: menuKb(t, env) });
  }
  if (text === '/order') return startOrder(env, chat, lang);

  // Кроки заявки, що чекають на текст
  if (st.step === 'message' && text) {
    if (text.length > 2000) return tg(env, 'sendMessage', { chat_id: chat, text: t.too_long });
    st.message = text; return askContact(env, chat, lang, st, m.from);
  }
  if (st.step === 'contact' && (text || m.contact)) {
    st.contact = m.contact ? '+' + String(m.contact.phone_number).replace(/^\+/, '') : text.slice(0, 100);
    return askConfirm(env, chat, lang, st, m.from);
  }
  return tg(env, 'sendMessage', { chat_id: chat, text: t.unknown, reply_markup: menuKb(t, env) });
}

async function startOrder(env, chat, lang, editMsg) {
  const t = T[lang];
  await setSession(env, chat, lang, { step: 'service' });
  const kb = { inline_keyboard: t.services_list.map((x, i) => [{ text: x, callback_data: `o:s:${i}` }]).concat([[{ text: t.b_cancel, callback_data: 'o:cancel' }]]) };
  return send(env, chat, t.q_service, kb, editMsg);
}

async function askContact(env, chat, lang, st, from) {
  const t = T[lang];
  st.step = 'contact';
  await setSession(env, chat, lang, st);
  const rows = [];
  if (from?.username) rows.push([{ text: t.b_use_tg(from.username) }]);
  rows.push([{ text: t.b_share_phone, request_contact: true }]);
  return tg(env, 'sendMessage', { chat_id: chat, text: t.q_contact, parse_mode: 'HTML', reply_markup: { keyboard: rows, resize_keyboard: true, one_time_keyboard: true } });
}

async function askConfirm(env, chat, lang, st, from) {
  const t = T[lang];
  if (from?.username && st.contact && st.contact.includes('@' + from.username) && st.contact.length > from.username.length + 2) st.contact = '@' + from.username;
  st.step = 'confirm';
  st.name = [from?.first_name, from?.last_name].filter(Boolean).join(' ').slice(0, 100) || 'Telegram';
  st.username = from?.username || null;
  await setSession(env, chat, lang, st);
  await tg(env, 'sendMessage', { chat_id: chat, text: '👌', reply_markup: { remove_keyboard: true } });
  return tg(env, 'sendMessage', { chat_id: chat, text: t.confirm(st), parse_mode: 'HTML', reply_markup: { inline_keyboard: [[{ text: t.b_send, callback_data: 'o:send' }], [{ text: t.b_cancel, callback_data: 'o:cancel' }]] } });
}

function send(env, chat, text, kb, msg) {
  if (msg) return tg(env, 'editMessageText', { chat_id: chat, message_id: msg.message_id, text, parse_mode: 'HTML', reply_markup: kb, disable_web_page_preview: true });
  return tg(env, 'sendMessage', { chat_id: chat, text, parse_mode: 'HTML', reply_markup: kb, disable_web_page_preview: true });
}

async function handleCallback(q, env) {
  const data = q.data || '';
  const msg = q.message;
  const chat = msg?.chat?.id;
  await tg(env, 'answerCallbackQuery', { callback_query_id: q.id });
  if (!chat) return;

  // Статус заявки (лише в групі заявок)
  if (data.startsWith('st:')) {
    if (String(chat) !== String(await rpc(env, 'bot_get_config', { p_key: 'admin_chat_id' }))) return;
    const [, id, status] = data.split(':');
    if (!STATUS[status]) return;
    const o = await rpc(env, 'bot_set_status', { p_id: Number(id), p_status: status });
    if (!o) return;
    const who = q.from?.username ? '@' + q.from.username : (q.from?.first_name || '');
    await tg(env, 'editMessageText', { chat_id: chat, message_id: msg.message_id, text: orderCard(o) + `\n\n<i>Змінив(ла): ${esc(who)}</i>`, parse_mode: 'HTML', reply_markup: statusKb(o) });
    if (status === 'in_progress' && o.tg_chat_id) {
      const t = o.lang === 'en' ? 'We’ve started working on your request #' + o.id + ' 🚀 We’ll message you soon.' : 'Ми взяли вашу заявку №' + o.id + ' в роботу 🚀 Скоро напишемо вам.';
      await tg(env, 'sendMessage', { chat_id: o.tg_chat_id, text: t });
    }
    return;
  }

  const s = await getSession(env, chat);
  let lang = s.lang || 'uk';
  let st = s.state || {};

  if (data === 'lang:toggle') {
    lang = lang === 'uk' ? 'en' : 'uk';
    await setSession(env, chat, lang, {});
    return send(env, chat, T[lang].hello(esc(q.from?.first_name)), menuKb(T[lang], env), msg);
  }
  const t = T[lang];
  if (data.startsWith('m:')) {
    const k = data.slice(2);
    if (k === 'menu') { await setSession(env, chat, lang, {}); return send(env, chat, t.menu, menuKb(t, env), msg); }
    if (t[k]) return send(env, chat, t[k], backKb(t), msg);
    return;
  }
  if (data === 'o:start') return startOrder(env, chat, lang, msg);
  if (data === 'o:cancel') { await setSession(env, chat, lang, {}); return send(env, chat, t.cancelled + '\n\n' + t.menu, menuKb(t, env), msg); }
  if (data.startsWith('o:s:') && st.step === 'service') {
    st.service = t.services_list[Number(data.slice(4))] || t.services_list[4];
    st.step = 'budget';
    await setSession(env, chat, lang, st);
    const kb = { inline_keyboard: t.budgets.map((x, i) => [{ text: x, callback_data: `o:b:${i}` }]).concat([[{ text: t.b_cancel, callback_data: 'o:cancel' }]]) };
    return send(env, chat, t.q_budget, kb, msg);
  }
  if (data.startsWith('o:b:') && st.step === 'budget') {
    st.budget = t.budgets[Number(data.slice(4))] || t.budgets[4];
    st.step = 'message';
    await setSession(env, chat, lang, st);
    return send(env, chat, t.q_message, { inline_keyboard: [[{ text: t.b_skip, callback_data: 'o:skip' }], [{ text: t.b_cancel, callback_data: 'o:cancel' }]] }, msg);
  }
  if (data === 'o:skip' && st.step === 'message') {
    st.message = '';
    await tg(env, 'editMessageReplyMarkup', { chat_id: chat, message_id: msg.message_id, reply_markup: { inline_keyboard: [] } });
    return askContact(env, chat, lang, st, q.from);
  }
  if (data === 'o:send' && st.step === 'confirm') {
    try {
      const id = await rpc(env, 'bot_create_order', {
        p_name: st.name, p_contact: st.contact, p_services: [st.service], p_budget: st.budget,
        p_message: st.message || null, p_lang: lang, p_chat: chat, p_username: st.username
      });
      await setSession(env, chat, lang, {});
      await send(env, chat, t.sent(id), { inline_keyboard: [[{ text: t.b_back, callback_data: 'm:menu' }]] }, msg);
    } catch (e) {
      console.error(e);
      await send(env, chat, t.error, menuKb(t, env), msg);
    }
  }
}

function orderCard(o) {
  const src = o.source === 'telegram' ? '🤖 Telegram-бот' : '🌐 Сайт';
  const user = o.tg_username ? ` (@${esc(o.tg_username)})` : '';
  const dt = new Date(o.created_at).toLocaleString('uk-UA', { timeZone: 'Europe/Kyiv', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
  return `<b>Заявка №${o.id}</b> · ${STATUS[o.status] || esc(o.status)}\n` +
    `${src} · ${dt}${o.lang === 'en' ? ' · 🇬🇧' : ''}\n\n` +
    `👤 ${esc(o.name)}${user}\n📞 ${esc(o.contact)}\n` +
    `🧩 ${esc((o.services || []).join(', ') || '—')}\n💰 ${esc(o.budget || '—')}\n` +
    `📝 ${esc(o.message || '—')}`;
}

function statusKb(o) {
  const b = (s, label) => ({ text: (o.status === s ? '• ' : '') + label, callback_data: `st:${o.id}:${s}` });
  return { inline_keyboard: [[b('in_progress', '🔧 В роботу'), b('done', '✅ Виконано')], [b('rejected', '✖️ Відхилити'), b('new', '🆕 Нова')]] };
}

async function notifyAdmins(env, id) {
  const admin = await rpc(env, 'bot_get_config', { p_key: 'admin_chat_id' });
  if (!admin || !env.BOT_TOKEN) return;
  const o = await rpc(env, 'bot_get_order', { p_id: Number(id) });
  if (!o) return;
  await tg(env, 'sendMessage', { chat_id: admin, text: '🔔 ' + orderCard(o), parse_mode: 'HTML', reply_markup: statusKb(o) });
}
