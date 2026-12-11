import Hud from "../components/Hud";
import PageMotion from "../components/PageMotion";
import StockStore from "../components/StockStore";
import { ContactSection, Faq, Footer } from "../components/sections";
import { Eyebrow, SecHead, Split } from "../components/ui";
import { COLLECTIONS_ENABLED, LICENSES, LICENSE_LIMITS, PRICES, STORE_OPEN, money } from "../lib/stock";
import { OPEN_GRAPH } from "../lib/site";

const TITLE = "Sedona & Verde Valley Drone Stock Footage and Photos";
const DESCRIPTION = STORE_OPEN
  ? "License aerial video and full-resolution photos of Sedona and the Verde Valley. Preview every clip, buy only what you need, download right after checkout."
  : "Licensed aerial video and photos of Sedona and the Verde Valley, coming soon from ALFA Drone Solutions. Need footage now? Ask about custom licensing.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/stock" },
  openGraph: { ...OPEN_GRAPH, title: TITLE, description: DESCRIPTION, url: "/stock", images: ["/og-image.jpg"] },
};

const SECTIONS = [
  { id: "top", label: "intro" },
  ...(COLLECTIONS_ENABLED ? [{ id: "collections", label: "collections" }] : []),
  { id: "catalog", label: "catalog" },
  { id: "licensing", label: "licensing" },
  { id: "faq", label: "faq" },
  { id: "contact", label: "custom" },
];

const FAQ = [
  { q: "How do I get my files?", a: "Right after payment you get a confirmation page and an email with a download link for each file you bought. Links stay active for 7 days, and you can email for a fresh link any time after that." },
  { q: "What's the difference between the previews and what I download?", a: "Previews are watermarked and reduced in size so you can judge the shot. Your download is the original full-resolution file with no watermark. Each listing shows its exact resolution." },
  { q: "Which license do I need?", a: "Standard covers your own website, social media, listings, presentations and videos. Choose Extended for paid ads, broadcast or TV, or if you're making something for a client." },
  { q: "Can I get a shot that isn't in the catalog?", a: "Yes. Send the location and what you're picturing through the form below. Custom shoots and exclusive licenses are quoted per project." },
  { q: "Is the footage legally flown?", a: "Every clip is flown by an FAA Part 107 certified, insured commercial pilot, within airspace and land-use rules for the location." },
];


// Shown while STORE_OPEN is false: a short teaser plus the custom licensing form.
function ComingSoon() {
  return (
    <>
      <Hud label="stock" sections={[{ id: "top", label: "intro" }, { id: "contact", label: "custom" }]} />
      <main id="main">
        <section id="top" className="dark px stock-hero">
          <div className="wrap grid" style={{ gap: 30 }}>
            <Eyebrow
              items={[
                { text: "stock" },
                { text: "coming soon" },
                { text: "sedona & the verde valley", teal: true },
              ]}
            />
            <h1 className="display" style={{ fontSize: "clamp(44px,7.4vw,118px)", lineHeight: 0.9, letterSpacing: "-0.04em", maxWidth: "13ch", textWrap: "balance" }}>
              The Verde Valley from above, coming soon
            </h1>
            <div className="auto-grid" style={{ "--min": "290px", gap: 34, alignItems: "end", maxWidth: 1040 }}>
              <p style={{ margin: 0, fontSize: 19, lineHeight: 1.55, color: "var(--muted-d1)", maxWidth: "48ch", textWrap: "pretty" }}>
                A library of licensed aerial video and photos of Sedona, Cottonwood and Clarkdale is on the way. Preview any shot, pick a license, and download the full-resolution file right after checkout.
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a data-magnet href="#contact" className="pill pill-solid">need footage now? ●</a>
              </div>
            </div>
          </div>
        </section>

        <ContactSection
          quoteline="Need a specific shot?"
          label="02 / custom licensing"
          heading="License something custom"
          body="Looking for a location, a season or a shot before the library opens? Tell me what you need and you'll have a quote the same day."
        />
      </main>
      <Footer current="stock" />
      <PageMotion />
    </>
  );
}

