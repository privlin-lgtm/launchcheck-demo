// FAKE KEY, ON PURPOSE: this is the "secrets in code" finding of the LaunchCheck demo.
// The value is random text in the shape of a Supabase secret key. It opens nothing, and
// nothing in this app uses it (index.html loads app.js only).
// Never replace it with a real key, never remove it, and never put the word "example" in it:
// LaunchCheck skips any match that contains that word. See AGENTS.md.
const SUPABASE_SECRET_KEY = 'sb_secret_FAKE_DEMO_8gWW1Hfvs2XwgY7kREAmxJuL';
