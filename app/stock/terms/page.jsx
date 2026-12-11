import { EMAIL, OPEN_GRAPH } from "../../lib/site";
import { Footer } from "../../components/sections";
import { LICENSES, PRICES, money } from "../../lib/stock";

const UPDATED = "December 10, 2026";

export const metadata = {
  title: "Stock License Terms",
  description: "License terms and refund policy for ALFA Drone Solutions stock photos and video.",
  alternates: { canonical: "/stock/terms" },
  openGraph: { ...OPEN_GRAPH, title: "Stock License Terms", url: "/stock/terms" },
};

const h2 = { fontSize: "1.25rem", fontWeight: 600, marginTop: 48, marginBottom: 12 };
const p = { marginBottom: 16 };
const ul = { margin: "0 0 16px", paddingLeft: 20, display: "grid", gap: 8 };

export default function StockTermsPage() {
  return (
    <>
      <main id="main" style={{ maxWidth: 680, margin: "0 auto", padding: "160px 24px 120px", lineHeight: 1.7 }}>
        <h1 style={{ fontSize: "clamp(2.25rem, 6vw, 3.5rem)", lineHeight: 1.1, marginBottom: 12 }}>Stock License Terms</h1>
        <p style={{ ...p, opacity: 0.6 }}>Last updated {UPDATED}</p>

        <p style={p}>
          These terms apply to every stock photo and video bought from alookfromabove.co. They are an agreement
          between you (the buyer, or the business you name at checkout) and ALFA Drone Solutions LLC, Cornville,
          Arizona (“ALFA”). Checking the license box at checkout and completing payment means you accept them.
        </p>

        <h2 style={h2}>1. What you get</h2>
        <p style={p}>
          For each file you buy, ALFA grants you a non-exclusive, non-transferable, worldwide license to use that
          file under the license level you chose. The license has no end date as long as you follow these terms.
          One license covers one person or one business or organization, for as many projects as you like.
        </p>

        <h2 style={h2}>2. Standard license</h2>
        <p style={p}>
          {money(PRICES.video.standard)} per video, {money(PRICES.photo.standard)} per photo. Covers:
        </p>
        <ul style={ul}>
          {LICENSES.standard.points.map((pt) => <li key={pt}>{pt}</li>)}
          <li>Organic (unpaid) posts and content you publish yourself</li>
        </ul>

        <h2 style={h2}>3. Extended license</h2>
        <p style={p}>
          {money(PRICES.video.extended)} per video, {money(PRICES.photo.extended)} per photo. Covers everything in
          Standard, plus:
        </p>
        <ul style={ul}>
          <li>Paid advertising on any platform</li>
          <li>Broadcast, streaming and TV</li>
          <li>Client work: projects you make for someone else, who may then use the finished project</li>
          <li>Printed products made to sell, up to 5,000 copies</li>
        </ul>
        <p style={p}>
          You can upgrade a Standard license to Extended later by paying the difference. Email{" "}
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a> with your order number.
        </p>

        <h2 style={h2}>4. What no license allows</h2>
        <ul style={ul}>
          <li>Reselling, sharing, sublicensing or giving away the files themselves, alone or in a collection</li>
          <li>Offering the files as stock, templates or downloads anywhere else</li>
          <li>Using a file in a logo, trademark or service mark</li>
          <li>Training AI or machine learning models with the files</li>
          <li>Any use that is unlawful, defamatory, or that suggests a place, business or person shown endorses you</li>
        </ul>
        <p style={p}>
          Editing, cropping, color grading and combining files with other footage is fine, as long as the result
          is used under your license.
        </p>

        <h2 style={h2}>5. Ownership and credit</h2>
        <p style={p}>
          ALFA keeps ownership and copyright of every file. You’re buying the right to use it, not the file’s
          copyright. Credit isn’t required, but “ALFA Drone Solutions LLC” or a tag of @alfa_drone.co is always
          appreciated.
        </p>

        <h2 style={h2}>6. People, property and brands</h2>
        <p style={p}>
          Stock files are aerial landscapes and places. They aren’t chosen to feature identifiable people, and no
          model or property releases are provided. If a file shows a building, business sign or brand and your use
          could suggest it endorses you, getting permission is your responsibility.
        </p>

        <h2 style={h2}>7. Delivery</h2>
        <p style={p}>
          After payment you get a confirmation page and an email with a download link for each file. Links expire
          after 7 days. Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> any time for a fresh link.
        </p>

        <h2 style={h2}>8. Refunds</h2>
        <p style={p}>Because files are delivered digitally and can’t be returned, sales are final, with these exceptions:</p>
        <ul style={ul}>
          <li>
            <strong>Problem with the file.</strong> If a file is damaged, won’t open, or doesn’t match its preview
            and description, tell us within 14 days. We’ll replace it, or refund it if we can’t.
          </li>
          <li>
            <strong>Duplicate purchase.</strong> If you bought the same file twice by mistake, we’ll refund the
            duplicate.
          </li>
          <li>
            <strong>Wrong license.</strong> If you chose Extended but only needed Standard, tell us within 14 days
            and we’ll refund the difference.
          </li>
        </ul>
        <p style={p}>
          Approved refunds go back to the original payment method. A refunded file’s license ends, and you must
          delete it.
        </p>

        <h2 style={h2}>9. Ending a license</h2>
        <p style={p}>
          If you break these terms, your license for the affected files ends automatically and you must stop using
          and delete them. Uses published before then under a valid license may stay up unless the break was
          reselling or redistributing the files.
        </p>

        <h2 style={h2}>10. Warranty and liability</h2>
        <p style={p}>
          ALFA confirms it owns the files and has the right to license them. Other than that, files are provided as
          is. ALFA’s total liability for any claim about a file is limited to the amount you paid for that file.
        </p>

        <h2 style={h2}>11. Taxes</h2>
        <p style={p}>Arizona transaction privilege tax is added to stock purchases at checkout as required.</p>

        <h2 style={h2}>12. Governing law and contact</h2>
        <p style={p}>
          These terms are governed by Arizona law. Questions, upgrades, custom licenses or exclusive rights:{" "}
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
      </main>
      <Footer />
    </>
  );
}
