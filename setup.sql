-- LaunchCheck demo: one table that anyone can read and nobody can write. Fake rows only.
-- Paste into the SQL editor of the Supabase project launchcheck-demo and run it once.
-- It starts by dropping the table, so it runs on a project that already has one and on any
-- rebuild. Everything in the table is fake, so nothing real is lost.

drop table if exists public.customers;

create table public.customers (
  id bigint generated always as identity primary key,
  name text not null,
  email text not null,
  plan text not null
);

-- Row-level security on. The one policy lets the public (anon) role read every row: that is
-- the "readable with the public key" finding the demo needs. Never tighten it.
alter table public.customers enable row level security;

create policy "Anyone can read customers"
  on public.customers for select to anon using (true);

-- No insert, update or delete policy, so row-level security refuses every write.
-- Second lock: the API roles get read access only, so writes still fail if row-level
-- security is ever switched off by mistake.
revoke all on public.customers from anon, authenticated;
grant select on public.customers to anon;

-- Run as the table owner in the SQL editor, so these inserts are not blocked by the above.
insert into public.customers (name, email, plan) values
  ('Fake Customer One', 'one@fake-demo.invalid', 'Free'),
  ('Fake Customer Two', 'two@fake-demo.invalid', 'Pro'),
  ('Fake Customer Three', 'three@fake-demo.invalid', 'Pro');
