-- McGaw Lists — bring finished repeating tasks back (December 2026). Optional: the app does this itself whenever
-- someone opens it; this makes it happen on time even if nobody does (so Alexa and reminders see it too).
-- Run once in Supabase → SQL editor. Needs pg_cron (Database → Extensions), as for watchlist reminders.
create extension if not exists pg_cron;

create or replace function roll_repeats() returns int
language plpgsql security definer set search_path = public as $$
declare n int;
begin
  with back as (
    update items i set
      done = false, done_by = null, done_at = null,
      status = case when l.type = 'work' then 'todo' else i.status end,
      due = case when i.due is not null then (i.data->>'next')::date else null end,
      data = (i.data - 'next') || '{"doneBy":{}}'::jsonb
    from lists l
    where l.id = i.list_id and i.done
      and coalesce(i.data->>'repeat', '') <> '' and coalesce(i.data->>'next', '') ~ '^\d{4}-\d\d-\d\d$'
      and (now() at time zone 'Europe/London')::date >= (i.data->>'next')::date - case when i.data->>'repeat' = 'day' then 0 else 1 end
    returning i.id
  ), subs as (
    update items c set done = false, done_by = null, done_at = null
    where c.parent_id in (select id from back) and c.done
    returning c.id
  )
  select count(*) into n from back;
  return n;
end $$;

select cron.unschedule('roll-repeats') where exists (select 1 from cron.job where jobname = 'roll-repeats');
select cron.schedule('roll-repeats', '3 * * * *', 'select roll_repeats()');
