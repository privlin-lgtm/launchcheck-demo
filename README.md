# LaunchCheck demo app

**This app is deliberately insecure.** It exists to be scanned by LaunchCheck
(https://launchcheck-kappa.vercel.app) on Demo Day, Sunday 20 December 2026,
and it is built to fail all three of LaunchCheck's checks: secrets in code,
security headers and Supabase public tables.

- Every secret key in this repo is fake. None of them opens anything.
- The one real key is the Supabase publishable key. It is public by design, and
  its only database access is reading one table of fake rows.
- All data is fake.

Do not copy this app as a starting point, and do not fix it: fixing it breaks
the demo.

## What is in it

- `index.html` and `app.js`: the page. It lists the `customers` table straight
  from Supabase with `fetch` and the publishable key in the front-end code.
- `config.js`: a fake Supabase secret key, committed on purpose. The page does
  not load it.
- `setup.sql`: the Supabase table, row-level security and three fake rows.
  Anyone can read the table; nobody can write to it.
- `.github/workflows/supabase-keepalive.yml`: reads one row every two days so
  the free Supabase project does not pause before Demo Day. It fails if no row
  comes back.
- `AGENTS.md` (rules), `CLAUDE.md` (loads them) and `INTENT.md` (why this exists).
- No `vercel.json` and no headers config, on purpose.

## Rebuild

LaunchCheck's secrets check, Vercel's production deploy and the keep-alive
schedule all use the default branch, `main`, so a change counts only once it is
merged.

1. Supabase project `launchcheck-demo`: run `setup.sql` in the SQL editor. It
   drops and recreates `customers`.
2. Vercel: a new project from this repo, Framework Preset "Other", no build
   command, root directory. Use the production domain (`<project>.vercel.app`),
   not a deployment URL, which is behind Vercel Authentication.
3. LaunchCheck: add the app with the live URL, this repo, the Supabase URL, the
   publishable key and the table `customers`. Tick "I confirm this app is mine",
   then scan.

## Expected scan

| Check | Finding | Severity | Points off |
| --- | --- | --- | --- |
| Secrets | Supabase secret key in code (`config.js`) | critical | 40 |
| Supabase | Table customers is readable with the public key | critical | 40 |
| Headers | To be measured after the first deploy | | |

Before measuring, the headers check is expected to find no Content-Security-Policy
(high), no X-Content-Type-Options and no X-Frame-Options (medium each), and no
Referrer-Policy and no Permissions-Policy (low each). Vercel sends
Strict-Transport-Security itself. The score is 0: the findings add up to more
than 100 points, and the score never goes below 0.