export default function StockPage() {
  if (!STORE_OPEN) return <ComingSoon />;
  return (
    <>
      <Hud label="stock" sections={SECTIONS} />
      <main id="main">
        <section id="top" className="dark px stock-hero">
          <div className="wrap grid" style={{ gap: 30 }}>
            <Eyebrow
              items={[
                { text: "stock" },
                { text: "aerial video · full-res photos" },
                { text: "sedona & the verde valley", teal: true },
              ]}
            />
            <h1 className="display" style={{ fontSize: "clamp(44px,7.4vw,118px)", lineHeight: 0.9, letterSpacing: "-0.04em", maxWidth: "13ch", textWrap: "balance" }}>
              The Verde Valley from above, licensed
            </h1>
            <div className="auto-grid" style={{ "--min": "290px", gap: 34, alignItems: "end", maxWidth: 1040 }}>
              <p style={{ margin: 0, fontSize: 19, lineHeight: 1.55, color: "var(--muted-d1)", maxWidth: "48ch", textWrap: "pretty" }}>
                Preview every clip, pick a license, and download the full-resolution files right after checkout. Buy only the shots you need.
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a data-magnet href="#catalog" className="pill pill-solid">browse the catalog ●</a>
                <a href="#contact" className="pill pill-line">need a custom shot →</a>
              </div>
            </div>
          </div>
        </section>

        <StockStore />

        <section id="licensing" className="dark px" style={{ paddingTop: 110, paddingBottom: 120 }}>
          <div className="wrap auto-grid" style={{ "--min": "300px", gap: 56, alignItems: "start" }}>
            <div className="sticky-col grid" style={{ top: 120, gap: 22 }}>
              <span className="label c-orange">{COLLECTIONS_ENABLED ? "03" : "02"} / licensing</span>
              <Split style={{ fontSize: "clamp(32px,4.2vw,62px)", lineHeight: 0.96, letterSpacing: "-0.035em", maxWidth: "12ch" }}>
                Two licenses, plain terms
              </Split>
              <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: "var(--muted-d1)", maxWidth: "40ch" }}>{LICENSE_LIMITS}</p>
              <a href="/stock/terms" className="pill" style={{ justifySelf: "start" }}>full license terms and refunds ●</a>
            </div>
            <div className="grid" style={{ gap: 18 }}>
              {Object.entries(LICENSES).map(([key, l], i) => (
                <article key={key} className="svc">
                  <div className="svc-meta">
                    <span className={i ? "c-teal" : "c-orange"}>{`0${i + 1} / ${l.label.toUpperCase()}`}</span>
                    <span>{money(PRICES.video[key])} video · {money(PRICES.photo[key])} photo</span>
                  </div>
                  <h3>{l.label}</h3>
                  <ul className="stock-points">
                    {l.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="paper px" style={{ paddingTop: 100, paddingBottom: 90 }}>
          <div className="wrap grid" style={{ gap: 34 }}>
            <SecHead label={`${COLLECTIONS_ENABLED ? "04" : "03"} / how buying works`} />
            <div className="grid hairline-grid auto-grid" style={{ "--min": "240px" }}>
              {[
                ["Preview", "Watch any clip or view any photo, watermarked, before you spend anything."],
                ["Pick a license", "Standard for your own channels, Extended for ads, broadcast and client work."],
                ["Download", "Pay by card through Stripe. Full-resolution files arrive by email right away."],
              ].map(([t, d]) => (
                <div key={t} className="grid" style={{ padding: "28px 30px", gap: 10, alignContent: "start" }}>
                  <span style={{ fontSize: 22, fontWeight: 800, letterSpacing: "-0.01em", textTransform: "uppercase" }}>{t}</span>
                  <span style={{ fontSize: 15, lineHeight: 1.6, color: "var(--muted-l1)" }}>{d}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Faq items={FAQ} />

        <ContactSection
          quoteline="Need a specific shot?"
          label="06 / custom licensing"
          heading="License something custom"
          body="Exclusive rights, a location that isn't in the catalog, or footage for a whole team. Tell me what you need and you'll have a quote the same day."
        />
      </main>
      <Footer current="stock" />
      <PageMotion />
    </>
  );
}
