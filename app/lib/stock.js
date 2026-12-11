// Stock catalog: the single source of truth for what is for sale and what it costs.
// The checkout route prices every order from this file, never from the browser.
//
// Each asset with real files carries:
//   thumb:    "/stock/<id>.jpg"     watermarked preview image (public, served with the site)
//   preview:  "/stock/<id>.mp4"     watermarked 720p clip (video only)
//   original: "<key>"              key in the PRIVATE originals bucket (alfa-stock-originals)
//   file:     "<download name>"    what the buyer's download is called
//   badge / format                  short and long labels for the actual file (resolution, length)
//   tall: true                      portrait-shaped asset; previews show it whole instead of cropped
// Watermarked previews are made from the originals by the stock pipeline script.
// Full-resolution originals never go in /public or the previews bucket.

// City collections (one price for every asset in a city) are built but switched
// off until there's a set worth selling as a group. Flip to true to bring back the
// collections section, the cart's "switch to the collection" offer and checkout support.
export const COLLECTIONS_ENABLED = false;

// While false, /stock shows a "coming soon" page and /api/checkout refuses orders.
// Flip to true once the real catalog is in and Stripe live keys are set on the Worker.
export const STORE_OPEN = false;

export const PRICES = {
  video: { standard: 79, extended: 249 },
  photo: { standard: 39, extended: 119 },
};

export const LICENSES = {
  standard: {
    label: "Standard",
    short: "Your own website, social, listings and videos",
    points: [
      "Your own website, social media, listings, presentations and video projects",
      "One business or organization, unlimited projects",
      ...(COLLECTIONS_ENABLED ? ["Included with every city collection"] : []),
    ],
  },
  extended: {
    label: "Extended",
    short: "Adds paid ads, broadcast and client work",
    points: [
      "Everything in Standard",
      "Paid ad campaigns, broadcast and TV",
      "Client work: use it in projects you make for others",
    ],
  },
};

export const LICENSE_LIMITS =
  "Neither license allows reselling or redistributing the files, use in a logo or trademark, or listing them as stock elsewhere. ALFA Drone Solutions LLC keeps ownership and copyright.";

export const CITIES = {
  sedona: { name: "Sedona", bundle: 299 },
  cottonwood: { name: "Old Town Cottonwood", bundle: 169 },
  clarkdale: { name: "Clarkdale", bundle: 169 },
};

// TEST CATALOG (Dec 2026): Turner's first real files, to see the store with real media.
// Titles and prices are placeholders he expects to replace.
export const ASSETS = [
  { id: "sd01", title: "Coffee Pot Rock in the Clouds", city: "sedona", kind: "video", duration: "0:13", badge: "Vertical HD video · 0:13", format: "Vertical HD video (1080×1920)", tall: true, desc: "Coffee Pot Rock rising out of low storm clouds over West Sedona. Shot vertical for Reels, TikTok and Shorts.", thumb: "/stock/sd01.jpg", preview: "/stock/sd01.mp4", original: "video/Sedona_coffeepot.mp4", file: "ALFA-Coffee-Pot-Rock-in-the-Clouds.mp4" },
  { id: "sd02", title: "Fog on the Red Rock Cliffs", city: "sedona", kind: "photo", badge: "Full-res photo · vertical", format: "Full-resolution photo (3711×5566)", tall: true, desc: "Storm fog pouring over sheer red rock cliffs, framed by juniper branches.", thumb: "/stock/sd02.jpg", original: "photo/Portrait-2.jpg", file: "ALFA-Fog-on-the-Red-Rock-Cliffs.jpg" },
  { id: "sd03", title: "Storm Clouds Over the Sedona Spires", city: "sedona", kind: "photo", badge: "Full-res photo · 33 MP", format: "Full-resolution photo (7008×4672)", desc: "Red rock spires half hidden in low cloud after a winter storm.", thumb: "/stock/sd03.jpg", original: "photo/Portrait-5.jpg", file: "ALFA-Storm-Clouds-Over-the-Sedona-Spires.jpg" },
  { id: "sd04", title: "Sugar Loaf Loop Trailhead", city: "sedona", kind: "photo", badge: "Full-res photo · vertical", format: "Full-resolution photo (4672×7008)", tall: true, desc: "Wooden trail sign for Sugar Loaf Loop and the summit, with red rock in the fog behind.", thumb: "/stock/sd04.jpg", original: "photo/Portrait-7.jpg", file: "ALFA-Sugar-Loaf-Loop-Trailhead.jpg" },
  { id: "sd05", title: "Clouds Settling Over Sedona", city: "sedona", kind: "photo", badge: "Full-res photo · 33 MP", format: "Full-resolution photo (7008×4672)", desc: "Wide view of the red rock skyline under a lid of storm cloud, green desert below.", thumb: "/stock/sd05.jpg", original: "photo/Portrait-8.jpg", file: "ALFA-Clouds-Settling-Over-Sedona.jpg" },
  { id: "sd06", title: "Agave Under a Stormy Sky", city: "sedona", kind: "photo", badge: "Full-res photo · 33 MP", format: "Full-resolution photo (7008×4672)", desc: "Blue-green agave in the foreground with grey storm sky and distant mesas.", thumb: "/stock/sd06.jpg", original: "photo/Portrait-9.jpg", file: "ALFA-Agave-Under-a-Stormy-Sky.jpg" },
  { id: "sd07", title: "Agave Close-Up, Sedona", city: "sedona", kind: "photo", badge: "Full-res photo · vertical", format: "Full-resolution photo (4672×7008)", tall: true, desc: "Close, low view of an agave's spiked leaves on red soil.", thumb: "/stock/sd07.jpg", original: "photo/Portrait-10.jpg", file: "ALFA-Agave-Close-Up-Sedona.jpg" },
  { id: "sd08", title: "Red Rock Trail and Prickly Pear", city: "sedona", kind: "photo", badge: "Full-res photo · vertical", format: "Full-resolution photo (3460×5190)", tall: true, desc: "Red slickrock trail winding through juniper, with prickly pear cactus in front.", thumb: "/stock/sd08.jpg", original: "photo/Portrait-13.jpg", file: "ALFA-Red-Rock-Trail-and-Prickly-Pear.jpg" },
];

