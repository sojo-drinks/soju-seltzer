// POST /api/waitlist: stores a waitlist sign-up in Cloudflare KV.
// Needs a KV namespace bound as WAITLIST in the Pages project settings (see README).

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const FLAVOURS = ["peach", "grape", "yuzu", "all"];

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });

export async function onRequestPost({ request, env }) {
  if (!env.WAITLIST) {
    return json({ ok: false, error: "The waitlist is not switched on yet." }, 503);
  }

  let data;
  try {
    data = await request.json();
  } catch {
    return json({ ok: false, error: "Something went wrong. Try again." }, 400);
  }

  // Honeypot: real people never fill the hidden "website" field.
  if (data.website) return json({ ok: true });

  const email = String(data.email || "").trim().toLowerCase();
  const flavour = FLAVOURS.includes(data.flavour) ? data.flavour : "all";

  if (!EMAIL.test(email) || email.length > 254) {
    return json({ ok: false, error: "That email doesn't look right." }, 400);
  }
  if (data.adult !== true || data.consent !== true) {
    return json({ ok: false, error: "Please confirm you're 18+ and agree to the privacy note." }, 400);
  }

  const key = `signup:${email}`;
  if (await env.WAITLIST.get(key)) {
    return json({ ok: true, already: true });
  }

  await env.WAITLIST.put(
    key,
    JSON.stringify({ email, flavour, joined: new Date().toISOString() }),
  );
  return json({ ok: true });
}

export function onRequest() {
  return json({ ok: false, error: "Use POST." }, 405);
}
