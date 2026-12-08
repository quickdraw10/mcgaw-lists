-- McGaw Lists — statement transactions can be matched to one-off budget items too (December 2026)
-- Run once in Supabase → SQL editor. Safe to run again.
alter table budget_transactions add column if not exists matched_entry uuid references budget_entries(id) on delete set null;
