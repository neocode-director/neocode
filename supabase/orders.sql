-- Таблиця заявок з сайту NeoCode
create table if not exists public.orders (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(name) between 1 and 100),
  contact     text not null check (char_length(contact) between 2 and 100),
  services    text[] not null default '{}',
  budget      text check (char_length(budget) <= 50),
  message     text check (char_length(message) <= 2000),
  status      text not null default 'new' check (status in ('new','in_progress','done','rejected'))
);

-- Захист: відвідувачі сайту можуть лише ДОДАВАТИ заявки, але не бачити чужі
alter table public.orders enable row level security;

drop policy if exists "site can insert orders" on public.orders;
create policy "site can insert orders"
  on public.orders for insert
  to anon
  with check (status = 'new');
