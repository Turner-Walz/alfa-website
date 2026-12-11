import { NextResponse } from "next/server";
import { ASSET_BY_ID, CITIES, LICENSES, STORE_OPEN, cityAssets, encodeCart, linePrice, normalizeCart } from "../../lib/stock";

// Starts a Stripe Checkout session for the cart. Prices come from app/lib/stock.js,
// never from the browser, so a tampered cart can't change what anyone pays.
// Needs STRIPE_SECRET_KEY (use a sk_test_ key until you go live). Without it the
// route answers 503 not_configured and the cart tells the buyer to email instead.
// STRIPE_TAX_RATE_ID (optional): a Stripe Tax Rate (Arizona TPT, 6.35%, exclusive)
// added to every line. Stripe shows it as a separate tax line on checkout and the
// receipt, and the QuickBooks connector books it as sales tax, not income.

const MAX_LINES = 40;

const lineName = (l) =>
  l.bundle ? `${CITIES[l.bundle].name} Collection` : `${ASSET_BY_ID[l.id].title} (${LICENSES[l.license].label} license)`;

const lineDescription = (l) =>
  l.bundle
    ? `${cityAssets(l.bundle).length} aerial assets, Standard license`
    : ASSET_BY_ID[l.id].kind === "video"
      ? "4K aerial video, no watermark"
      : "Full-resolution aerial photo, no watermark";

export async function POST(request) {
  if (!STORE_OPEN) return NextResponse.json({ ok: false, error: "store_closed" }, { status: 503 });
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_body" }, { status: 400 });
  }

  const cart = normalizeCart(body?.cart).slice(0, MAX_LINES);
  if (!cart.length) return NextResponse.json({ ok: false, error: "empty_cart" }, { status: 400 });
  if (body.agree !== true) return NextResponse.json({ ok: false, error: "license_not_accepted" }, { status: 400 });

  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    console.error("checkout: STRIPE_SECRET_KEY is not set");
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const taxRate = process.env.STRIPE_TAX_RATE_ID;
  const origin = new URL(request.url).origin;
  const business = typeof body.business === "string" ? body.business.trim().slice(0, 120) : "";

  const form = new URLSearchParams();
  form.set("mode", "payment");
  form.set("success_url", `${origin}/stock/success?session_id={CHECKOUT_SESSION_ID}`);
  form.set("cancel_url", `${origin}/stock#catalog`);
  form.set("billing_address_collection", "auto");
  form.set("metadata[cart]", encodeCart(cart));
  form.set("metadata[business]", business);
  form.set("metadata[license_accepted]", "true");
  form.set("payment_intent_data[description]", "ALFA stock license");
  cart.forEach((l, i) => {
    form.set(`line_items[${i}][quantity]`, "1");
    form.set(`line_items[${i}][price_data][currency]`, "usd");
    form.set(`line_items[${i}][price_data][unit_amount]`, String(linePrice(l) * 100));
    form.set(`line_items[${i}][price_data][product_data][name]`, lineName(l));
    form.set(`line_items[${i}][price_data][product_data][description]`, lineDescription(l));
    if (taxRate) form.set(`line_items[${i}][tax_rates][0]`, taxRate);
  });

  try {
    const res = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/x-www-form-urlencoded" },
      body: form,
      signal: AbortSignal.timeout(15000),
    });
    const data = await res.json();
    if (!res.ok || !data.url) throw new Error(data?.error?.message || `stripe responded ${res.status}`);
    return NextResponse.json({ ok: true, url: data.url });
  } catch (err) {
    console.error("checkout: session failed:", err.message);
    return NextResponse.json({ ok: false, error: "unavailable" }, { status: 502 });
  }
}
