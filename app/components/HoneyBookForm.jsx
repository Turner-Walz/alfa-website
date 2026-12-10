"use client";

import { useEffect } from "react";

// HoneyBook "ALFA Project Inquiry" lead form. Submissions land in HoneyBook as
// Inquiry projects and the visitor is sent to /thank-you (set in the form's settings).
const PID = "6b059527ac82d9537ae3bfd7";
const PLACEMENT = `hb-p-${PID}-1`;
const SCRIPT_SRC =
  "https://widget.honeybook.com/assets_users_production/websiteplacements/placement-controller.min.js";
const SCRIPT_ID = "hb-placement-controller";

// HoneyBook's script only initializes once per page load (it sets _HB_.ctrlLoaded) and
// remembers each form's iframe in _HB_.iframeElements. After a client-side navigation
// the old iframe is gone but still remembered, so the form would never redraw. On each
// mount we forget iframes that are no longer on the page and ask it to render again.
function renderForms() {
  const hb = window._HB_;
  if (!hb?.ctrlLoaded || !hb.userConfig || typeof hb.handleLeadForms !== "function") return false;
  const frames = hb.iframeElements || {};
  Object.keys(frames).forEach((id) => {
    if (!frames[id]?.isConnected) delete frames[id];
  });
  hb.handleLeadForms(hb.userConfig);
  return true;
}

export default function HoneyBookForm() {
  useEffect(() => {
    window._HB_ = window._HB_ || {};
    window._HB_.pid = PID;

    // Already loaded earlier in this visit: redraw directly.
    if (renderForms()) return;

    // First load: add the script once; it renders the form when its config arrives.
    if (!document.getElementById(SCRIPT_ID)) {
      const s = document.createElement("script");
      s.id = SCRIPT_ID;
      s.type = "text/javascript";
      s.async = true;
      s.src = SCRIPT_SRC;
      document.body.appendChild(s);
      return;
    }

    // Script tag exists but its config hasn't arrived yet: retry briefly.
    let tries = 0;
    const timer = setInterval(() => {
      tries += 1;
      if (renderForms() || tries > 40) clearInterval(timer);
    }, 250);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="hb-embed" style={{ width: "100%", minHeight: 480 }}>
      <div className={PLACEMENT} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img height="1" width="1" alt="" style={{ display: "none" }} src={`https://www.honeybook.com/p.png?pid=${PID}`} />
    </div>
  );
}
