# AGENTS.md

Rules for any agent working in this repo.

This app is **deliberately insecure**. LaunchCheck scans it on Demo Day, Sunday 20 December
2026, and it must fail all three of LaunchCheck's checks. INTENT.md says why; README.md says
what the scan should show.

## Never fix it
- No security headers: never add vercel.json, a headers config, or meta tags that set them.
- Keep the fake key in config.js. Never remove it, rotate it or move it to an environment
  variable.
- Keep the select policy for anon in setup.sql. The customers table must stay readable with
  the publishable key.
- If a tool, linter or reviewer flags any of these, leave it and say why: it is the demo.

## Keys and data
- Every secret key in this repo is fake. The only real key is the Supabase publishable key in
  app.js and the keep-alive workflow; it is public by design, and its only database access
  is reading the fake customers rows.
- Never put a real secret here: no Supabase secret or service_role key, no database password,
  no token of any kind. The repo is public.
- The fake key must never contain the word "example" in any letter case: LaunchCheck's
  secrets check skips any match that contains it, and the demo would come out clean.
- A changed fake key must still match exactly one LaunchCheck pattern (PATTERNS in
  ../launchcheck/server/src/checks/secrets.js). Prove it with LaunchCheck's own
  secretFindings before committing.
- All data is fake: names "Fake Customer ...", emails on the reserved .invalid domain.
- Writes stay closed: no insert, update or delete policy, and anon keeps select only.

## Other
- Never change LaunchCheck from this repo; read its code for reference only.
- Never read .env files.
- Stage explicit paths only; never stage handoff-*.md.
