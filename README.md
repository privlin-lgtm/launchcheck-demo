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

## Scan result

Live LaunchCheck scan on 10 December 2026 of https://launchcheck-demo.vercel.app,
with the Supabase project added and "I confirm this app is mine" ticked:
**score 0 / 100**, findings in all three checks, AI summary shown.

| Check | Finding | Severity | Points off |
| --- | --- | --- | --- |
| Secrets | Supabase secret key in code (`config.js:6`) | critical | 40 |
| Supabase | Table customers is readable with the public key | critical | 40 |
| Headers | No Content-Security-Policy | high | 20 |
| Headers | X-Content-Type-Options is not "nosniff" | medium | 8 |
| Headers | No X-Frame-Options or CSP frame-ancestors | medium | 8 |
| Headers | No Referrer-Policy | low | 3 |
| Headers | No Permissions-Policy | low | 3 |

That is 122 points off; the score never goes below 0. Added without its Supabase
project, the same app scores 18 and the Supabase check shows as skipped.

Headers the production domain returned on 10 December 2026. Vercel adds these
itself; this repo sets none:

```
HTTP 200
strict-transport-security: max-age=63072000; includeSubDomains; preload
server: Vercel
access-control-allow-origin: *
cache-control: public, max-age=0, must-revalidate
content-type: text/html; charset=utf-8
```

Vercel's Strict-Transport-Security is long enough, so there is no HSTS finding.
If a later scan shows different header findings, Vercel has changed its
defaults: update this section, and still add no headers.
