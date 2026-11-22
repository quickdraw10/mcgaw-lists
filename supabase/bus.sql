-- ============================================================
--  McGaw Lists — bus departure board
--  Paste into Supabase → SQL Editor → Run (once). Safe to run again.
-- ============================================================
-- Keeps a day's copy of the Green 11 timetable so it isn't downloaded on every refresh.
create table if not exists bus_cache (
  key        text primary key,
  data       jsonb not null,
  updated_at timestamptz not null default now()
);
alter table bus_cache enable row level security;
-- No policies: only the bus function (server side) reads and writes it.
