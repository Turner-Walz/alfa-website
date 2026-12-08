import Link from "next/link";
import ClearStockCart from "../../components/ClearStockCart";
import { Footer } from "../../components/sections";
import { EMAIL } from "../../lib/site";
import { LICENSES, decodeCart, orderFiles } from "../../lib/stock";
import { signedDownload } from "../../lib/r2";

export const metadata = {
  title: "Order confirmed",
  robots: { index: false, follow: false },
};

// Confirms a finished Stripe Checkout session and hands the buyer a signed,
// expiring download link for every file they paid for. Links are created fresh
// on each visit, only after Stripe reports the session as paid.
async function getSession(id) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key || !/^cs_[A-Za-z0-9_]+$/.test(id || "")) return null;
  try {
    const res = await fetch(`https://api.stripe.com/v1/checkout/sessions/${id}`, {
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

  const files = paid
    ? await Promise.all(
        orderFiles(decodeCart(session.metadata?.cart)).map(async ({ asset, license }) => ({
          asset,
          license,
          url: asset.original ? await signedDownload(asset.original, asset.file || asset.original.split("/").pop()) : null,
        }))
      )
    : [];
  const missing = files.some((f) => !f.url);

  return (
    <>
      <main id="main" className="dark px" style={{ minHeight: "80svh", paddingTop: 170, paddingBottom: 110 }}>
        <div className="wrap grid" style={{ gap: 28, maxWidth: 860 }}>
          <span className="label c-orange">{paid ? "● order confirmed" : "● order status"}</span>
          <h1 className="display" style={{ fontSize: "clamp(40px,6vw,86px)", lineHeight: 0.92, letterSpacing: "-0.04em" }}>
            {paid ? "Thanks, your files are ready" : "We couldn't confirm this order"}
          </h1>
          <p style={{ margin: 0, fontSize: 18, lineHeight: 1.6, color: "var(--muted-d1)", maxWidth: "54ch" }}>
            {paid
              ? `Download each file below. The links work for 7 days${email ? `, and a receipt goes to ${email}` : ""}.`
              : `If you were charged, email ${EMAIL} with your receipt and you'll get your files the same day.`}
          </p>

          {paid && (
            <div className="grid" style={{ borderTop: "1px solid var(--ink-line)" }}>
              {files.map(({ asset, license, url }) => (
                <div key={asset.id} className="stock-dl">
                  <div className="grid" style={{ gap: 6 }}>
                    <span style={{ fontWeight: 700, fontSize: 18 }}>{asset.title}</span>
                    <span className="micro" style={{ color: "var(--muted-d2)" }}>
                      {asset.kind === "video" ? "4K video" : "Full-resolution photo"} · {LICENSES[license].label} license · no watermark
                    </span>
                  </div>
                  {url ? (
                    <a href={url} className="pill pill-solid stock-btn" style={{ whiteSpace: "nowrap" }}>download ●</a>
                  ) : (
                    <span className="micro" style={{ color: "var(--orange)" }}>sending by email</span>
                  )}
                </div>
              ))}
              <div style={{ display: "flex", justifyContent: "space-between", gap: 16, padding: "18px 0", fontSize: 20, fontWeight: 800 }}>
                <span>Paid</span>
                <span>${(session.amount_total / 100).toLocaleString("en-US")}</span>
              </div>
            </div>
          )}
          {paid && missing && (
            <p className="form-note" style={{ textAlign: "left", justifySelf: "start" }}>
              Files marked &ldquo;sending by email&rdquo; will reach you within one business day.
            </p>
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
