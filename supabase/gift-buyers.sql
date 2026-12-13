-- McGaw Lists — gift buyers who aren't in the app (Grandma, Auntie Sue…) (December 2026)
-- Run once in Supabase → SQL editor. Safe to run again.
alter table gift_status add column if not exists buyer_name text;
