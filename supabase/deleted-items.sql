-- McGaw Lists — Recently deleted (December 2026)
-- Deleted items wait here for 30 days so a mistake can be undone. Run once in Supabase → SQL editor. Safe to run again.
create table if not exists deleted_items (
  id          uuid primary key,                       -- the deleted item's own id
  list_id     uuid not null references lists(id) on delete cascade,
  item        jsonb not null,                         -- the item, its sub-tasks (and gift status)
  hidden_from text[] not null default '{}',           -- gifts stay hidden from the person they're for
  deleted_by  text,
  deleted_at  timestamptz not null default now()
);
alter table deleted_items enable row level security;
drop policy if exists "see deleted"  on deleted_items;
drop policy if exists "bin deleted"  on deleted_items;
drop policy if exists "empty deleted" on deleted_items;
create policy "see deleted"   on deleted_items for select using (can_see(list_id) and not (me() = any(hidden_from)));
create policy "bin deleted"   on deleted_items for insert with check (can_see(list_id));
create policy "empty deleted" on deleted_items for delete using (can_see(list_id) and not (me() = any(hidden_from)));
