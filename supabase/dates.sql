-- McGaw Lists — Family dates (December 2026)
-- A shared list of dates; everyone ticked gets a nudge to put each date in their own diary.
-- Run once in Supabase → SQL editor. Safe to run again.

-- 1. Allow the new list type
alter table lists drop constraint if exists lists_type_check;
alter table lists add constraint lists_type_check
  check (type in ('shopping','todo','work','christmas','packing','meals','notice','watch','sleep','diary'));

-- 2. Each person's private key for their calendar links (subscribe in Outlook / iPhone Calendar)
create table if not exists cal_tokens (
  member     text primary key references members(id) on delete cascade,
  token      text not null unique,
  created_at timestamptz not null default now()
);
alter table cal_tokens enable row level security;
drop policy if exists cal_tokens_own on cal_tokens;
create policy cal_tokens_own on cal_tokens for all using (member = me()) with check (member = me());

-- 3. "Mike added a date…" notifications (the same notification as assigning someone)
create or replace function notify_assign() returns trigger
language plpgsql security definer set search_path = public as $$
declare actor text := coalesce(me(), new.created_by);
        actor_name text; list_title text; list_type text; m text;
begin
  select name into actor_name from members where id = actor;
  select title, type into list_title, list_type from lists where id = new.list_id;
  if list_type = 'sleep' then return new; end if;
  foreach m in array new.assignees loop
    if m is distinct from actor
       and (tg_op = 'INSERT' or not (m = any(old.assignees))) then
      insert into notifications(member, actor, kind, list_id, item_id, body)
      values (m, actor, 'assigned', new.list_id, new.id,
              case when list_type = 'watch'
                then coalesce(actor_name,'Someone') || ' wants to watch “' || left(new.text, 60) || '” with you'
                when list_type = 'diary'
                then '📅 ' || coalesce(actor_name,'Someone') || ' added a date: “' || left(new.text, 60) || '” '
                     || to_char(new.due, 'Dy FMDD Mon') || coalesce(', ' || (new.data->>'time'), '') || ' — pop it in your diary'
                else coalesce(actor_name,'Someone') || ' assigned you “' || left(new.text, 60) || '” in ' || list_title end);
    end if;
  end loop;
  return new;
end $$;

-- 4. When a date moves, tell everyone it's for so they can change their diary
create or replace function notify_date_moved() returns trigger
language plpgsql security definer set search_path = public as $$
declare actor text := coalesce(me(), new.created_by); actor_name text; m text;
begin
  if (select type from lists where id = new.list_id) is distinct from 'diary' then return new; end if;
  if old.due is not distinct from new.due
     and (old.data->>'time') is not distinct from (new.data->>'time')
     and (old.data->>'endDate') is not distinct from (new.data->>'endDate') then return new; end if;
  select name into actor_name from members where id = actor;
  foreach m in array new.assignees loop
    if m is distinct from actor and m = any(old.assignees) then
      insert into notifications(member, actor, kind, list_id, item_id, body)
      values (m, actor, 'assigned', new.list_id, new.id,
              '📅 Date changed: “' || left(new.text, 60) || '” is now ' || to_char(new.due, 'Dy FMDD Mon')
              || coalesce(', ' || (new.data->>'time'), '') || ' — update your diary');
    end if;
  end loop;
  return new;
end $$;
drop trigger if exists notify_date_moved on items;
create trigger notify_date_moved after update of due, data on items
  for each row execute function notify_date_moved();
