import Link from "next/link";
import ClearStockCart from "../../components/ClearStockCart";
import { Footer } from "../../components/sections";
import { EMAIL } from "../../lib/site";

export const metadata = {
  title: "Order confirmed",
  robots: { index: false, follow: false },
};

// Reads the finished Checkout session from Stripe to confirm the order.
// File delivery (signed download links by email) is triggered separately by the
// Stripe webhook, so this page only reports what was bought and where links go.
async function getSession(id) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key || !/^cs_[A-Za-z0-9_]+$/.test(id || "")) return null;
  try {
    const res = await fetch(`https://api.stripe.com/v1/checkout/sessions/${id}?expand[]=line_items`, {
      headers: { Authorization: `Bearer ${key}` },
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}

export default async function StockSuccess({ searchParams }) {
  const { session_id } = await searchParams;
  const session = await getSession(session_id);
  const paid = session?.payment_status === "paid";
  const email = session?.customer_details?.email;
  const items = session?.line_items?.data || [];

  return (
    <>
      <main id="main" className="dark px" style={{ minHeight: "80svh", paddingTop: 170, paddingBottom: 110 }}>
        <div className="wrap grid" style={{ gap: 28, maxWidth: 860 }}>
          <span className="label c-orange">{paid ? "● order confirmed" : "● order status"}</span>
          <h1 className="display" style={{ fontSize: "clamp(40px,6vw,86px)", lineHeight: 0.92, letterSpacing: "-0.04em" }}>
            {paid ? "Thanks, your files are on the way" : "We couldn't confirm this order"}
          </h1>
          <p style={{ margin: 0, fontSize: 18, lineHeight: 1.6, color: "var(--muted-d1)", maxWidth: "52ch" }}>
            {paid
              ? `Download links for each file are going to ${email || "your email"}. They stay active for 7 days.`
              : `If you were charged, email ${EMAIL} with your receipt and you'll get your files the same day.`}
          </p>
          {paid && items.length > 0 && (
            <div className="grid" style={{ borderTop: "1px solid var(--ink-line)" }}>
              {items.map((it) => (
                <div key={it.id} style={{ display: "flex", justifyContent: "space-between", gap: 16, padding: "16px 0", borderBottom: "1px solid var(--ink-line)" }}>
                  <span>{it.description}</span>
                  <span style={{ fontWeight: 800, whiteSpace: "nowrap" }}>${(it.amount_total / 100).toLocaleString("en-US")}</span>
                </div>
              ))}
              <div style={{ display: "flex", justifyContent: "space-between", gap: 16, padding: "16px 0", fontSize: 20, fontWeight: 800 }}>
                <span>Total</span>
                <span>${(session.amount_total / 100).toLocaleString("en-US")}</span>
              </div>
            </div>
          )}
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link href="/stock#catalog" className="pill pill-solid">back to the catalog ●</Link>
            <a href={`mailto:${EMAIL}`} className="pill pill-line">{EMAIL}</a>
          </div>
        </div>
      </main>
      <Footer />
      {paid && <ClearStockCart />}
    </>
  );
}
