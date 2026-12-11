import { bindings, defineConfig, defineWorker } from "cf/config";

// Secrets are NOT declared here on purpose: set them once on the Worker in the
// Cloudflare dashboard (Settings > Variables and Secrets, type "Secret") and they
// stay attached across deploys. Needed: STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET,
// STRIPE_TAX_RATE_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, N8N_LEAD_WEBHOOK_SECRET.
export default defineConfig({
  accountId: "8edc4e0ac9386ff26ebba2cba8588816",
  worker: defineWorker({
    name: "alfa-website",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-10",
    compatibilityFlags: ["nodejs_compat"],
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      // Media files go straight to Cloudflare's asset server (fast, free, supports
      // video seeking). PNG and ICO stay on the app because app/ generates some of them.
      runWorkerFirst: [
        "/*",
        "!/_next/static/*",
        "!/*/_next/static/*",
        "!/*.mp4",
        "!/*.webm",
        "!/*.jpg",
        "!/*.jpeg",
        "!/*.webp",
        "!/*.svg",
      ],
    },
    env: {
      ASSETS: bindings.assets(),
      IMAGES: bindings.images(),
      R2_ACCOUNT_ID: bindings.text("8edc4e0ac9386ff26ebba2cba8588816"),
      R2_ORIGINALS_BUCKET: bindings.text("alfa-stock-originals"),
    },
  }),
});
