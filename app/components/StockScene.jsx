// Placeholder art for a stock asset until its real watermarked preview exists:
// a drawn landscape (red rock for Sedona, valley hills elsewhere) with the same
// diagonal watermark the real previews will carry. Deterministic per asset id,
// so server and client render identical markup.

const MOOD = {
  sunrise: { sky: ["#f6b77e", "#fbe8d0"], sun: "#fff4dc", sy: 118, sr: 22 },
  golden: { sky: ["#f3a75c", "#fde3bc"], sun: "#fff0c6", sy: 92, sr: 18 },
  midday: { sky: ["#4f9fe0", "#cfe6f7"] },
  dusk: { sky: ["#2b356e", "#e58a68"], sun: "#ffd3a3", sy: 126, sr: 15 },
  storm: { sky: ["#525c68", "#a8b1ba"] },
  snow: { sky: ["#94bde0", "#e9f2f9"] },
  fog: { sky: ["#c9d1d9", "#eef1f4"] },
};
const ROCK = { red: ["#dc9b7c", "#c05a33", "#8c391e"], green: ["#a9b69c", "#7e8b62", "#54603e"] };

const hash = (s) => {
  let h = 7;
  for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) % 2147483647;
  return h || 1;
};
const rng = (seed) => {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
};
const f = (n) => n.toFixed(1);

function ridge(r, base, amp, mesa) {
  let d = `M0 225 L0 ${base}`;
  let x = 0;
  while (x < 400) {
    const w = 24 + r() * 64;
    const top = f(base - amp * (0.35 + r() * 0.65));
    if (mesa) {
      const s = 5 + r() * 9;
      d += ` L${f(x + s)} ${top} L${f(x + w - s)} ${top} L${f(x + w)} ${f(base - r() * amp * 0.25)}`;
    } else {
      d += ` Q${f(x + w / 2)} ${top} ${f(x + w)} ${f(base - r() * amp * 0.35)}`;
    }
    x += w;
  }
  return d + " L400 225 Z";
}

export default function StockScene({ asset, uid, className = "stock-scene" }) {
  const r = rng(hash(asset.id));
  const P = MOOD[asset.mood] || MOOD.midday;
  const rock = asset.city === "sedona" ? ROCK.red : ROCK.green;
  const mesa = ["mesa", "mesatown", "canyon"].includes(asset.terrain);
  const id = `${uid}-${asset.id}`;
  const parts = [];

  if (P.sun) parts.push(<circle key="sun" cx={f(90 + r() * 220)} cy={P.sy} r={P.sr} fill={P.sun} />);
  if (asset.mood === "storm")
    for (let i = 0; i < 6; i++)
      parts.push(<ellipse key={`c${i}`} cx={f(r() * 420)} cy={f(28 + r() * 42)} rx={f(70 + r() * 60)} ry={f(16 + r() * 14)} fill="#39414c" opacity="0.85" />);

  const base = [112, 148, 184];
  const amp = [52, 46, 40];
  for (let i = 0; i < 3; i++) {
    const d = ridge(r, base[i], amp[i], mesa && i < 2);
    parts.push(<path key={`r${i}`} d={d} fill={rock[i]} />);
    if (asset.mood === "snow" && i < 2) parts.push(<path key={`s${i}`} d={d} fill="none" stroke="#fff" strokeWidth="3" opacity="0.9" />);
    if (asset.mood === "fog" && i === 0) parts.push(<rect key="fog" width="400" height="225" fill="#fff" opacity="0.42" />);
  }

  if (asset.terrain === "canyon" || asset.terrain === "river") {
    parts.push(<path key="water" d="M-10 212 C110 178 230 226 410 192" fill="none" stroke="#4f9cc9" strokeWidth="8" />);
    const leaf = asset.terrain === "canyon" ? ["#f1a33a", "#e0702b", "#f5c84a"] : ["#6f8f3c", "#8eab52", "#4f6d2c"];
    for (let i = 0; i < 34; i++)
      parts.push(<circle key={`t${i}`} cx={f(r() * 400)} cy={f(168 + r() * 56)} r={f(4 + r() * 6)} fill={leaf[i % 3]} />);
  }

  if (asset.terrain === "town" || asset.terrain === "mesatown") {
    const roof = ["#ece6db", "#c9b6a0", "#a68b72", "#f5f1ea", "#8b7a6a"];
    parts.push(<path key="road" d="M0 196 L400 182" stroke="#6b6258" strokeWidth="3" />);
    for (let i = 0; i < 30; i++) {
      const w = 10 + r() * 16;
      parts.push(<rect key={`h${i}`} x={f(r() * 388)} y={f(166 + r() * 48)} width={f(w)} height={f(6 + r() * 7)} fill={roof[i % 5]} />);
    }
  }

  return (
    <svg className={className} viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`g-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={P.sky[0]} />
          <stop offset="1" stopColor={P.sky[1]} />
        </linearGradient>
        <pattern id={`w-${id}`} width="300" height="64" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)">
          <text x="6" y="36" className="stock-wm">ALFA PREVIEW · alookfromabove.co</text>
        </pattern>
      </defs>
      <g className="stock-pan">
        <rect x="-30" y="-20" width="460" height="265" fill={`url(#g-${id})`} />
        {parts}
      </g>
      <rect width="400" height="225" fill={`url(#w-${id})`} />
    </svg>
  );
}
