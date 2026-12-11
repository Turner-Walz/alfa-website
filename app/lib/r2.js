import { AwsClient } from "aws4fetch";

// Signed, expiring download links for files in the private originals bucket.
// Server-only: the R2 keys never reach the browser. A link works for one file,
// for LINK_TTL seconds, and only for whoever has it.

export const LINK_TTL = 7 * 24 * 60 * 60; // 7 days, the longest an S3-style signed link allows

let client = null;
function r2() {
  const { R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY } = process.env;
  if (!R2_ACCOUNT_ID || !R2_ACCESS_KEY_ID || !R2_SECRET_ACCESS_KEY) return null;
  if (!client) client = new AwsClient({ accessKeyId: R2_ACCESS_KEY_ID, secretAccessKey: R2_SECRET_ACCESS_KEY, service: "s3", region: "auto" });
  return client;
}

export const r2Configured = () => Boolean(r2() && process.env.R2_ORIGINALS_BUCKET);

// Returns a signed GET URL that downloads `key` under the name `filename`, or null if R2 isn't set up.
export async function signedDownload(key, filename) {
  const c = r2();
  const bucket = process.env.R2_ORIGINALS_BUCKET;
  if (!c || !bucket || !key) return null;
  const path = key.split("/").map(encodeURIComponent).join("/");
  const url = new URL(`https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com/${bucket}/${path}`);
  url.searchParams.set("X-Amz-Expires", String(LINK_TTL));
  url.searchParams.set("response-content-disposition", `attachment; filename="${filename.replace(/[^\w.\- ]/g, "")}"`);
  const signed = await c.sign(new Request(url, { method: "GET" }), { aws: { signQuery: true } });
  return signed.url;
}
