# LaunchCheck demo app

**This app is deliberately insecure.** It exists to be scanned by LaunchCheck
(https://launchcheck-kappa.vercel.app) on Demo Day, Sunday 20 December 2026,
and it is built to fail all three of LaunchCheck's checks: secrets in code,
security headers and Supabase public tables.

- Every secret key in this repo is fake. None of them opens anything.
- The one real key is the Supabase publishable key. It is public by design and
  can only read one table of fake rows.
- All data is fake.

Do not copy this app as a starting point, and do not fix it: fixing it breaks
the demo.
