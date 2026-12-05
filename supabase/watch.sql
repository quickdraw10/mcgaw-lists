-- McGaw Lists — Watchlist and Sleep log (December 2026)
-- Run once in Supabase → SQL editor. Safe to run again.

-- 1. Allow the two new kinds of list
alter table lists drop constraint if exists lists_type_check;
alter table lists add constraint lists_type_check
  check (type in ('shopping','todo','work','christmas','packing','meals','notice','watch','sleep'));

-- 2. A private cache for the "watch" function (fixtures and logos), so lookups are quick and cheap
create table if not exists watch_cache (
  key        text primary key,
  data       jsonb not null,
  updated_at timestamptz not null default now()
);
alter table watch_cache enable row level security;  -- no policies: only the function can use it

-- 3. Notifications: on a Watchlist, "Mike wants to watch “Dune” with you" instead of "assigned you"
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
                else coalesce(actor_name,'Someone') || ' assigned you “' || left(new.text, 60) || '” in ' || list_title end);
    end if;
  end loop;
  return new;
end $$;
