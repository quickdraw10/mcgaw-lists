-- McGaw Lists — bin days (Rushcliffe, 77 Trent Boulevard)
-- • bin_schedule holds the council's next collection dates; the "bins" function refreshes it
--   from Find My Bin Day on the 1st of every month and tells Mike if anything changed.
-- • At 3pm the day before a collection, everyone gets a notification saying which bins go out.
-- Run once in Supabase → SQL editor (after deploying the "bins" function). Safe to run again.

create extension if not exists pg_cron;
create extension if not exists pg_net;

create table if not exists bin_schedule (
  bin        text primary key,         -- blue / grey / glass / garden (and _status for the last check)
  label      text not null,
  next_dates date[] not null default '{}',
  anchor     date not null,            -- a known collection date …
  every      int not null,             -- … and the days between collections, for dates past next_dates
  day        text,
  checked_at timestamptz not null default now()
);
alter table bin_schedule enable row level security;
drop policy if exists bin_schedule_read on bin_schedule;
create policy bin_schedule_read on bin_schedule for select using (me() is not null);

-- Starting point: what Find My Bin Day said on 16 Dec 2026
insert into bin_schedule (bin, label, next_dates, anchor, every, day) values
  ('blue',   'blue recycling bin',     '{2026-12-17,2026-12-31}', '2026-12-31', 14, 'Thursday'),
  ('grey',   'grey bin',               '{2026-12-24,2027-01-07}', '2027-01-07', 14, 'Thursday'),
  ('glass',  'glass bin (purple lid)', '{2026-12-24,2027-02-04}', '2027-02-04', 42, 'Thursday'),
  ('garden', 'green garden bin',       '{2027-01-14,2027-01-28}', '2027-01-28', 14, 'Thursday')
on conflict (bin) do nothing;

-- Which bins go out on a day: the council's listed dates, then the usual pattern after them
create or replace function bins_on(d date) returns text[]
language sql stable security definer set search_path = public as $$
  select coalesce(array_agg(label order by array_position(array['blue','grey','glass','garden'], bin)), '{}')
  from bin_schedule
  where bin <> '_status'
    and (d = any(next_dates)
         or (d > (select max(x) from unnest(next_dates) x) and d >= anchor and (d - anchor) % every = 0))
$$;

create table if not exists bin_reminded (
  day     date primary key,
  sent_at timestamptz not null default now()
);
alter table bin_reminded enable row level security;

create or replace function bin_reminders() returns int
language plpgsql security definer set search_path = public as $$
declare
  local timestamp := now() at time zone 'Europe/London';
  tmr date := local::date + 1;
  bins text[] := bins_on(tmr);
  body text; n int;
begin
  if extract(hour from local) < 15 then return 0; end if;          -- 3pm UK time, summer or winter
  if coalesce(array_length(bins, 1), 0) = 0 then return 0; end if;
  if exists (select 1 from bin_reminded where day = tmr) then return 0; end if;
  insert into bin_reminded(day) values (tmr);
  body := '🗑️ Bins out tonight: the ' ||
          case when array_length(bins, 1) = 1 then bins[1]
               else array_to_string(bins[1:array_length(bins, 1) - 1], ', ') || ' and ' || bins[array_length(bins, 1)] end ||
          ' — collected tomorrow, ' || trim(to_char(tmr, 'Day')) || ' ' || to_char(tmr, 'FMDD Mon');
  insert into notifications(member, actor, kind, list_id, item_id, body)
  select id, null, 'bins', null, null, body from members;
  get diagnostics n = row_count;
  return n;
end $$;

-- 14:00 and 15:00 UTC: one of them is 3pm in the UK whether it's GMT or BST
select cron.unschedule('bin-reminders') where exists (select 1 from cron.job where jobname = 'bin-reminders');
select cron.schedule('bin-reminders', '0 14,15 * * *', 'select bin_reminders()');

-- 1st of every month, 9am: check Rushcliffe's Find My Bin Day for changes
select cron.unschedule('bin-check') where exists (select 1 from cron.job where jobname = 'bin-check');
select cron.schedule('bin-check', '0 9 1 * *',
  $$select net.http_post(url := 'https://rnbmjcnihhfphfdseoyd.supabase.co/functions/v1/bins', body := '{}'::jsonb)$$);

-- And check once now, so you can see it working (look in bin_schedule for a _status row)
select net.http_post(url := 'https://rnbmjcnihhfphfdseoyd.supabase.co/functions/v1/bins?force=1', body := '{}'::jsonb);
