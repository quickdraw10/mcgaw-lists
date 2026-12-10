-- McGaw Lists — sleep log nudges (December 2026)
--  • At bedtime (21:30 unless changed in the Sleep log), a notification: tap it to start the sleep timer.
--  • When the timer starts, a notification that stays until you tap it: tap it when you wake up.
--  • If the timer's still running late morning, one more nudge.
-- Run once in Supabase → SQL editor. Safe to run again. Needs pg_cron (Database → Extensions).
create extension if not exists pg_cron;

create table if not exists sleep_nudged (
  list_id uuid not null,
  day     date not null,
  kind    text not null,
  primary key (list_id, day, kind)
);
alter table sleep_nudged enable row level security;  -- no policies: only the database uses it

-- "Tap when you wake up" as soon as the timer starts
create or replace function sleep_started() returns trigger
language plpgsql security definer set search_path = public as $$
declare l record;
begin
  select * into l from lists where id = new.list_id;
  if l.type <> 'sleep' or coalesce(l.settings->>'nudge', 'true') = 'false' then return new; end if;
  if (new.data ? 'start') and coalesce(new.data->>'end', '') = ''
     and (tg_op = 'INSERT' or coalesce(old.data->>'start', '') <> coalesce(new.data->>'start', '')) then
    insert into notifications (member, actor, kind, list_id, item_id, body, read)
    values (l.owner, null, 'sleep_stop', l.id, new.id,
            '😴 Asleep since ' || to_char((new.data->>'start')::timestamptz at time zone 'Europe/London', 'HH24:MI') || ' — tap here when you wake up', true);
  end if;
  return new;
end $$;
drop trigger if exists sleep_started on items;
create trigger sleep_started after insert or update of data on items for each row execute function sleep_started();

-- Bedtime and late-morning nudges, checked every 5 minutes
create or replace function sleep_nudges() returns int
language plpgsql security definer set search_path = public as $$
declare l record; n int := 0; now_l timestamp := now() at time zone 'Europe/London'; active record;
begin
  for l in select * from lists where type = 'sleep' and coalesce(settings->>'nudge', 'true') <> 'false' loop
    select * into active from items where list_id = l.id and data ? 'start' and coalesce(data->>'end', '') = '' order by data->>'start' desc limit 1;
    -- Bedtime: from the chosen time until midnight, once a night, if the timer isn't already running
    if active.id is null and now_l::time >= coalesce(nullif(l.settings->>'bedtime', ''), '21:30')::time
       and not exists (select 1 from sleep_nudged where list_id = l.id and day = now_l::date and kind = 'bed') then
      insert into sleep_nudged values (l.id, now_l::date, 'bed');
      insert into notifications (member, actor, kind, list_id, body, read)
      values (l.owner, null, 'sleep_start', l.id, '🌙 Going to sleep? Tap here to start your sleep timer', true);
      n := n + 1;
    end if;
    -- Still running at 10:30 after 9+ hours? One reminder
    if active.id is not null and now_l::time >= '10:30' and now_l::time < '14:00'
       and now() - (active.data->>'start')::timestamptz > interval '9 hours'
       and not exists (select 1 from sleep_nudged where list_id = l.id and day = now_l::date and kind = 'late') then
      insert into sleep_nudged values (l.id, now_l::date, 'late');
      insert into notifications (member, actor, kind, list_id, item_id, body, read)
      values (l.owner, null, 'sleep_stop', l.id, active.id, '☀️ Your sleep timer is still running — tap here to stop it', true);
      n := n + 1;
    end if;
  end loop;
  delete from sleep_nudged where day < current_date - 7;
  return n;
end $$;

select cron.unschedule('sleep-nudges') where exists (select 1 from cron.job where jobname = 'sleep-nudges');
select cron.schedule('sleep-nudges', '*/5 * * * *', 'select sleep_nudges()');
