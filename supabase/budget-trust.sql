-- McGaw Lists — budget you can trust (December 2026). Run once in Supabase → SQL editor. Safe to run again.

-- Statement lines can be linked to one-off items as well as regular payments
alter table budget_transactions add column if not exists matched_entry uuid references budget_entries(id) on delete set null;

-- Names a regular payment goes by on statements ("OCTOPUS ENERGY" for "Energy"), learnt when you link one
alter table budget_recurring add column if not exists aliases text[] not null default '{}';

-- Account references seen on statements (sort code + number, or a transfer name): one of ours, or someone else's
create table if not exists budget_refs (
  ref        text primary key,
  kind       text not null check (kind in ('own', 'external')),
  account_id uuid references budget_accounts(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table budget_refs enable row level security;
drop policy if exists "budget refs" on budget_refs;
create policy "budget refs" on budget_refs for all using (can_budget()) with check (can_budget());

-- "It's extra spending": stop flagging a line that looked like it might be in the budget
alter table budget_transactions add column if not exists checked boolean not null default false;
