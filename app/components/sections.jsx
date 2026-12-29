import Image from "next/image";
import Link from "next/link";
import HeroVideo from "./HeroVideo";
import HoneyBookForm from "./HoneyBookForm";
import { JsonLd, Split, SecHead } from "./ui";
import { EMAIL, INSTAGRAM, PHONE_DISPLAY, PHONE_TEL } from "../lib/site";

// Full-viewport dark hero shell: background media, gradient, content, bottom strip.
export function Hero({ background, gradient, children, bottom }) {
  return (
    <section id="top" className="hero dark">
      <div data-herobg className="hero-bg">
        {background}
      </div>
      <div style={{ position: "absolute", inset: 0, background: gradient }} />
      <div className="hero-inner">{children}</div>
      {bottom}
    </section>
  );
}

// Hero poster (the LCP element) plus the background video. The poster is always
// served at the video's full 1920×1080: LCP credits an upscaled image only with its
// natural pixel area, so a smaller poster would let the video's first frame replace
// it as the LCP element when it paints after load.
export function VideoBackdrop({ poster, video }) {
  return (
    <>
      <Image src={poster} alt="" fill preload fetchPriority="high" sizes="1920px" style={{ objectFit: "cover" }} />
      <HeroVideo src={video} />
    </>
  );
}

// Optimized (AVIF/WebP, resized) URL for a <video poster>, which can't use next/image.
export function posterSrc(src, width = 1080) {
  return `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=75`;
}

// Dark "● QUOTE LINE ●" band plus the copy column and the quote form.
export function ContactSection({ quoteline, label, heading, body }) {
  return (
    <section id="contact" className="dark" style={{ padding: "0 0 90px" }}>
      <div className="quoteline">
        <div>
          <span className="c-orange">●</span>
          <span>{quoteline}</span>
          <span className="c-orange">●</span>
        </div>
      </div>
      <div className="wrap px auto-grid" style={{ "--min": "320px", paddingTop: 80, gap: 60, alignItems: "start" }}>
        <div className="grid contact-copy" style={{ gap: 26 }}>
          <span className="label c-orange">{label}</span>
          <Split style={{ fontSize: "clamp(36px,5vw,80px)", lineHeight: 0.93, letterSpacing: "-0.035em", maxWidth: "15ch" }}>
            {heading}
          </Split>
          <p style={{ margin: 0, fontSize: 17, lineHeight: 1.6, color: "var(--muted-d1)", maxWidth: "46ch", textWrap: "pretty" }}>{body}</p>
          <div className="grid mono" style={{ gap: 9, fontSize: 12, letterSpacing: "0.1em", color: "var(--muted-d2)" }}>
            <a href={`mailto:${EMAIL}`} style={{ color: "var(--text-light)" }}>{EMAIL}</a>
            <a href={INSTAGRAM} style={{ color: "var(--text-light)" }}>instagram — @alfa_drone.co</a>
            <span>cornville, az · northern arizona</span>
          </div>
        </div>
        <HoneyBookForm />
      </div>
    </section>
  );
}

// FAQ list plus matching FAQPage JSON-LD built from the same items.
export function Faq({ items, label = "05 / faq" }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a },
    })),
  };
  return (
    <section id="faq" className="paper px" style={{ color: "var(--text-dark)", padding: "0 var(--gutter) 120px" }}>
      <JsonLd data={schema} />
      <div className="wrap grid" style={{ gap: 40 }}>
        <SecHead label={label} />
        <h2 className="display" style={{ fontSize: "clamp(32px,4.2vw,58px)", lineHeight: 0.96, letterSpacing: "-0.035em", maxWidth: "16ch" }}>
          Common questions
        </h2>
        <div className="faq grid" style={{ borderTop: "1px solid var(--paper-line)" }}>
          {items.map((it) => (
            <details key={it.q}>
              <summary>
                <span>{it.q}</span>
                <span className="plus" aria-hidden="true">+</span>
              </summary>
              <p>{it.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

const FOOTER_LINKS = {
  home: [{ href: "/media", label: "Media" }, { href: "/construction", label: "Documentation" }, { href: "/stock", label: "Stock" }, { href: "/areas", label: "Areas" }],
  media: [{ href: "/", label: "Home" }, { href: "/construction", label: "Documentation" }, { href: "/stock", label: "Stock" }, { href: "/areas", label: "Areas" }],
  construction: [{ href: "/", label: "Home" }, { href: "/media", label: "Media" }, { href: "/stock", label: "Stock" }, { href: "/areas", label: "Areas" }],
  stock: [{ href: "/", label: "Home" }, { href: "/media", label: "Media" }, { href: "/construction", label: "Documentation" }, { href: "/areas", label: "Areas" }],
};

export function Footer({ current }) {
  const links = FOOTER_LINKS[current] || [
    { href: "/", label: "Home" },
    { href: "/media", label: "Media" },
    { href: "/construction", label: "Documentation" },
    { href: "/stock", label: "Stock" },
    { href: "/areas", label: "Areas" },
  ];
  return (
    <footer className="paper px" style={{ paddingTop: 64, paddingBottom: 52 }}>
      <div className="wrap grid" style={{ gap: 26, justifyItems: "center", textAlign: "center" }}>
        <Image
          src="/alfa-logo.png"
          alt="ALFA Drone Solutions, A Look From Above"
          width={200}
          height={97}
          sizes="200px"
          style={{ width: 200, maxWidth: "100%", height: "auto" }}
        />
        <div className="footer-links">
          {links.map((l) => (
            <Link key={l.href} href={l.href}>{l.label}</Link>
          ))}
          <a href={current ? "#contact" : "/#contact"}>Contact</a>
        </div>
        <span className="mono" style={{ fontSize: 11, letterSpacing: "0.1em", color: "var(--muted-l1)" }}>
          Serving Northern Arizona &amp; Phoenix · <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a> ·{" "}
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a> · <a href={INSTAGRAM}>Instagram</a>
        </span>
        <span className="mono" style={{ fontSize: 11, letterSpacing: "0.1em", color: "var(--muted-l2)" }}>
          © 2026 ALFA Drone Solutions · <Link href="/privacy">Privacy Policy</Link>
          <br />a look from above
        </span>
      </div>
    </footer>
  );
}
