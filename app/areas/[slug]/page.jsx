import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import HelpSplit from "../../components/HelpSplit";
import Hud from "../../components/Hud";
import LazyVideo from "../../components/LazyVideo";
import PageMotion from "../../components/PageMotion";
import VideoModal from "../../components/VideoModal";
import { ContactSection, Faq, Footer, posterSrc } from "../../components/sections";
import { Eyebrow, JsonLd, ParallaxImage, SecHead, Split } from "../../components/ui";
import { AREAS, LIVE_AREAS, getArea } from "../../lib/areas";
import { OPEN_GRAPH, SITE_NAME, SITE_URL } from "../../lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => AREAS.map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }) {
  const area = getArea((await params).slug);
  if (!area) return {};
  const url = `/areas/${area.slug}`;
  return {
    title: area.title,
    description: area.description,
    alternates: { canonical: url },
    robots: area.draft ? { index: false } : undefined,
    openGraph: { ...OPEN_GRAPH, images: [area.img || "/og-image.jpg"], title: area.title, description: area.description, url },
  };
}

const SECTIONS = [
  { id: "top", label: "intro" },
  { id: "help", label: "choose one" },
  { id: "services", label: "what i do" },
  { id: "work", label: "work" },
  { id: "flying", label: "flying here" },
  { id: "faq", label: "faq" },
  { id: "contact", label: "contact" },
];

const schemaFor = (area) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: `Drone media and documentation in ${area.name}, AZ`,
      description: area.description,
      url: `${SITE_URL}/areas/${area.slug}`,
      provider: { "@type": "ProfessionalService", name: SITE_NAME, url: SITE_URL },
      areaServed: { "@type": "Place", name: `${area.name}, Arizona` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Areas", item: `${SITE_URL}/areas` },
        { "@type": "ListItem", position: 2, name: area.name, item: `${SITE_URL}/areas/${area.slug}` },
      ],
    },
  ],
});

