import { LIVE_AREAS } from "./lib/areas";
import { SITE_URL } from "./lib/site";

export default function sitemap() {
  const lastModified = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/media`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/construction`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/stock`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/areas`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    ...LIVE_AREAS.map((a) => ({ url: `${SITE_URL}/areas/${a.slug}`, lastModified, changeFrequency: "monthly", priority: 0.8 })),
    { url: `${SITE_URL}/stock/terms`, lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];
}
