import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { ASSET_BY_ID, CITIES, LICENSES, decodeCart, linePrice } from "../../../lib/stock";

// Stripe calls this after a checkout is paid. It checks the call really came from
// Stripe (STRIPE_WEBHOOK_SECRET), then hands the order to the n8n "Stock: Order
// delivery" workflow, which emails the buyer their order page and pings Turner.
// If n8n is unreachable this answers 502, and Stripe retries for up to 3 days.

const N8N_URL = process.env.N8N_STOCK_WEBHOOK_URL || "https://n8n.twautomate.org/webhook/alfa-stock-order";
const TOLERANCE_S = 300;

function verify(raw, header, secret) {
  if (!header || !secret) return false;
  const parts = Object.fromEntries(header.split(",").map((p) => p.split("=", 2)).filter((p) => p.length === 2).map(([k, v]) => [k, v]));
  const t = Number(parts.t);
  if (!t || Math.abs(Date.now() / 1000 - t) > TOLERANCE_S) return false;
  const expected = Buffer.from(createHmac("sha256", secret).update(`${t}.${raw}`).digest("hex"));
  return header
    .split(",")
    .filter((p) => p.startsWith("v1="))
    .some((p) => {
      const sig = Buffer.from(p.slice(3));
      return sig.length === expected.length && timingSafeEqual(sig, expected);
    });
}

export async function POST(request) {
  const raw = await request.text();
  if (!verify(raw, request.headers.get("stripe-signature"), process.env.STRIPE_WEBHOOK_SECRET)) {
    return NextResponse.json({ ok: false, error: "bad_signature" }, { status: 400 });
  }

  let event;
  try {
    event = JSON.parse(raw);
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_body" }, { status: 400 });
  }

  // Only paid checkouts need delivery; acknowledge everything else so Stripe stops sending it.
  const s = event?.data?.object;
  if (event?.type !== "checkout.session.completed" || s?.payment_status !== "paid") {
    return NextResponse.json({ ok: true, ignored: event?.type || "unknown" });
  }

  const lines = decodeCart(s.metadata?.cart);
  const order = {
    orderId: s.id.slice(-8).toUpperCase(),
    sessionId: s.id,
    eventId: event.id,
    livemode: Boolean(s.livemode),
    email: s.customer_details?.email || "",
    name: s.customer_details?.name || "",
    business: s.metadata?.business || "",
    items: lines.map((l) =>
      l.bundle
        ? { title: `${CITIES[l.bundle].name} Collection`, kind: "collection", license: "Standard", price: linePrice(l) }
        : { title: ASSET_BY_ID[l.id].title, kind: ASSET_BY_ID[l.id].kind, format: ASSET_BY_ID[l.id].format, license: LICENSES[l.license].label, price: linePrice(l) }
    ),
    tax: (s.total_details?.amount_tax || 0) / 100,
    total: (s.amount_total || 0) / 100,
    orderUrl: `${new URL(request.url).origin}/stock/success?session_id=${s.id}`,
  };

  const secret = process.env.N8N_LEAD_WEBHOOK_SECRET;
  if (!secret || !order.email) {
    console.error("stripe webhook: missing n8n secret or buyer email", { hasSecret: Boolean(secret), order: order.orderId });
    return NextResponse.json({ ok: false, error: "unavailable" }, { status: 502 });
  }

  try {
    const res = await fetch(N8N_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-ALFA-Secret": secret },
      body: JSON.stringify(order),
      signal: AbortSignal.timeout(20000),
    });
    if (!res.ok) throw new Error(`n8n responded ${res.status}`);
  } catch (err) {
    console.error("stripe webhook: delivery hand-off failed:", err.message);
    return NextResponse.json({ ok: false, error: "unavailable" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
