import Link from "next/link";
import { Footer } from "../components/sections";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL } from "../lib/site";

// Where the HoneyBook inquiry form sends people after they submit.
export const metadata = {
  title: "Inquiry received",
  robots: { index: false },
  alternates: { canonical: "/thank-you" },
};

const NEXT = [
  { n: "01", t: "I review your project and check the airspace at your location." },
  { n: "02", t: "You get a quote in writing, the same day for most projects." },
  { n: "03", t: "If anything needs clarifying, I'll call or text you." },
];

export default function ThankYou() {
  return (
    <>
      <main id="main" className="dark px" style={{ minHeight: "80svh", display: "grid", alignContent: "center", paddingTop: 150, paddingBottom: 110 }}>
        <div className="wrap grid" style={{ gap: 34, width: "100%", maxWidth: 760 }}>
          <span className="label c-orange">● inquiry received</span>

          <h1 style={{ margin: 0, fontSize: "clamp(34px,4.6vw,60px)", lineHeight: 1.05, letterSpacing: "-0.02em", fontWeight: 500, textWrap: "balance" }}>
            Thanks, I&apos;ve got your project details.
          </h1>

          <p style={{ margin: 0, paddingLeft: 20, borderLeft: "2px solid var(--orange)", fontSize: "clamp(17px,1.5vw,20px)", lineHeight: 1.5, color: "var(--muted-d1)", maxWidth: "46ch" }}>
            A confirmation email is on its way. Here&apos;s what happens next.
          </p>

          <ol className="grid" style={{ listStyle: "none", margin: 0, padding: 0, gap: 0, borderTop: "1px solid rgba(255,255,255,0.08)" }}>
            {NEXT.map((s) => (
              <li key={s.n} style={{ display: "grid", gridTemplateColumns: "48px 1fr", alignItems: "baseline", padding: "18px 0", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                <span className="mono c-orange" style={{ fontSize: 12, letterSpacing: "0.1em" }}>{s.n}</span>
                <span style={{ fontSize: 16, lineHeight: 1.5, color: "var(--text-light)" }}>{s.t}</span>
              </li>
            ))}
          </ol>

          <div className="mono" style={{ fontSize: 12, letterSpacing: "0.1em", color: "var(--muted-d2)", display: "flex", flexWrap: "wrap", gap: "8px 18px" }}>
            <span>need it sooner?</span>
            <a href={`tel:${PHONE_TEL}`} style={{ color: "var(--text-light)" }}>{PHONE_DISPLAY}</a>
            <a href={`mailto:${EMAIL}`} style={{ color: "var(--text-light)" }}>{EMAIL}</a>
          </div>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link href="/media" className="pill pill-solid">see recent work ●</Link>
            <Link href="/" className="pill pill-fill">back home</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
