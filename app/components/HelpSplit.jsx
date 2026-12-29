import Link from "next/link";
import DeferredImage from "./DeferredImage";

const PATHS = [
  {
    key: "media",
    href: "/media",
    img: "/media-card-sunset-flipped.jpg",
    alt: "Aerial sunset over a commercial building",
    label: "01 / media",
    color: "var(--orange)",
    title: "Make it look incredible",
    body: "Real estate photo and video, 3D tours, Airbnb brand videos, FPV fly-throughs, events, and content for small businesses.",
    cta: "view media",
  },
  {
    key: "documentation",
    href: "/construction",
    img: "/construction/progress.jpg",
    alt: "Aerial drone photo of a construction site in progress, Northern Arizona",
    label: "02 / documentation",
    color: "var(--teal)",
    title: "Know what changed",
    body: "Construction progress updates, land documentation, project completion, and maps and 3D models that track a site over time.",
    cta: "view documentation",
  },
];

const wordStyle = { display: "block", fontSize: "clamp(38px,7.4vw,104px)", lineHeight: 0.88, letterSpacing: "-0.04em" };

// "How can we help? Pick one below": the media / documentation split shared by the
// home page and the town pages. `bodies` swaps in local card copy by path key.
export default function HelpSplit({ bodies = {} }) {
  return (
    <section id="help" className="paper px" style={{ paddingTop: 110, paddingBottom: 100 }}>
      <div className="wrap grid" style={{ gap: 56 }}>
        <div data-wordpin style={{ display: "grid", placeItems: "center" }}>
          <h2 style={{ margin: 0, display: "grid", gap: 2, textAlign: "center", fontWeight: "inherit" }}>
            <span data-word className="display" style={wordStyle}>How can</span>
            <span data-word className="display c-orange-l" style={wordStyle}>We help?</span>
            <span data-word className="mono" style={{ fontSize: 11, letterSpacing: "0.24em", textTransform: "uppercase", color: "var(--muted-l2)", marginTop: 18, fontWeight: 400 }}>pick one below</span>
          </h2>
        </div>
        <div className="auto-grid" style={{ "--min": "300px", gap: 20 }}>
          {PATHS.map((p) => (
            <Link key={p.key} data-path href={p.href} className="path">
              <span className="path-media">
                <DeferredImage src={p.img} alt={p.alt} sizes="(max-width: 760px) 100vw, 640px" style={{ objectFit: "cover" }} />
              </span>
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(11,12,14,0.35) 0%, rgba(11,12,14,0.88) 72%)" }} />
              <div className="path-body">
                <span className="mono" style={{ fontSize: 15, fontWeight: 500, letterSpacing: "0.14em", textTransform: "uppercase", color: p.color }}>{p.label}</span>
                <h3 className="display" style={{ fontSize: "clamp(28px,3.4vw,44px)", lineHeight: 0.98, letterSpacing: "-0.03em" }}>{p.title}</h3>
                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55, color: "#c5c2bb", maxWidth: "38ch" }}>{bodies[p.key] || p.body}</p>
                <span className="mono" style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase" }}>
                  {p.cta} <span className="path-arrow">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
