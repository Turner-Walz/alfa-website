"use client";

import { useEffect } from "react";

// HoneyBook "ALFA Project Inquiry" lead form. Submissions land in HoneyBook as
// Inquiry projects and the visitor is sent to /thank-you (set in the form's settings).
const PID = "6b059527ac82d9537ae3bfd7";
const PLACEMENT = `hb-p-${PID}-1`;
const SCRIPT_SRC =
  "https://widget.honeybook.com/assets_users_production/websiteplacements/placement-controller.min.js";
const SCRIPT_ID = "hb-placement-controller";

export default function HoneyBookForm() {
  // HoneyBook's script scans the page for its placeholder once, when it loads.
  // Re-adding it on every mount makes the form appear after client-side navigation too.
  useEffect(() => {
    window._HB_ = window._HB_ || {};
    window._HB_.pid = PID;
    document.getElementById(SCRIPT_ID)?.remove();
    const s = document.createElement("script");
    s.id = SCRIPT_ID;
    s.type = "text/javascript";
    s.async = true;
    s.src = SCRIPT_SRC;
    document.body.appendChild(s);
  }, []);

  return (
    <div className="hb-embed" style={{ width: "100%", minHeight: 480 }}>
      <div className={PLACEMENT} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img height="1" width="1" alt="" style={{ display: "none" }} src={`https://www.honeybook.com/p.png?pid=${PID}`} />
    </div>
  );
}
