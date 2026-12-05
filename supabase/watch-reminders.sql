-- McGaw Lists — Watchlist reminders (December 2026)
-- Sends each person a notification before things they're watching start (30 minutes by default; each person
-- chooses their own on the Watchlist, and can change it for a single programme).
-- Run once in Supabase → SQL editor. Safe to run again. Needs watch.sql first.

create extension if not exists pg_cron;

-- What's already been sent, so nobody gets the same reminder twice
create table if not exists watch_reminded (
  item_id   uuid not null,
  member    text not null,
  starts_at timestamptz not null,
  primary key (item_id, member, starts_at)
);
alter table watch_reminded enable row level security;  -- no policies: only the database job uses it

create or replace function watch_reminders() returns int
language plpgsql security definer set search_path = public as $$
declare r record; n int := 0; chans text;
begin
  for r in
    select i.id, i.list_id, i.text, i.data, w.member,
           ((i.due::text || ' ' || (i.data->>'time'))::timestamp at time zone 'Europe/London') as starts_at,
           coalesce(nullif(i.data->'remind'->>w.member, '')::int,
                    nullif(l.settings->'remind'->>w.member, '')::int, 30) as lead
      from items i
      join lists l on l.id = i.list_id
      cross join lateral unnest(case when cardinality(i.assignees) > 0 then i.assignees else array[i.created_by] end) as w(member)
     where l.type = 'watch' and not i.done
       and i.due between current_date - 1 and current_date + 8
       and coalesce(i.data->>'time', '') ~ '^\d\d:\d\d$'
  loop
    if r.lead > 0
       and now() >= r.starts_at - make_interval(mins => r.lead)
       and now() <  r.starts_at + interval '10 minutes'
       and not exists (select 1 from watch_reminded x where x.item_id = r.id and x.member = r.member and x.starts_at = r.starts_at)
    then
      select string_agg(e->>'name', ', ') into chans
        from jsonb_array_elements(coalesce(r.data->'where', '[]'::jsonb)) e
       where coalesce(e->>'how', '') not in ('rent', 'buy');
      insert into watch_reminded values (r.id, r.member, r.starts_at);
      insert into notifications (member, actor, kind, list_id, item_id, body)
      values (r.member, null, 'reminder', r.list_id, r.id,
              case when now() >= r.starts_at - interval '2 minutes' then 'Starting now: '
                   when r.starts_at::date > (now() at time zone 'Europe/London')::date
                     then 'Tomorrow ' || to_char(r.starts_at at time zone 'Europe/London', 'HH24:MI') || ': '
                   else 'Starts at ' || to_char(r.starts_at at time zone 'Europe/London', 'HH24:MI') || ': ' end
              || left(r.text, 70) || coalesce(' — ' || chans, ''));
      n := n + 1;
    end if;
  end loop;
  delete from watch_reminded where starts_at < now() - interval '3 days';
  return n;
end $$;

-- Check every 5 minutes
select cron.unschedule('watch-reminders') where exists (select 1 from cron.job where jobname = 'watch-reminders');
select cron.schedule('watch-reminders', '*/5 * * * *', 'select watch_reminders()');
