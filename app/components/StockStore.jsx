"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import StockScene from "./StockScene";
import { SecHead } from "./ui";
import { getLenis, prefersReducedMotion, refreshScroll } from "../lib/motion";
import {
  ASSETS,
  ASSET_BY_ID,
  CITIES,
  COLLECTIONS_ENABLED,
  LICENSES,
  PRICES,
  cartTotal,
  cityAssets,
  cityValue,
  linePrice,
  money,
  normalizeCart,
} from "../lib/stock";

const STORAGE_KEY = "alfa-stock-cart-v1";
const pad = (n) => String(n).padStart(2, "0");
const kindLabel = (a) => a.badge || (a.kind === "video" ? `4K video · ${a.duration}` : "Full-res photo");

// Real watermarked preview when the asset has one, drawn placeholder until then.
function Media({ asset, uid, playing }) {
  if (asset.preview && playing)
    return <video className="stock-scene" src={asset.preview} poster={asset.thumb} autoPlay muted loop playsInline />;
  if (asset.thumb) return <img className="stock-scene" src={asset.thumb} alt="" loading="lazy" />;
  return <StockScene asset={asset} uid={uid} />;
}

// Freezes page scroll (and Lenis) while an overlay is open, and restores focus after.
function useOverlay(open, focusRef) {
  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement;
    const lenis = getLenis();
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    focusRef.current?.focus();
    return () => {
      document.documentElement.style.overflow = "";
      lenis?.start();
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, [open, focusRef]);
}

