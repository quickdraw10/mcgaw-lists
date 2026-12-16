-- McGaw Lists — bin day reminders (Rushcliffe, 77 Trent Boulevard: normally Thursdays)
-- At 6pm the evening before a collection, everyone gets a notification saying which bins go out.
-- Dates from Rushcliffe's Find My Bin Day, Dec 2026: blue and grey alternate fortnightly,
-- glass every six weeks with the grey bin, garden waste fortnightly from 14 Jan 2027.
-- Run once in Supabase → SQL editor. Safe to run again.

create extension if not exists pg_cron;

create table if not exists bin_reminded (
  day     date primary key,
  sent_at timestamptz not null default now()
);
alter table bin_reminded enable row level security;  -- no policies: only the database job uses it

create or replace function bins_on(d date) returns text[]
language sql immutable as $$
  select array_remove(array[
    case when d >= date '2026-12-17' and (d - date '2026-12-17') % 14 = 0 then 'blue recycling bin' end,
    case when d >= date '2026-12-24' and (d - date '2026-12-24') % 14 = 0 then 'grey bin' end,
    case when d >= date '2026-12-24' and (d - date '2026-12-24') % 42 = 0 then 'glass bin (purple lid)' end,
    case when d >= date '2027-01-14' and (d - date '2027-01-14') % 14 = 0 then 'green garden bin' end
  ], null)
$$;

create or replace function bin_reminders() returns int
language plpgsql security definer set search_path = public as $$
declare
  local timestamp := now() at time zone 'Europe/London';
  tmr date := local::date + 1;
  bins text[] := bins_on(tmr);
  body text; n int;
begin
  if extract(hour from local) < 18 then return 0; end if;          -- 6pm UK time, summer or winter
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

-- 17:00 and 18:00 UTC: one of them is 6pm in the UK whether it's GMT or BST
select cron.unschedule('bin-reminders') where exists (select 1 from cron.job where jobname = 'bin-reminders');
select cron.schedule('bin-reminders', '0 17,18 * * *', 'select bin_reminders()');
