# Agent learnings

One dated line per correction: what happened, the fix, the source.

- 2026-12-09: The card 9 plan's setup.sql started with `create table public.customers`, but the Supabase project already had an empty `customers` table (id, created_at, name, RLS off), so the script would have failed. Fix: setup.sql starts with `drop table if exists public.customers;`, and setup SQL is written only after asking what the project already holds. Source: card 9 planning session, Paul's change 1.
