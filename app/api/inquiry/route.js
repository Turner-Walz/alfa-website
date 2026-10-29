import { NextResponse } from "next/server";

// Max length per field; anything longer is cut off before forwarding.
const LIMITS = {
  name: 100,
  email: 254,
  phone: 40,
  company: 120,
  service: 100,
  message: 5000,
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const clean = (value, max) => (typeof value === "string" ? value.trim().slice(0, max) : "");

// Receives quote-form submissions and forwards them to the n8n lead webhook.
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_body" }, { status: 400 });
  }
  if (!body || typeof body !== "object") {
    return NextResponse.json({ ok: false, error: "invalid_body" }, { status: 400 });
  }

  // Honeypot: real visitors never see the "website" field, so any value means a bot.
  // Report success so the bot has no signal to retry.
  if (clean(body.website, 200)) {
    return NextResponse.json({ ok: true });
  }

  const lead = Object.fromEntries(Object.entries(LIMITS).map(([key, max]) => [key, clean(body[key], max)]));

  if (!EMAIL_RE.test(lead.email)) {
    return NextResponse.json({ ok: false, error: "invalid_email" }, { status: 400 });
  }

  const url = process.env.N8N_LEAD_WEBHOOK_URL;
  const secret = process.env.N8N_LEAD_WEBHOOK_SECRET;
  if (!url || !secret) {
    console.error("inquiry: lead webhook is not configured");
    return NextResponse.json({ ok: false, error: "unavailable" }, { status: 502 });
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-ALFA-Secret": secret },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) throw new Error(`webhook responded ${res.status}`);
  } catch (err) {
    console.error("inquiry: forwarding failed:", err.message);
    return NextResponse.json({ ok: false, error: "unavailable" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