export default async function AreaPage({ params }) {
  const area = getArea((await params).slug);
  if (!area) notFound();
  const hasWork = area.videos.length > 0;
  const sections = hasWork ? SECTIONS : SECTIONS.filter((s) => s.id !== "work");
  const num = (id) => String(sections.findIndex((s) => s.id === id) + 1).padStart(2, "0");
  const others = LIVE_AREAS.filter((a) => a.slug !== area.slug);

  return (
    <>
      <JsonLd data={schemaFor(area)} />
      <Hud label={area.slug} sections={sections} />
      <main id="main">
        <section id="top" className="dark px" style={{ paddingTop: 160, paddingBottom: 90 }}>
          <div className="wrap auto-grid" style={{ "--min": "320px", gap: 56, alignItems: "center" }}>
            <div className="grid" style={{ gap: 26 }}>
              <Eyebrow items={[{ text: `${area.name}, az` }, { text: "media · documentation", teal: true }]} />
              <h1 className="display" style={{ fontSize: "clamp(40px,5.4vw,84px)", lineHeight: 0.93, letterSpacing: "-0.035em", maxWidth: "13ch", textWrap: "balance" }}>
                {area.heading}
              </h1>
              <p style={{ margin: 0, fontSize: 18, lineHeight: 1.6, color: "var(--muted-d1)", maxWidth: "48ch", textWrap: "pretty" }}>{area.intro}</p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a data-magnet href="#contact" className="pill pill-solid">get a quote ●</a>
                <a href="#help" className="pill pill-line">choose a route ↓</a>
              </div>
            </div>
            {area.img && (
              <div className="frame" style={{ height: "clamp(280px,40vw,500px)", border: "1px solid var(--ink-line)" }}>
                <Image src={area.img} alt={area.alt} fill preload fetchPriority="high" sizes="(max-width: 760px) 100vw, 620px" style={{ objectFit: "cover" }} />
              </div>
            )}
          </div>
        </section>

        <HelpSplit bodies={area.paths} />

        <section id="services" className="paper px" style={{ paddingTop: 10, paddingBottom: 90 }}>
          <div className="wrap grid" style={{ gap: 44 }}>
            <SecHead label={`${num("services")} / what i do in ${area.name}`} />
            <p style={{ margin: 0, fontSize: "clamp(20px,2vw,27px)", lineHeight: 1.35, letterSpacing: "-0.015em", maxWidth: "38ch", textWrap: "pretty" }}>{area.jobsIntro}</p>
            <div className="auto-grid hairline-grid" style={{ "--min": "360px" }}>
              {area.jobs.map(([kind, title, body]) => (
                <div key={title} className="grid" style={{ padding: "34px 30px", gap: 13, alignContent: "start" }}>
                  <span className={`micro ${kind === "media" ? "c-orange-l" : "c-teal-l"}`}>{kind}</span>
                  <h2 className="display" style={{ fontSize: 24, letterSpacing: "-0.02em" }}>{title}</h2>
                  <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "var(--muted-l1)", maxWidth: "50ch" }}>{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {hasWork && (
          <section id="work" className="paper px" style={{ paddingTop: 10, paddingBottom: 110 }}>
            <div className="wrap grid" style={{ gap: 40 }}>
              <SecHead label={`${num("work")} / filmed in ${area.name}`} />
              <div className="auto-grid" style={{ "--min": "300px", gap: 22, alignItems: "start" }}>
                {area.videos.map((v) => (
                  <button key={v.id} type="button" className="item" data-yt={v.id} data-yt-title={v.title} data-yt-vertical={v.vertical ? "1" : undefined}>
                    <span data-reveal className="frame" style={{ height: 300, background: "var(--ink)" }}>
                      <ParallaxImage src={v.img} alt={v.title} sizes="(max-width: 760px) 100vw, 620px" />
                      <span className="shade" />
                      <span className="play" />
                      {v.vertical && <span className="badge">vertical</span>}
                    </span>
                    <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: "-0.01em" }}>{v.title}</span>
                    <span className="mono" style={{ fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--muted-l2)" }}>{v.meta}</span>
                  </button>
                ))}
                {area.clip && (
                  <div className="grid" style={{ gap: 12 }}>
                    <div data-reveal className="svc-media" style={{ height: 300, border: "none" }}>
                      <LazyVideo src={area.clip.src} poster={posterSrc(area.clip.poster)} label={area.clip.label} />
                    </div>
                    <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: "-0.01em" }}>{area.clip.title}</span>
                    <span className="mono" style={{ fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--muted-l2)" }}>{area.clip.meta}</span>
                  </div>
                )}
                {area.quote && (
                  <figure className="review" style={area.videos.length > 2 ? { gridColumn: "1 / -1" } : { minHeight: 300 }}>
                    <div className="grid" style={{ gap: 14 }}>
                      <span className="c-orange" style={{ letterSpacing: "0.12em", fontSize: 15 }} aria-label="5 out of 5 stars">★★★★★</span>
                      <blockquote style={{ margin: 0, fontSize: 19, lineHeight: 1.45, letterSpacing: "-0.01em", textWrap: "pretty" }}>&ldquo;{area.quote.q}&rdquo;</blockquote>
                    </div>
                    <figcaption><span className="micro" style={{ color: "var(--muted-l2)" }}>{area.quote.by}</span></figcaption>
                  </figure>
                )}
              </div>
            </div>
          </section>
        )}

        <section id="flying" className="dark px" style={{ paddingTop: 100, paddingBottom: 100 }}>
          <div className="wrap auto-grid" style={{ "--min": "320px", gap: 56, alignItems: "start" }}>
            <div className="grid" style={{ gap: 22 }}>
              <span className="label c-orange">{num("flying")} / flying here</span>
              <Split style={{ fontSize: "clamp(32px,4.2vw,60px)", lineHeight: 0.96, letterSpacing: "-0.035em", maxWidth: "13ch" }}>{area.flyingTitle}</Split>
            </div>
            <ul className="grid" style={{ margin: 0, padding: 0, listStyle: "none" }}>
              {area.flying.map((f) => (
                <li key={f} style={{ padding: "24px 0", borderTop: "1px solid var(--ink-line)", fontSize: 17, lineHeight: 1.6, color: "var(--muted-d1)", textWrap: "pretty" }}>{f}</li>
              ))}
            </ul>
          </div>
        </section>

        <div className="paper" style={{ paddingTop: 100 }}>
          <Faq items={area.faq} label={`${num("faq")} / faq`} />
        </div>

        <ContactSection
          quoteline="get a quote"
          label={`${num("contact")} / request a quote`}
          heading={`Got a project in ${area.name}?`}
          body="Send the address and what you need filmed, mapped or tracked. I'll check the location and send you a price in writing before anything is booked."
        />
        <nav aria-label="Other areas" className="paper px" style={{ paddingTop: 56 }}>
          <div className="wrap footer-links" style={{ justifyContent: "center" }}>
            {others.map((o) => <Link key={o.slug} href={`/areas/${o.slug}`}>{o.name}</Link>)}
            <Link href="/areas">All areas</Link>
          </div>
        </nav>
      </main>
      <Footer />
      <VideoModal />
      <PageMotion />
    </>
  );
}