export default function StockStore() {
  const [city, setCity] = useState("all");
  const [kind, setKind] = useState("all");
  const [cart, setCart] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [hover, setHover] = useState(null);
  const [previewId, setPreviewId] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState("");
  const toastTimer = useRef(0);

  // Restore the cart once on the client; server markup always starts empty.
  useEffect(() => {
    let saved = [];
    try {
      saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {}
    setCart(normalizeCart(saved)); // eslint-disable-line react-hooks/set-state-in-effect
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {}
  }, [cart, loaded]);

  const say = useCallback((msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2800);
  }, []);

  const hasBundle = (c) => cart.some((l) => l.bundle === c);
  const inCart = (id) => cart.some((l) => l.id === id) || hasBundle(ASSET_BY_ID[id].city);

  const addAsset = (id, license = "standard") => {
    const a = ASSET_BY_ID[id];
    if (license === "standard" && hasBundle(a.city)) return say(`Already in your ${CITIES[a.city].name} Collection`);
    const exists = cart.some((l) => l.id === id);
    setCart(normalizeCart(exists ? cart.map((l) => (l.id === id ? { id, license } : l)) : [...cart, { id, license }]));
    say(exists ? `Updated the license for ${a.title}` : `Added ${a.title}`);
  };
  const addBundle = (c) => {
    const dropped = cart.filter((l) => l.id && ASSET_BY_ID[l.id].city === c && l.license === "standard").length;
    setCart(normalizeCart([...cart, { bundle: c }]));
    say(`Added the ${CITIES[c].name} Collection${dropped ? `. ${dropped} item${dropped > 1 ? "s" : ""} already in it came out of your cart.` : ""}`);
  };
  const remove = (i) => setCart(cart.filter((_, j) => j !== i));
  const setLicense = (i, license) => setCart(normalizeCart(cart.map((l, j) => (j === i ? { ...l, license } : l))));

  const shown = useMemo(
    () => ASSETS.filter((a) => (city === "all" || a.city === city) && (kind === "all" || a.kind === kind)),
    [city, kind]
  );

  const pick = (setter, value) => {
    setter(value);
    requestAnimationFrame(refreshScroll);
  };

  return (
    <>
      {COLLECTIONS_ENABLED && (
      <section id="collections" className="paper px" style={{ paddingTop: 100, paddingBottom: 30 }}>
        <div className="wrap grid" style={{ gap: 34 }}>
          <SecHead label="01 / city collections">
            <span className="aside" style={{ color: "var(--muted-l1)" }}>every asset in a city, one price</span>
          </SecHead>
          <div className="auto-grid" style={{ "--min": "280px", gap: 18 }}>
            {Object.entries(CITIES).map(([key, c]) => {
              const items = cityAssets(key);
              const vids = items.filter((a) => a.kind === "video").length;
              const on = hasBundle(key);
              return (
                <article key={key} className="stock-bundle">
                  <div className="stock-bundle-media">
                    <Media asset={items[0]} uid="b" />
                    <span className="shade" />
                  </div>
                  <div className="stock-bundle-body">
                    <span className="label c-orange">{pad(items.length)} assets · {vids} video · {items.length - vids} photo</span>
                    <h3 className="display">{c.name}</h3>
                    <div className="stock-bundle-row">
                      <span className="stock-bundle-price">
                        {money(c.bundle)} <s>{money(cityValue(key))}</s>
                      </span>
                      <button type="button" className="pill pill-solid stock-btn" disabled={on} onClick={() => addBundle(key)}>
                        {on ? "in cart ●" : "add collection ●"}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      )}

      <section id="catalog" className="paper px" style={{ paddingTop: COLLECTIONS_ENABLED ? 70 : 100, paddingBottom: 120 }}>
        <div className="wrap">
          <SecHead label={`${COLLECTIONS_ENABLED ? "02" : "01"} / catalog`} style={{ marginBottom: 34 }}>
            <span className="aside" style={{ color: "var(--muted-l1)" }}>click any clip to preview it</span>
          </SecHead>
          <div className="stock-filters">
            {[["all", "all locations"], ...Object.entries(CITIES).filter(([k]) => ASSETS.some((a) => a.city === k)).map(([k, c]) => [k, c.name])].map(([k, label]) => (
              <button key={k} type="button" className={city === k ? "filter is-on" : "filter"} aria-pressed={city === k} onClick={() => pick(setCity, k)}>
                {label}
              </button>
            ))}
            <span className="stock-filter-rule" />
            {[["all", "all"], ["video", "video"], ["photo", "photos"]].map(([k, label]) => (
              <button key={k} type="button" className={kind === k ? "filter is-on" : "filter"} aria-pressed={kind === k} onClick={() => pick(setKind, k)}>
                {label}
              </button>
            ))}
            <span className="mono" aria-live="polite" style={{ marginLeft: 8, fontSize: 11, letterSpacing: "0.1em", color: "var(--muted-l2)" }}>
              {pad(shown.length)} / {pad(ASSETS.length)}
            </span>
          </div>
          <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(min(280px,100%),1fr))", gap: "34px 22px" }}>
            {shown.map((a) => {
              const on = inCart(a.id);
              return (
                <article key={a.id} className="stock-item">
                  <button
                    type="button"
                    className={`stock-thumb${a.kind === "video" ? " is-video" : ""}`}
                    aria-label={`Preview ${a.title}`}
                    onClick={() => setPreviewId(a.id)}
                    onMouseEnter={() => a.kind === "video" && setHover(a.id)}
                    onMouseLeave={() => setHover(null)}
                    onFocus={() => a.kind === "video" && setHover(a.id)}
                    onBlur={() => setHover(null)}
                  >
                    <Media asset={a} uid="c" playing={hover === a.id} />
                    {a.kind === "video" && <span className="play" />}
                    <span className="badge">{kindLabel(a)}</span>
                  </button>
                  <div className="stock-item-row">
                    <div className="grid" style={{ gap: 6 }}>
                      <span className="stock-item-title">{a.title}</span>
                      <span className="micro" style={{ color: "var(--muted-l2)" }}>{CITIES[a.city].name}</span>
                    </div>
                    <div className="stock-item-buy">
                      <span className="stock-price">{money(PRICES[a.kind].standard)}</span>
                      <button
                        type="button"
                        className={on ? "filter is-on" : "filter"}
                        aria-label={`${on ? "In cart:" : "Add"} ${a.title}`}
                        onClick={() => (on ? setCartOpen(true) : addAsset(a.id))}
                      >
                        {on ? "in cart" : "add +"}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <button type="button" className="pill pill-solid stock-cart-fab" onClick={() => setCartOpen(true)} aria-label={`Open cart, ${cart.length} items`}>
        cart <span className="stock-count">{cart.length}</span>
      </button>

      {previewId && (
        <Preview
          asset={ASSET_BY_ID[previewId]}
          line={cart.find((l) => l.id === previewId)}
          bundled={hasBundle(ASSET_BY_ID[previewId].city)}
          onClose={() => setPreviewId(null)}
          onAdd={(license) => {
            addAsset(previewId, license);
            setPreviewId(null);
          }}
          onBundle={(c) => {
            addBundle(c);
            setPreviewId(null);
          }}
        />
      )}

      <Cart
        open={cartOpen}
        cart={cart}
        onClose={() => setCartOpen(false)}
        onRemove={remove}
        onLicense={setLicense}
        onSwap={addBundle}
      />

      <div className={`stock-toast${toast ? " is-on" : ""}`} role="status" aria-live="polite">{toast}</div>
    </>
  );
}

function Preview({ asset, line, bundled, onClose, onAdd, onBundle }) {
  const closeRef = useRef(null);
  const [license, setLicense] = useState(line?.license || "standard");
  useOverlay(true, closeRef);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  const count = cityAssets(asset.city).length;
  const animate = asset.kind === "video" && !prefersReducedMotion();

  return (
    <div className="yt-modal" role="dialog" aria-modal="true" aria-label={asset.title} onClick={(e) => e.target === e.currentTarget && onClose()} data-lenis-prevent>
      <div className="yt-box stock-preview">
        <div className="yt-head">
          <span>{asset.title}</span>
          <button ref={closeRef} type="button" className="yt-close" onClick={onClose}>close ✕</button>
        </div>
        <div className="stock-preview-grid">
          <div className={`stock-preview-media${animate ? " is-playing" : ""}${asset.tall ? " is-tall" : ""}`}>
            <Media asset={asset} uid="p" playing />
            <span className="badge">{asset.kind === "video" ? "preview · 720p watermarked" : "preview · watermarked"}</span>
          </div>
          <div className="stock-preview-info">
            <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: "var(--muted-d1)" }}>{asset.desc}</p>
            <span className="micro" style={{ color: "var(--muted-d2)" }}>{CITIES[asset.city].name} · {asset.format || kindLabel(asset)}</span>
            <fieldset className="stock-licenses">
              <legend className="label c-orange">license</legend>
              {Object.entries(LICENSES).map(([k, l]) => (
                <label key={k} className={`stock-license${license === k ? " is-on" : ""}`}>
                  <input type="radio" name="license" value={k} checked={license === k} onChange={() => setLicense(k)} />
                  <span className="grid" style={{ gap: 4 }}>
                    <span className="stock-license-top">
                      <span>{l.label}</span>
                      <span>{money(PRICES[asset.kind][k])}</span>
                    </span>
                    <span style={{ fontSize: 14, color: "var(--muted-d2)" }}>{l.short}</span>
                  </span>
                </label>
              ))}
            </fieldset>
            <button type="button" className="pill pill-solid stock-btn" onClick={() => onAdd(license)}>
              {line ? "update cart ●" : "add to cart ●"}
            </button>
            {!COLLECTIONS_ENABLED ? null : bundled ? (
              <span className="micro" style={{ color: "var(--muted-d2)" }}>Included in your {CITIES[asset.city].name} Collection with a Standard license.</span>
            ) : (
              <p style={{ margin: 0, fontSize: 14, color: "var(--muted-d1)" }}>
                Part of the {CITIES[asset.city].name} Collection: all {count} for {money(CITIES[asset.city].bundle)}.{" "}
                <button type="button" className="link-under" style={{ color: "var(--orange)" }} onClick={() => onBundle(asset.city)}>
                  add the collection
                </button>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Cart({ open, cart, onClose, onRemove, onLicense, onSwap }) {
  const closeRef = useRef(null);
  const [business, setBusiness] = useState("");
  const [agree, setAgree] = useState(false);
  const [status, setStatus] = useState({ state: "idle", msg: "" });
  useOverlay(open, closeRef);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const total = cartTotal(cart);

  // Offer a city collection once the single items from that city add up to half its price.
  const suggestions = !COLLECTIONS_ENABLED ? [] : Object.entries(CITIES)
    .filter(([c]) => !cart.some((l) => l.bundle === c))
    .map(([c, info]) => {
      const lines = cart.filter((l) => l.id && ASSET_BY_ID[l.id].city === c && l.license === "standard");
      const sum = lines.reduce((n, l) => n + linePrice(l), 0);
      return { c, info, count: lines.length, sum };
    })
    .filter((s) => s.count >= 2 && s.sum >= s.info.bundle * 0.5);

  const checkout = async () => {
    if (!agree) return setStatus({ state: "error", msg: "Accept the license to continue." });
    setStatus({ state: "sending", msg: "" });
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cart, business, agree }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.url) {
        window.location.href = data.url;
        return;
      }
      setStatus({
        state: "error",
        msg:
          data.error === "not_configured"
            ? "Checkout isn't switched on yet. Email hello@alookfromabove.co to buy these files."
            : "Checkout didn't start. Try again, or email hello@alookfromabove.co.",
      });
    } catch {
      setStatus({ state: "error", msg: "Checkout didn't start. Try again, or email hello@alookfromabove.co." });
    }
  };

  return (
    <>
      <div className={`stock-scrim${open ? " is-on" : ""}`} onClick={onClose} />
      <aside className={`stock-drawer${open ? " is-on" : ""}`} aria-label="Cart" aria-hidden={!open} inert={!open} data-lenis-prevent>
        <div className="yt-head">
          <span>cart · {pad(cart.length)}</span>
          <button ref={closeRef} type="button" className="yt-close" onClick={onClose}>close ✕</button>
        </div>
        <div className="stock-drawer-body">
          {!cart.length && (
            <p className="mono" style={{ padding: "50px 0", textAlign: "center", fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--muted-d2)" }}>
              Your cart is empty
            </p>
          )}
          {cart.map((l, i) => {
            const a = l.bundle ? cityAssets(l.bundle)[0] : ASSET_BY_ID[l.id];
            return (
              <div key={l.bundle || l.id} className="stock-line">
                <div className="stock-line-media"><Media asset={a} uid={`l${i}`} /></div>
                <div className="grid" style={{ gap: 6 }}>
                  <span style={{ fontWeight: 700 }}>{l.bundle ? `${CITIES[l.bundle].name} Collection` : a.title}</span>
                  {l.bundle ? (
                    <span className="micro" style={{ color: "var(--muted-d2)" }}>{cityAssets(l.bundle).length} assets · standard license</span>
                  ) : (
                    <select className="stock-select" value={l.license} onChange={(e) => onLicense(i, e.target.value)} aria-label={`License for ${a.title}`}>
                      <option value="standard">Standard license</option>
                      <option value="extended">Extended license</option>
                    </select>
                  )}
                </div>
                <div className="grid" style={{ justifyItems: "end", gap: 4 }}>
                  <span className="stock-price">{money(linePrice(l))}</span>
                  <button type="button" className="stock-remove" onClick={() => onRemove(i)}>remove</button>
                </div>
              </div>
            );
          })}
          {suggestions.map((s) => (
            <div key={s.c} className="stock-suggest">
              <p style={{ margin: 0 }}>
                You have {s.count} {s.info.name} items for {money(s.sum)}. Get all {cityAssets(s.c).length} for {money(s.info.bundle)}
                {s.sum >= s.info.bundle ? ", less than you'd pay now." : "."}
              </p>
              <button type="button" className="pill pill-solid stock-btn" onClick={() => onSwap(s.c)}>switch to the collection ●</button>
            </div>
          ))}
        </div>
        <div className="stock-drawer-foot">
          <div className="stock-total"><span>Subtotal</span><span>{money(total)}</span></div>
          <span className="form-note">Arizona sales tax (6.35%) is added at checkout.</span>
          <input
            className="field"
            type="text"
            value={business}
            onChange={(e) => setBusiness(e.target.value.slice(0, 120))}
            placeholder="Business name for your license (optional)"
            aria-label="Business name for your license (optional)"
            autoComplete="organization"
          />
          <label className="stock-agree">
            <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
            <span>
              I agree to the <a href="/stock/terms" target="_blank" rel="noopener">ALFA license terms</a> for each item in my order.
            </span>
          </label>
          <button type="button" className="pill pill-solid stock-btn" disabled={!cart.length || status.state === "sending"} onClick={checkout}>
            {status.state === "sending" ? "opening checkout…" : `checkout · ${money(total)} + tax ●`}
          </button>
          {status.msg && <span className="form-note" role="alert" style={{ color: "var(--orange)" }}>{status.msg}</span>}
          <span className="form-note">Secure card payment by Stripe. Download links arrive by email right after payment.</span>
        </div>
      </aside>
    </>
  );
}
