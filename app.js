// Deliberately insecure LaunchCheck demo: never fix it (see AGENTS.md).
// The project URL and publishable key sit in the front-end code, the way many beginner apps
// ship them. The publishable key is real and public by design; its only database access is
// reading the customers table, which holds fake rows.
const SUPABASE_URL = 'https://mjqvebykvpdtofonjgku.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_NVhZCbI25g8Mopk7OiMqkw_-rlfoOae';

const list = document.getElementById('customers');

// One list item per line. textContent, so a row can never inject HTML: the demo is broken in
// LaunchCheck's three checked ways only.
function show(lines) {
  list.replaceChildren(
    ...lines.map((line) => {
      const item = document.createElement('li');
      item.textContent = line;
      return item;
    }),
  );
}

// A publishable key is not a JWT, so it goes in the apikey header only.
fetch(`${SUPABASE_URL}/rest/v1/customers?select=name,email,plan&order=id`, {
  headers: { apikey: SUPABASE_PUBLISHABLE_KEY },
})
  .then(async (res) => {
    if (res.ok) return res.json();
    // Keep Supabase's own reason in the message, never a bare "try again".
    const body = await res.json().catch(() => null);
    throw new Error(`HTTP ${res.status}${body?.message ? `: ${body.message}` : ''}`);
  })
  .then((rows) =>
    show(rows.length ? rows.map((row) => `${row.name} <${row.email}> (${row.plan})`) : ['No customers yet.']),
  )
  .catch((err) => show([`Could not load customers: ${err.message}`]));
