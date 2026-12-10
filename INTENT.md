# Intent

LaunchCheck checks an app before launch: secrets in code, security headers and Supabase public
tables. On Demo Day, Sunday 20 December 2026, it scans this app live, so the audience sees every
check find something.

This app plays a typical beginner app: a static page that lists customers straight from
Supabase. It is broken in exactly three ways, on purpose:

1. A secret key committed in config.js (fake).
2. No security headers.
3. A Supabase table that anyone can read with the publishable key (fake rows).

Expected result: findings in all three checks and a score of 0 out of 100.

It is a separate public repo because LaunchCheck reads public repos only, and a fake key must
never sit in LaunchCheck's own repo.

Never fix it.
