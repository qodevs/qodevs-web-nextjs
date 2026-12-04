// Contact form endpoint. Sends the inquiry through the Resend REST API.
// Required env (set as secrets on Vercel): RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL
// Switch the whole endpoint off with CONTACT_FORM_ENABLED=false.

import { isContactFormEnabled } from "@/lib/booking-config";

const ENGAGEMENT_LABELS: Record<string, string> = {
  tr03161: "BSI TR-03161",
  diga: "DiGA Fast-Track",
  samd: "SaMD / MDR",
  general: "General Inquiry",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Best-effort per-IP rate limit. State is per server instance (serverless instances do not
// share memory), so for hard guarantees add Vercel Firewall rate limiting or a shared store.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits) if (now - times[times.length - 1] >= WINDOW_MS) hits.delete(key);
  }
  return recent.length > MAX_REQUESTS;
}

export async function POST(request: Request) {
  if (!isContactFormEnabled()) {
    return Response.json({ error: "disabled" }, { status: 404 });
  }

  // Only accept submissions from our own pages
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return Response.json({ error: "forbidden" }, { status: 403 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) {
    return Response.json({ error: "rate_limited" }, { status: 429, headers: { "Retry-After": "600" } });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid_request" }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill this field
  if (clean(body.website, 200)) {
    return Response.json({ ok: true });
  }

  const name = clean(body.fullName, 120);
  const email = clean(body.workEmail, 200);
  const engagement = clean(body.engagementType, 40);
  const overview = clean(body.projectOverview, 5000);
  const lang = body.lang === "de" ? "de" : "en";

  if (!name || !EMAIL_RE.test(email) || overview.length < 10 || !(engagement in ENGAGEMENT_LABELS)) {
    return Response.json({ error: "validation" }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    console.error("Contact form: RESEND_API_KEY, CONTACT_TO_EMAIL or CONTACT_FROM_EMAIL is not set");
    return Response.json({ error: "not_configured" }, { status: 503 });
  }

  const topic = ENGAGEMENT_LABELS[engagement];
  const html = `
    <h2>New inquiry: ${escapeHtml(topic)}</h2>
    <p><strong>Name:</strong> ${escapeHtml(name)}<br/>
    <strong>Email:</strong> ${escapeHtml(email)}<br/>
    <strong>Focus:</strong> ${escapeHtml(topic)}<br/>
    <strong>Site language:</strong> ${lang.toUpperCase()}</p>
    <p><strong>Project overview:</strong></p>
    <p style="white-space:pre-wrap">${escapeHtml(overview)}</p>
  `;
  const text = `New inquiry: ${topic}\n\nName: ${name}\nEmail: ${email}\nFocus: ${topic}\nSite language: ${lang.toUpperCase()}\n\nProject overview:\n${overview}`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: to.split(",").map((address) => address.trim()).filter(Boolean),
      reply_to: email,
      subject: `[QODEVS] ${topic} inquiry from ${name}`,
      html,
      text,
    }),
  });

  if (!res.ok) {
    console.error("Contact form: Resend returned", res.status, await res.text().catch(() => ""));
    return Response.json({ error: "send_failed" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
