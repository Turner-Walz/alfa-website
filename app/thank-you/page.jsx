import Link from "next/link";
import { Footer } from "../components/sections";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL } from "../lib/site";

// Where the HoneyBook inquiry form sends people after they submit.
export const metadata = {
  title: "Inquiry received",
  robots: { index: false },
  alternates: { canonical: "/thank-you" },
};

const LINKS = [
  { href: "/media", label: "[02] see recent work" },
  { href: "/", label: "[01] back home" },
];

export default function ThankYou() {
  return (
    <>
      <main id="main" className="dark px" style={{ minHeight: "80svh", display: "grid", alignContent: "center", paddingTop: 150, paddingBottom: 100 }}>
        <div className="wrap grid" style={{ gap: 30, width: "100%" }}>
          <span className="label c-orange">● inquiry received</span>
          <h1 className="display" style={{ fontSize: "clamp(44px,8vw,128px)", lineHeight: 0.89, letterSpacing: "-0.04em", maxWidth: "14ch" }}>
            Got it. Talk soon.
          </h1>
          <p style={{ margin: 0, fontSize: 19, lineHeight: 1.55, color: "var(--muted-d1)", maxWidth: "48ch" }}>
            Your project details are in. You&apos;ll have a quote back the same day for most projects, and a
            confirmation email is on its way.
          </p>
          <div className="grid mono" style={{ gap: 9, fontSize: 12, letterSpacing: "0.1em", color: "var(--muted-d2)" }}>
            <span>need it sooner?</span>
            <a href={`tel:${PHONE_TEL}`} style={{ color: "var(--text-light)" }}>{PHONE_DISPLAY}</a>
            <a href={`mailto:${EMAIL}`} style={{ color: "var(--text-light)" }}>{EMAIL}</a>
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="pill pill-fill">{l.label}</Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
