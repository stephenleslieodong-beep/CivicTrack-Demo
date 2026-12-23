-- CivicTrack shared demo · run once in Supabase: SQL Editor → New query → paste → Run.
-- One table holds the demo store: one row per council per part of the store (reports, actions, visits…).
-- SAMPLE DATA ONLY: this demo database is outside Uganda. Real personal data stays on servers in Uganda.

create table if not exists public.ct_kv (
  council    text   not null check (council in ('mukono','nakaseke','mbale','mbalecity','bukedea','arua','aruacity','yumbe','kotido','moroto','kiruhura','hoima','hoimacity')),
  k          text   not null check (char_length(k) between 1 and 40),
  v          jsonb,
  rev        bigint not null default 0,        -- changes on every write; lets two devices avoid overwriting each other
  updated_by text   check (char_length(updated_by) <= 120),   -- the seat that last wrote, e.g. lc3:Kasawo
  updated_at timestamptz not null default now(),
  primary key (council, k),
  constraint ct_kv_size check (pg_column_size(v) < 2000000)   -- keeps any one part under about 2 MB
);

create or replace function public.ct_kv_touch() returns trigger language plpgsql as $$
begin new.updated_at := now(); return new; end $$;
drop trigger if exists ct_kv_touch on public.ct_kv;
create trigger ct_kv_touch before insert or update on public.ct_kv for each row execute function public.ct_kv_touch();

-- Access rules (Row Level Security). The demo has no real logins yet, so the public key may read, add and update,
-- but never delete. The full build replaces this with real accounts: each seat writes only its own records.
alter table public.ct_kv enable row level security;
drop policy if exists "demo read"   on public.ct_kv;
drop policy if exists "demo add"    on public.ct_kv;
drop policy if exists "demo update" on public.ct_kv;
create policy "demo read"   on public.ct_kv for select to anon, authenticated using (true);
create policy "demo add"    on public.ct_kv for insert to anon, authenticated with check (true);
create policy "demo update" on public.ct_kv for update to anon, authenticated using (true) with check (true);
grant select, insert, update on public.ct_kv to anon, authenticated;
revoke delete on public.ct_kv from anon, authenticated;
