// Line drawing of a dollhouse-style 3D tour: rooms in isometric view with the
// camera positions a visitor steps between. An illustration, not a client's home;
// swap it for a real tour embed once there's one to show.
const U = 30;
const iso = (x, y, z = 0) => [(x - y) * U * 0.866, (x + y) * U * 0.5 - z * U];
const pts = (list) => list.map((p) => iso(...p).map((n) => n.toFixed(1)).join(",")).join(" ");

const H = 1.7;
// [x1, y1, x2, y2] in plan units; gaps between segments are the doorways.
const WALLS = [
  [0, 0, 11, 0], [0, 0, 0, 7],
  [4.5, 0, 4.5, 1.4], [4.5, 2.5, 4.5, 4],
  [8, 0, 8, 1], [8, 2.1, 8, 4],
  [0, 4, 1.5, 4], [2.7, 4, 5.8, 4], [7, 4, 11, 4],
  [6.4, 4, 6.4, 4.9], [6.4, 6, 6.4, 7],
].sort((a, b) => a[0] + a[1] + a[2] + a[3] - (b[0] + b[1] + b[2] + b[3]));

const STOPS = [[2.1, 5.6], [2.1, 2], [6.3, 1.9], [9.5, 1.6], [6.4, 5.4], [9, 5.5]];
const PATHS = [[0, 1], [1, 2], [2, 3], [0, 4], [4, 5]];

export default function TourGraphic() {
  return (
    <svg
      viewBox="-215 -62 520 346"
      role="img"
      aria-label="Illustration of a 3D tour: a cutaway house with the points a visitor can step between"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", padding: 18 }}
    >
      <polygon points={pts([[0, 0], [11, 0], [11, 7], [0, 7]])} fill="#1b1e23" stroke="#5c6068" strokeWidth="1.2" />
      {WALLS.map(([x1, y1, x2, y2]) => (
        <polygon
          key={`${x1}-${y1}-${x2}-${y2}`}
          points={pts([[x1, y1], [x2, y2], [x2, y2, H], [x1, y1, H]])}
          fill={y1 === y2 ? "rgba(236,233,227,0.13)" : "rgba(236,233,227,0.07)"}
          stroke="#a9a69f"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
      ))}
      {PATHS.map(([a, b]) => {
        const [x1, y1] = iso(...STOPS[a]);
        const [x2, y2] = iso(...STOPS[b]);
        return <line key={`${a}-${b}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--teal)" strokeWidth="1.4" strokeDasharray="4 5" />;
      })}
      {STOPS.map((s, i) => {
        const [cx, cy] = iso(...s);
        return (
          <g key={i}>
            <ellipse cx={cx} cy={cy} rx="14" ry="8" fill="none" stroke="var(--orange)" strokeWidth="1.4" />
            <ellipse cx={cx} cy={cy} rx="6" ry="3.5" fill="var(--orange)" />
          </g>
        );
      })}
    </svg>
  );
}
