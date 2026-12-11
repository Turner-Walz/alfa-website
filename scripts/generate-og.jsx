// Generates the static Open Graph share images (app/*/opengraph-image.png).
// Run after changing a background or headline:  npm run og
// Static files work the same on any host and cost nothing per request.
import React from "react";
import { ImageResponse } from "next/og";
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const OG_SIZE = { width: 1200, height: 630 };
const root = process.cwd();

const PAGES = [
  {
    route: "media",
    background: "og/media-bg.jpg",
    label: "Media",
    title: "Content that elevates your brand",
    alt: "ALFA Drone Solutions, drone media: FPV fly-throughs, listings, events and brand content",
  },
  {
    route: "construction",
    background: "og/construction-bg.jpg",
    label: "Documentation",
    title: "A record of every change on site",
    alt: "ALFA Drone Solutions, construction progress documentation, land documentation and RTK mapping",
  },
];

const fontFile = join(root, "node_modules/@fontsource/archivo/files/archivo-latin-800-normal.woff");

export async function renderOg({ background, label, title }) {
  const [bg, font] = await Promise.all([readFile(join(root, "public", background)), readFile(fontFile)]);
  const src = `data:image/jpeg;base64,${bg.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#0b0c0e" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" width={1200} height={630} style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630, objectFit: "cover" }} />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            background: "linear-gradient(180deg, rgba(11,12,14,0.55) 0%, rgba(11,12,14,0.92) 100%)",
          }}
        />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 64, gap: 22, width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 22, letterSpacing: 4, textTransform: "uppercase", color: "#8e8b84" }}>
            <div style={{ width: 12, height: 12, borderRadius: 99, background: "#f0a23a" }} />
            <span>ALFA Drone Solutions · {label}</span>
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: font ? "Archivo" : undefined,
              fontWeight: 800,
              fontSize: 84,
              lineHeight: 0.92,
              letterSpacing: -3,
              textTransform: "uppercase",
              color: "#f2f0ec",
              maxWidth: 1000,
            }}
          >
            {title}
          </div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: font ? [{ name: "Archivo", data: font, weight: 800, style: "normal" }] : undefined }
  );
}


for (const page of PAGES) {
  const res = await renderOg(page);
  const png = Buffer.from(await res.arrayBuffer());
  await writeFile(join(root, "app", page.route, "opengraph-image.png"), png);
  await writeFile(join(root, "app", page.route, "opengraph-image.alt.txt"), page.alt);
  console.log(`app/${page.route}/opengraph-image.png  ${png.length} bytes`);
}
