// Stock catalog: the single source of truth for what is for sale and what it costs.
// The checkout route prices every order from this file, never from the browser.
//
// SAMPLE DATA: titles, prices and placeholder scenes are stand-ins until real
// clips are uploaded. When an asset gets real files, add:
//   thumb:   "/stock/previews/<id>.jpg"   watermarked still (public)
//   preview: "/stock/previews/<id>.mp4"   watermarked 720p clip (public, video only)
// Full-resolution originals never go in /public: they live in private storage.

// City collections (one price for every asset in a city) are built but switched
// off until there's a set worth selling as a group. Flip to true to bring back the
// collections section, the cart's "switch to the collection" offer and checkout support.
export const COLLECTIONS_ENABLED = false;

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

export const ASSETS = [
  { id: "sd1", title: "Red Rock Sunrise Reveal", city: "sedona", kind: "video", duration: "0:20", mood: "sunrise", terrain: "mesa", desc: "Slow rise over the treeline to reveal sunlit red rock formations at first light." },
  { id: "sd2", title: "Golden Hour Orbit", city: "sedona", kind: "video", duration: "0:25", mood: "golden", terrain: "mesa", desc: "Slow orbit around a red rock formation in warm evening light." },
  { id: "sd3", title: "Uptown Sedona Wide Aerial", city: "sedona", kind: "video", duration: "0:20", mood: "midday", terrain: "mesatown", desc: "High, wide pass over town with the red rocks behind. No single business leads the frame." },
  { id: "sd4", title: "Oak Creek Canyon Corridor", city: "sedona", kind: "video", duration: "0:30", mood: "golden", terrain: "canyon", desc: "Forward flight following the creek through fall color between canyon walls." },
  { id: "sd5", title: "Monsoon Clouds Over the Red Rocks", city: "sedona", kind: "video", duration: "0:15", mood: "storm", terrain: "mesa", desc: "Storm clouds building over the skyline during monsoon season." },
  { id: "sd6", title: "Red Rock Panorama", city: "sedona", kind: "photo", mood: "midday", terrain: "mesa", desc: "Wide panoramic view of the Sedona skyline. Web and print ready." },
  { id: "sd7", title: "Sedona Sunset", city: "sedona", kind: "photo", mood: "dusk", terrain: "mesa", desc: "Red rocks under a clear sunset sky." },
  { id: "sd8", title: "Snow on the Red Rocks", city: "sedona", kind: "photo", mood: "snow", terrain: "mesa", desc: "Fresh winter snow on the red rock formations." },
  { id: "cw1", title: "Old Town Overhead Pass", city: "cottonwood", kind: "video", duration: "0:25", mood: "golden", terrain: "town", desc: "High overhead pass along Old Town at golden hour, wide enough that no storefront leads the frame." },
  { id: "cw2", title: "Verde River Greenway", city: "cottonwood", kind: "video", duration: "0:30", mood: "midday", terrain: "river", desc: "Low, smooth flight following the Verde River through the cottonwood trees." },
  { id: "cw3", title: "Valley Sunrise Over Cottonwood", city: "cottonwood", kind: "photo", mood: "sunrise", terrain: "hills", desc: "Morning light across the valley with Mingus Mountain behind." },
  { id: "cw4", title: "River Bend at Golden Hour", city: "cottonwood", kind: "photo", mood: "golden", terrain: "river", desc: "Warm light on a slow bend of the Verde River." },
  { id: "cl1", title: "Clarkdale Hillside Overview", city: "clarkdale", kind: "video", duration: "0:20", mood: "midday", terrain: "town", desc: "Wide overview of the historic hillside town and the valley beyond." },
  { id: "cl2", title: "Morning Fog Over Clarkdale", city: "clarkdale", kind: "video", duration: "0:15", mood: "fog", terrain: "hills", desc: "Low fog lifting off the valley floor at sunrise." },
  { id: "cl3", title: "Mingus Mountain Backdrop", city: "clarkdale", kind: "photo", mood: "dusk", terrain: "hills", desc: "Mingus Mountain at dusk above the Clarkdale hills." },
  { id: "cl4", title: "Clarkdale Rooftops at Dusk", city: "clarkdale", kind: "photo", mood: "dusk", terrain: "town", desc: "Rooftops and streets as the town lights come on." },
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
