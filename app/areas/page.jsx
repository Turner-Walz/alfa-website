import Link from "next/link";
import Hud from "../components/Hud";
import PageMotion from "../components/PageMotion";
import { ContactSection, Footer } from "../components/sections";
import { Eyebrow, ParallaxImage, SecHead } from "../components/ui";
import { LIVE_AREAS } from "../lib/areas";
import { OPEN_GRAPH } from "../lib/site";

const TITLE = "Areas Served: Sedona, Cottonwood, Cornville & Northern AZ";
const DESCRIPTION =
  "Where ALFA Drone Solutions works: Sedona, Cottonwood, Cornville and the Verde Valley, plus Prescott, Flagstaff and Phoenix. See local work and get a quote.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/areas" },
  openGraph: { ...OPEN_GRAPH, images: ["/og-image.jpg"], title: TITLE, description: DESCRIPTION, url: "/areas" },
};

const SECTIONS = [
  { id: "top", label: "intro" },
  { id: "towns", label: "towns" },
  { id: "contact", label: "contact" },
];

export default function AreasPage() {
  return (
    <>
      <Hud label="areas" sections={SECTIONS} />
      <main id="main">
        <section id="top" className="dark px" style={{ paddingTop: 170, paddingBottom: 90 }}>
          <div className="wrap grid" style={{ gap: 28 }}>
            <Eyebrow items={[{ text: "areas served" }, { text: "based in cornville, az", teal: true }]} />
            <h1 className="display" style={{ fontSize: "clamp(44px,7.4vw,112px)", lineHeight: 0.9, letterSpacing: "-0.04em", maxWidth: "13ch", textWrap: "balance" }}>
              Local to the Verde Valley
            </h1>
            <p style={{ margin: 0, fontSize: 19, lineHeight: 1.55, color: "var(--muted-d1)", maxWidth: "52ch", textWrap: "pretty" }}>
              Every town here flies differently and sells differently. Pick yours to see local work and what to know before a shoot.
            </p>
          </div>
        </section>

        <section id="towns" className="paper px" style={{ paddingTop: 90, paddingBottom: 110 }}>
          <div className="wrap grid" style={{ gap: 44 }}>
            <SecHead label="02 / towns" />
            <div className="auto-grid" style={{ "--min": "300px", gap: 20 }}>
              {LIVE_AREAS.map((a) => (
                <Link key={a.slug} data-path href={`/areas/${a.slug}`} className="path">
                  <span className="path-media">
                    <ParallaxImage src={a.img} alt={a.alt} sizes="(max-width: 760px) 100vw, 440px" />
                  </span>
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(11,12,14,0.2) 0%, rgba(11,12,14,0.88) 76%)" }} />
                  <div className="path-body">
                    <h2 className="display" style={{ fontSize: "clamp(28px,3.2vw,42px)", lineHeight: 0.98, letterSpacing: "-0.03em" }}>{a.name}</h2>
                    <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55, color: "#c5c2bb", maxWidth: "34ch" }}>{a.card}</p>
                    <span className="mono" style={{ fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase" }}>
                      see {a.name} <span className="path-arrow">→</span>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
            <p style={{ margin: 0, fontSize: 17, lineHeight: 1.6, color: "var(--muted-l1)", maxWidth: "58ch" }}>
              Also working in Clarkdale, Camp Verde, Prescott, Prescott Valley, Flagstaff and Phoenix, and anywhere else in Arizona by request.
            </p>
          </div>
        </section>

        <ContactSection
          quoteline="get a quote"
          label="03 / request a quote"
          heading="Where's the shoot?"
          body="Send the address and what you're picturing. I'll check the airspace and the location and send you a price in writing."
        />
      </main>
      <Footer />
      <PageMotion />
    </>
  );
}