export const ASSET_BY_ID = Object.fromEntries(ASSETS.map((a) => [a.id, a]));

export const cityAssets = (city) => ASSETS.filter((a) => a.city === city);

// Sum of a city's assets bought one by one at the Standard license.
export const cityValue = (city) => cityAssets(city).reduce((n, a) => n + PRICES[a.kind].standard, 0);

// Cart lines are { id, license } for one asset or { bundle: city } for a collection.
export function linePrice(line) {
  if (line.bundle) return CITIES[line.bundle]?.bundle ?? 0;
  const a = ASSET_BY_ID[line.id];
  return a ? PRICES[a.kind][line.license] ?? 0 : 0;
}

// Drops unknown items and duplicates, and Standard items already inside a collection.
// Used by the cart in the browser and again by the checkout route on the server.
export function normalizeCart(lines) {
  if (!Array.isArray(lines)) return [];
  const bundles = new Set();
  if (COLLECTIONS_ENABLED)
    for (const l of lines) if (l && typeof l.bundle === "string" && CITIES[l.bundle]) bundles.add(l.bundle);
  const seen = new Set();
  const out = [...bundles].map((b) => ({ bundle: b }));
  for (const l of lines) {
    if (!l || typeof l.id !== "string") continue;
    const a = ASSET_BY_ID[l.id];
    const license = l.license === "extended" ? "extended" : "standard";
    if (!a || seen.has(a.id)) continue;
    if (license === "standard" && bundles.has(a.city)) continue;
    seen.add(a.id);
    out.push({ id: a.id, license });
  }
  return out;
}

export const cartTotal = (lines) => lines.reduce((n, l) => n + linePrice(l), 0);

export const money = (n) => "$" + n.toLocaleString("en-US");

// Compact cart for Stripe session metadata, read back after payment: "sd2:e,cw3:s,B:sedona".
export const encodeCart = (lines) =>
  lines.map((l) => (l.bundle ? `B:${l.bundle}` : `${l.id}:${l.license === "extended" ? "e" : "s"}`)).join(",");

export const decodeCart = (str) =>
  normalizeCart(
    String(str || "")
      .split(",")
      .filter(Boolean)
      .map((part) => {
        const [a, b] = part.split(":");
        return a === "B" ? { bundle: b } : { id: a, license: b === "e" ? "extended" : "standard" };
      })
  );

// Every file an order entitles the buyer to, with collections expanded.
export const orderFiles = (lines) =>
  lines.flatMap((l) =>
    l.bundle ? cityAssets(l.bundle).map((a) => ({ asset: a, license: "standard" })) : [{ asset: ASSET_BY_ID[l.id], license: l.license }]
  );
