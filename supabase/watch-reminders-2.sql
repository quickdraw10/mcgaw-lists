-- McGaw Lists — Watchlist "Remind me": 30 minutes before AND when it starts (December 2026)
-- Works on its own (no need to run watch-reminders.sql first). Run once in Supabase → SQL editor. Safe to run again.
-- Reminders are now off unless someone switches them on for a programme (or for everything in My reminders).

create extension if not exists pg_cron;

create table if not exists watch_reminded (
  item_id   uuid not null,
  member    text not null,
  starts_at timestamptz not null,
  stage     text not null default 'soon',
  primary key (item_id, member, starts_at, stage)
);
alter table watch_reminded enable row level security;  -- no policies: only the database job uses it

alter table watch_reminded add column if not exists stage text not null default 'soon';
alter table watch_reminded drop constraint if exists watch_reminded_pkey;
alter table watch_reminded add primary key (item_id, member, starts_at, stage);

create or replace function watch_reminders() returns int
language plpgsql security definer set search_path = public as $$
declare r record; n int := 0; chans text; st text;
begin
  for r in
    select i.id, i.list_id, i.text, i.data, w.member,
           ((i.due::text || ' ' || (i.data->>'time'))::timestamp at time zone 'Europe/London') as starts_at,
           coalesce(nullif(i.data->'remind'->>w.member, '')::int,
                    nullif(l.settings->'remind'->>w.member, '')::int, 0) as lead
      from items i
      join lists l on l.id = i.list_id
      cross join lateral unnest(i.assignees) as w(member)
     where l.type = 'watch' and not i.done
       and i.due between current_date - 1 and current_date + 2
       and coalesce(i.data->>'time', '') ~ '^\d\d:\d\d$'
  loop
    continue when r.lead <= 0;
    st := null;
    if now() >= r.starts_at - interval '1 minute' and now() < r.starts_at + interval '15 minutes' then st := 'now';
    elsif now() >= r.starts_at - interval '30 minutes' and now() < r.starts_at - interval '1 minute' then st := 'soon';
    end if;
    continue when st is null;
    continue when exists (select 1 from watch_reminded x where x.item_id = r.id and x.member = r.member and x.starts_at = r.starts_at and x.stage = st);
    select string_agg(e->>'name', ', ') into chans
      from jsonb_array_elements(coalesce(r.data->'where', '[]'::jsonb)) e
     where coalesce(e->>'how', '') not in ('rent', 'buy');
    insert into watch_reminded (item_id, member, starts_at, stage) values (r.id, r.member, r.starts_at, st);
    insert into notifications (member, actor, kind, list_id, item_id, body)
    values (r.member, null, 'reminder', r.list_id, r.id,
            case when st = 'now' then '▶️ Starting now: ' else '⏰ Starts at ' || to_char(r.starts_at at time zone 'Europe/London', 'HH24:MI') || ': ' end
            || left(r.text, 70) || coalesce(' — ' || chans, ''));
    n := n + 1;
  end loop;
  delete from watch_reminded where starts_at < now() - interval '3 days';
  return n;
end $$;

-- Check every 2 minutes so "starting now" is on time
select cron.unschedule('watch-reminders') where exists (select 1 from cron.job where jobname = 'watch-reminders');
select cron.schedule('watch-reminders', '*/2 * * * *', 'select watch_reminders()');
